use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, Transfer};

declare_id!("11111111111111111111111111111112");

#[program]
pub mod hilo_game {
    use super::*;

    pub fn initialize_game(ctx: Context<InitializeGame>) -> Result<()> {
        let game_state = &mut ctx.accounts.game_state;
        game_state.authority = ctx.accounts.authority.key();
        game_state.token_mint = ctx.accounts.token_mint.key();
        game_state.total_players = 0;
        game_state.total_games = 0;
        Ok(())
    }

    pub fn create_mint(
        ctx: Context<CreateMint>,
        decimals: u8,
        authority: Pubkey,
        freeze_authority: Option<Pubkey>,
    ) -> Result<()> {
        let cpi_accounts = token::InitializeMint {
            mint: ctx.accounts.mint.to_account_info(),
            rent: ctx.accounts.rent.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new(cpi_program, cpi_accounts);

        token::initialize_mint(cpi_ctx, decimals, &authority, freeze_authority.as_ref())?;
        Ok(())
    }

    pub fn submit_score(
        ctx: Context<SubmitScore>,
        streak: u32,
        total_games: u32,
    ) -> Result<()> {
        let player_score = &mut ctx.accounts.player_score;
        let game_state = &mut ctx.accounts.game_state;

        // Update player score
        player_score.player = ctx.accounts.player.key();
        player_score.best_streak = player_score.best_streak.max(streak);
        player_score.total_games = total_games;
        player_score.last_played = Clock::get()?.unix_timestamp;

        // Update global stats
        if player_score.total_games == 1 {
            game_state.total_players += 1;
        }
        game_state.total_games += 1;

        // Check if this is a new high score for leaderboard
        let leaderboard = &mut ctx.accounts.leaderboard;
        update_leaderboard(leaderboard, ctx.accounts.player.key(), streak)?;

        Ok(())
    }

    pub fn claim_reward(
        ctx: Context<ClaimReward>,
        amount: u64,
    ) -> Result<()> {
        let game_state = &ctx.accounts.game_state;
        
        // Verify the authority is claiming
        require!(
            ctx.accounts.authority.key() == game_state.authority,
            GameError::UnauthorizedReward
        );

        // Transfer tokens from game vault to player
        let cpi_accounts = Transfer {
            from: ctx.accounts.game_vault.to_account_info(),
            to: ctx.accounts.player_token_account.to_account_info(),
            authority: ctx.accounts.game_state.to_account_info(),
        };

        let seeds = &[
            b"game_state",
            &[ctx.bumps.game_state],
        ];
        let signer = &[&seeds[..]];

        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);

        token::transfer(cpi_ctx, amount)?;
        Ok(())
    }
}

fn update_leaderboard(
    leaderboard: &mut Account<Leaderboard>,
    player: Pubkey,
    streak: u32,
) -> Result<()> {
    // Find if player already exists in leaderboard
    let mut player_index = None;
    for (i, entry) in leaderboard.top_scores.iter().enumerate() {
        if entry.player == player {
            player_index = Some(i);
            break;
        }
    }

    // Update or insert player score
    let new_entry = LeaderboardEntry {
        player,
        streak,
        timestamp: Clock::get()?.unix_timestamp,
    };

    if let Some(index) = player_index {
        // Update existing entry if new streak is better
        if streak > leaderboard.top_scores[index].streak {
            leaderboard.top_scores[index] = new_entry;
        }
    } else {
        // Insert new entry
        leaderboard.top_scores.push(new_entry);
    }

    // Sort and keep only top 10
    leaderboard.top_scores.sort_by(|a, b| b.streak.cmp(&a.streak));
    leaderboard.top_scores.truncate(10);

    Ok(())
}

#[derive(Accounts)]
pub struct InitializeGame<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    #[account(
        init,
        payer = authority,
        space = 8 + GameState::LEN,
        seeds = [b"game_state"],
        bump
    )]
    pub game_state: Account<'info, GameState>,

    pub token_mint: Account<'info, Mint>,

    #[account(
        init,
        payer = authority,
        space = 8 + Leaderboard::LEN,
        seeds = [b"leaderboard"],
        bump
    )]
    pub leaderboard: Account<'info, Leaderboard>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct CreateMint<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    #[account(
        init,
        payer = authority,
        mint::decimals = 9,
        mint::authority = authority,
    )]
    pub mint: Account<'info, Mint>,

    pub token_program: Program<'info, Token>,
    pub system_program: Program<'info, System>,
    pub rent: Sysvar<'info, Rent>,
}

#[derive(Accounts)]
pub struct SubmitScore<'info> {
    #[account(mut)]
    pub player: Signer<'info>,

    #[account(
        init_if_needed,
        payer = player,
        space = 8 + PlayerScore::LEN,
        seeds = [b"player_score", player.key().as_ref()],
        bump
    )]
    pub player_score: Account<'info, PlayerScore>,

    #[account(
        mut,
        seeds = [b"game_state"],
        bump
    )]
    pub game_state: Account<'info, GameState>,

    #[account(
        mut,
        seeds = [b"leaderboard"],
        bump
    )]
    pub leaderboard: Account<'info, Leaderboard>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ClaimReward<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,

    /// CHECK: Player receiving the reward
    pub player: AccountInfo<'info>,

    #[account(
        seeds = [b"game_state"],
        bump
    )]
    pub game_state: Account<'info, GameState>,

    #[account(mut)]
    pub game_vault: Account<'info, TokenAccount>,

    #[account(mut)]
    pub player_token_account: Account<'info, TokenAccount>,

    pub token_program: Program<'info, Token>,
}

#[account]
pub struct GameState {
    pub authority: Pubkey,
    pub token_mint: Pubkey,
    pub total_players: u64,
    pub total_games: u64,
}

impl GameState {
    pub const LEN: usize = 32 + 32 + 8 + 8;
}

#[account]
pub struct PlayerScore {
    pub player: Pubkey,
    pub best_streak: u32,
    pub total_games: u32,
    pub last_played: i64,
}

impl PlayerScore {
    pub const LEN: usize = 32 + 4 + 4 + 8;
}

#[account]
pub struct Leaderboard {
    pub top_scores: Vec<LeaderboardEntry>,
}

impl Leaderboard {
    pub const LEN: usize = 4 + (10 * LeaderboardEntry::LEN);
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone)]
pub struct LeaderboardEntry {
    pub player: Pubkey,
    pub streak: u32,
    pub timestamp: i64,
}

impl LeaderboardEntry {
    pub const LEN: usize = 32 + 4 + 8;
}

#[error_code]
pub enum GameError {
    #[msg("Unauthorized to claim reward")]
    UnauthorizedReward,
}