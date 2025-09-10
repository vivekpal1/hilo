# HILO - Higher Lower Game on Solana

A Solana-based recreation of the Higher Lower Game featuring token rewards, competitions, and leaderboards. Built with Next.js 15, TypeScript, and the latest Solana ecosystem tools.

![HILO Game Preview](https://via.placeholder.com/800x400/4c5760/d7ceb2?text=HILO+Game)

## 🎮 Game Features

- **Core Gameplay**: Guess if search terms have higher or lower Google search volumes (2017 data)
- **Token Economy**: Earn HILO tokens for daily play, streaks, and leaderboard positions
- **Competitions**: Weekly leaderboards with token rewards for top performers
- **Wallet Integration**: Connect Solana wallets (Phantom, Solflare, Backpack)
- **Animated UI**: Ocean-themed design with smooth animations and glassmorphism effects

## 🚀 Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Blockchain**: Solana (Devnet), Anchor Framework
- **Wallet**: @solana/wallet-adapter with multi-wallet support
- **Token**: SPL Token standard for HILO token
- **Styling**: Custom Ocean Breeze color palette with glassmorphism

## 📋 Prerequisites

- Node.js 18.17+ or Bun
- Rust 1.70+
- Solana CLI 1.16+
- Anchor CLI 0.30+
- Git

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd hilo
npm install
# or with Bun
bun install
```

### 2. Configure Solana Environment

```bash
# Set up Solana CLI for devnet
solana config set --url devnet
solana config set --keypair ~/.config/solana/id.json

# Create a new keypair if needed
solana-keygen new --force

# Airdrop SOL for testing
solana airdrop 2
```

### 3. Deploy Anchor Program

```bash
# Build the Anchor program
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Note the program ID from the deployment output
```

### 4. Update Program Configuration

After deployment, update the following files with your program ID:

**`lib/wallet.ts`**:
```typescript
export const HILO_PROGRAM_ID = new PublicKey('YOUR_DEPLOYED_PROGRAM_ID');
export const HILO_TOKEN_MINT = new PublicKey('YOUR_TOKEN_MINT_ADDRESS');
```

**`Anchor.toml`**:
```toml
[programs.devnet]
hilo_game = "YOUR_DEPLOYED_PROGRAM_ID"
```

### 5. Initialize Game State

```bash
# Run the initialization script (you'll need to create this)
anchor run initialize
```

### 6. Start Development Server

```bash
npm run dev
# or with Bun
bun dev
```

The application will be available at `http://localhost:3000`.

## 🎯 Game Mechanics

### Search Terms Data

The game uses curated 2017 Google search data for terms like:
- **Entertainment**: "Kim Kardashian", "Taylor Swift", "Game of Thrones"
- **Politics**: "Donald Trump", "Brexit", "Refugee Crisis" 
- **Technology**: "iPhone", "Bitcoin", "Netflix"
- **Sports**: "World Cup", "NBA", "Super Bowl"
- **Brands**: "Starbucks", "McDonald's", "Nike"

### Token Economy

- **Daily Reward**: 0.1 HILO for playing each day
- **Streak Bonuses**: 5 HILO for 10+ streaks, 15 HILO for 20+ streaks
- **Leaderboard**: Weekly rewards of 50/25/10 HILO for top 3 players
- **Entry Fees**: Optional 1 HILO entry for competitive modes
- **Staking**: Future feature for score multipliers

### Scoring System

- One point per correct guess
- Streak continues until wrong answer
- Best streak determines leaderboard ranking
- Minimum 5 games required for leaderboard eligibility

## 🔧 Project Structure

```
hilo/
├── app/                    # Next.js App Router pages
│   ├── game/              # Game page
│   ├── leaderboard/       # Leaderboard page  
│   ├── tokens/            # Token management page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── GameCard.tsx       # Search term display cards
│   ├── GameInterface.tsx  # Main game logic
│   ├── Leaderboard.tsx    # Leaderboard display
│   ├── TokenBalance.tsx   # Token balance widget
│   ├── TokenManagement.tsx # Token management UI
│   ├── WalletButton.tsx   # Wallet connection
│   └── WalletProvider.tsx # Solana wallet context
├── lib/                   # Utilities and data
│   ├── search-terms.ts    # Game data with 2017 search volumes
│   ├── solana-utils.ts    # Solana blockchain utilities  
│   └── wallet.ts          # Wallet configuration
├── programs/              # Anchor Solana programs
│   └── hilo_game/         # HILO token and leaderboard program
│       ├── src/lib.rs     # Program logic
│       └── Cargo.toml     # Rust dependencies
├── public/                # Static assets
├── tailwind.config.ts     # Tailwind CSS configuration
├── Anchor.toml           # Anchor project configuration
└── package.json          # Dependencies and scripts
```

## 🎨 Design System

### Ocean Breeze Color Palette

- **Primary Dark**: `#4c5760` - Main backgrounds and text
- **Secondary Light**: `#93a8ac` - Accents and highlights  
- **Accent Beige**: `#d7ceb2` - Primary accent color
- **Neutral Gray**: `#a59e8c` - Secondary text
- **Dark Accent**: `#66635b` - Dark highlights

### Visual Effects

- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Animations**: Framer Motion for smooth transitions
- **Background**: Animated ocean waves with subtle noise texture
- **Loading States**: Custom spinners and pulse animations

## 🔐 Security Considerations

- No private keys stored in frontend code
- Program authority controls token minting
- Secure PDA derivation for user accounts
- Input validation on all transactions
- Rate limiting for reward claims

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Push your code to GitHub
2. Connect to Vercel or Netlify
3. Set environment variables if needed
4. Deploy with automatic builds

### Program Deployment (Mainnet)

```bash
# Switch to mainnet
solana config set --url mainnet-beta

# Ensure sufficient SOL for deployment
solana balance

# Deploy program
anchor deploy --provider.cluster mainnet

# Update program ID in frontend code
```

## 📊 Token Contract Details

- **Token Name**: HILO (Higher Lower Token)
- **Decimals**: 9
- **Total Supply**: 1,000,000 HILO
- **Standard**: SPL Token
- **Network**: Solana (Devnet for testing)

## 🧪 Testing

```bash
# Run Anchor program tests
anchor test

# Run frontend tests (when implemented)
npm test
```

## 🔧 Development Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Anchor/Solana
npm run anchor-build     # Build Anchor program
npm run anchor-deploy    # Deploy to devnet
npm run setup           # Full setup (install + build)
```

## 🐛 Troubleshooting

### Common Issues

**Wallet Connection Fails**
- Ensure you have a Solana wallet installed
- Switch to Devnet in your wallet settings
- Clear browser cache and cookies

**Program Deployment Fails**
- Check SOL balance: `solana balance`
- Verify Solana CLI configuration: `solana config get`
- Ensure Anchor version compatibility

**Token Transactions Fail**
- Verify program ID matches deployed contract
- Check if token accounts are initialized
- Ensure sufficient SOL for transaction fees

**Build Errors**
- Update dependencies: `npm update`
- Clear cache: `rm -rf .next node_modules && npm install`
- Check Node.js version compatibility

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Solana Foundation for blockchain infrastructure
- Anchor framework for Solana development
- Next.js team for the amazing React framework
- Framer Motion for smooth animations
- Tailwind CSS for utility-first styling

## 📞 Support

- Create an issue for bug reports
- Join our Discord for community support
- Check documentation for common solutions

---

**Happy Gaming! 🎮**

Built with ❤️ on Solana
