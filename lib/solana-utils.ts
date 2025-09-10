import { PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { 
  getAssociatedTokenAddress, 
  getAccount,
  TokenAccountNotFoundError,
  TokenInvalidAccountOwnerError
} from '@solana/spl-token';
import { connection, HILO_TOKEN_MINT } from './wallet';

export interface GameScore {
  player: PublicKey;
  streak: number;
  totalGames: number;
  timestamp: number;
}

export interface TokenBalance {
  balance: number;
  decimals: number;
}

export async function getTokenBalance(walletAddress: PublicKey): Promise<TokenBalance> {
  try {
    const associatedTokenAddress = await getAssociatedTokenAddress(
      HILO_TOKEN_MINT,
      walletAddress
    );

    const tokenAccount = await getAccount(connection, associatedTokenAddress);
    
    return {
      balance: Number(tokenAccount.amount) / Math.pow(10, 9), // Assuming 9 decimals
      decimals: 9
    };
  } catch (error) {
    if (error instanceof TokenAccountNotFoundError || error instanceof TokenInvalidAccountOwnerError) {
      return { balance: 0, decimals: 9 };
    }
    throw error;
  }
}

export async function getSolBalance(walletAddress: PublicKey): Promise<number> {
  try {
    const balance = await connection.getBalance(walletAddress);
    return balance / LAMPORTS_PER_SOL;
  } catch (error) {
    console.error('Error getting SOL balance:', error);
    return 0;
  }
}

export async function createTokenAccountIfNeeded(
  walletAddress: PublicKey,
  mint: PublicKey = HILO_TOKEN_MINT
): Promise<PublicKey> {
  const associatedTokenAddress = await getAssociatedTokenAddress(mint, walletAddress);
  
  try {
    await getAccount(connection, associatedTokenAddress);
    return associatedTokenAddress;
  } catch (error) {
    if (error instanceof TokenAccountNotFoundError) {
      // Account doesn't exist, we'll need to create it
      // The transaction will be created when needed by the caller
      console.log('Token account needs to be created:', associatedTokenAddress.toString());
      return associatedTokenAddress;
    }
    throw error;
  }
}

// Placeholder functions for Anchor program interactions
// These will be implemented once the Anchor program is deployed

export async function submitScore(
  wallet: { publicKey: PublicKey } | null,
  streak: number,
  totalGames: number
): Promise<string> {
  // Placeholder - implement with actual Anchor program calls
  console.log('Submitting score:', { streak, totalGames });
  
  // Mock transaction ID
  return 'mock_transaction_' + Date.now();
}

export async function getLeaderboard(): Promise<GameScore[]> {
  // Placeholder - fetch from on-chain program
  return [
    {
      player: new PublicKey('11111111111111111111111111111112'),
      streak: 25,
      totalGames: 45,
      timestamp: Date.now() - 86400000,
    },
    {
      player: new PublicKey('11111111111111111111111111111113'),
      streak: 22,
      totalGames: 38,
      timestamp: Date.now() - 172800000,
    },
    {
      player: new PublicKey('11111111111111111111111111111114'),
      streak: 18,
      totalGames: 42,
      timestamp: Date.now() - 259200000,
    },
  ];
}

export async function claimReward(
  wallet: { publicKey: PublicKey } | null,
  rewardAmount: number
): Promise<string> {
  // Placeholder - implement with actual token transfer
  console.log('Claiming reward:', rewardAmount);
  
  return 'mock_reward_claim_' + Date.now();
}

export function formatWalletAddress(address: string, chars: number = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function formatTokenAmount(amount: number, decimals: number = 2): string {
  return amount.toFixed(decimals);
}