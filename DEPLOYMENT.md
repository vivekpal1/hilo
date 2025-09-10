# HILO Deployment Guide

This guide provides detailed instructions for deploying the HILO game to production environments.

## 🚀 Quick Start

### Prerequisites Checklist

- [ ] Node.js 18.17+ installed
- [ ] Rust 1.70+ installed  
- [ ] Solana CLI 1.16+ installed
- [ ] Anchor CLI 0.30+ installed
- [ ] Git configured
- [ ] SOL tokens for deployment fees
- [ ] Domain/hosting account (optional)

### Deployment Overview

1. **Program Deployment** - Deploy Anchor program to Solana
2. **Token Creation** - Create HILO SPL token
3. **Frontend Build** - Build and deploy React application
4. **Configuration** - Update program IDs and environment variables
5. **Testing** - Verify functionality on target network

## 🔧 Detailed Deployment Steps

### Step 1: Environment Setup

```bash
# Clone repository
git clone <your-repo-url>
cd hilo

# Install dependencies
npm install

# Verify Solana CLI installation
solana --version
anchor --version
```

### Step 2: Configure Solana Network

```bash
# For Devnet deployment
solana config set --url devnet

# For Mainnet deployment (production)
solana config set --url mainnet-beta

# Set your keypair (create if needed)
solana config set --keypair ~/.config/solana/id.json

# Check configuration
solana config get
```

### Step 3: Fund Your Wallet

```bash
# For Devnet - get free test SOL
solana airdrop 2

# For Mainnet - ensure you have sufficient SOL
solana balance
# Need ~5-10 SOL for deployment and testing
```

### Step 4: Build and Deploy Anchor Program

```bash
# Build the program
anchor build

# Deploy to current network
anchor deploy

# Important: Note the Program ID from output!
# Example: Program Id: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgHLp
```

### Step 5: Create HILO Token

After deploying the program, you need to create the HILO token:

```bash
# Create token mint (replace with your authority keypair)
spl-token create-token --decimals 9

# Note the Token Address from output!
# Example: Creating token 8f4Qz8E7rS4jKx2N1vY9kL5tP3oH6yU7mI1aW8eR9pQ2

# Create associated token account for yourself
spl-token create-account <TOKEN_MINT_ADDRESS>

# Mint initial supply (1 million tokens with 9 decimals)
spl-token mint <TOKEN_MINT_ADDRESS> 1000000
```

### Step 6: Update Configuration Files

Update the following files with your deployed program and token addresses:

**`lib/wallet.ts`**:
```typescript
export const HILO_PROGRAM_ID = new PublicKey('YOUR_PROGRAM_ID_HERE');
export const HILO_TOKEN_MINT = new PublicKey('YOUR_TOKEN_MINT_HERE');
```

**`Anchor.toml`**:
```toml
[programs.devnet]
hilo_game = "YOUR_PROGRAM_ID_HERE"

# Or for mainnet:
[programs.mainnet]
hilo_game = "YOUR_PROGRAM_ID_HERE"
```

### Step 7: Initialize Game State

Create and run an initialization script:

**`scripts/initialize.ts`** (create this file):
```typescript
import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { Connection, PublicKey, Keypair } from '@solana/web3.js';
import { HiloGame } from '../target/types/hilo_game';

async function initialize() {
  const connection = new Connection('https://api.devnet.solana.com');
  const wallet = anchor.Wallet.local();
  const provider = new anchor.AnchorProvider(connection, wallet, {});
  anchor.setProvider(provider);

  const program = anchor.workspace.HiloGame as Program<HiloGame>;

  try {
    const tx = await program.methods
      .initializeGame()
      .accounts({
        authority: wallet.publicKey,
        gameState: /* derive game state PDA */,
        tokenMint: new PublicKey('YOUR_TOKEN_MINT'),
        leaderboard: /* derive leaderboard PDA */,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log('Game initialized successfully!', tx);
  } catch (error) {
    console.error('Initialization failed:', error);
  }
}

initialize();
```

Run initialization:
```bash
npx ts-node scripts/initialize.ts
```

### Step 8: Build Frontend

```bash
# Build the Next.js application
npm run build

# Test the build locally
npm run start
```

### Step 9: Deploy Frontend

#### Option A: Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. Deploy!

#### Option B: Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Configure build settings:
   - Build Command: `npm run build && npm run export`
   - Publish Directory: `out`
4. Deploy!

#### Option C: Self-Hosted

```bash
# Build the application
npm run build

# Copy build files to your server
rsync -avz .next/ user@yourserver:/path/to/app/

# Start the application (consider using PM2)
npm run start
```

### Step 10: Environment Variables

Set the following environment variables in your hosting platform:

```env
NEXT_PUBLIC_SOLANA_NETWORK=devnet  # or mainnet-beta
NEXT_PUBLIC_RPC_ENDPOINT=https://api.devnet.solana.com  # or mainnet RPC
NEXT_PUBLIC_PROGRAM_ID=YOUR_PROGRAM_ID
NEXT_PUBLIC_TOKEN_MINT=YOUR_TOKEN_MINT
```

### Step 11: Domain Configuration (Optional)

1. Purchase domain from registrar
2. Configure DNS to point to your hosting service
3. Set up SSL/TLS certificate (usually automatic)
4. Update any hardcoded URLs in your application

## 🧪 Post-Deployment Testing

### Verify Program Deployment

```bash
# Check program account exists
solana account <YOUR_PROGRAM_ID>

# Check token mint exists  
spl-token supply <YOUR_TOKEN_MINT>
```

### Test Frontend Functionality

1. **Wallet Connection**: Connect various wallet types
2. **Game Mechanics**: Play through complete game rounds
3. **Token Operations**: Check balance display, reward claiming
4. **Leaderboard**: Verify score submission and display
5. **Responsive Design**: Test on mobile/tablet/desktop

### Monitor for Errors

- Check browser console for JavaScript errors
- Monitor network requests for failed API calls
- Verify Solana transaction success rates
- Test wallet compatibility across different providers

## 🔄 Mainnet Migration

When moving from Devnet to Mainnet:

1. **Update Network Configuration**:
   ```bash
   solana config set --url mainnet-beta
   ```

2. **Fund Mainnet Wallet** with real SOL

3. **Deploy to Mainnet**:
   ```bash
   anchor deploy --provider.cluster mainnet
   ```

4. **Update All References** to use mainnet addresses

5. **Thorough Testing** with small amounts first

## 🔐 Security Checklist

- [ ] Private keys never committed to repository
- [ ] Program authority secured with multisig (recommended)
- [ ] Rate limiting implemented for API endpoints
- [ ] Input validation on all user interactions
- [ ] HTTPS enabled on frontend
- [ ] Environment variables properly configured
- [ ] Token supply and mint authority verified
- [ ] Program upgrade authority configured correctly

## 📊 Monitoring and Maintenance

### Health Checks

```bash
# Check program account
solana account <PROGRAM_ID>

# Monitor token metrics
spl-token account-info <TOKEN_MINT>

# Check RPC endpoint status
curl -X POST <RPC_ENDPOINT> -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1, "method":"getHealth"}'
```

### Performance Monitoring

- Monitor RPC endpoint response times
- Track transaction success/failure rates  
- Monitor wallet connection success rates
- Track game completion rates
- Monitor token reward distribution

### Backup Strategy

- Regular program account backups
- Token mint authority backup procedures
- Database/state backups if using centralized storage
- Code repository backups

## 🚨 Troubleshooting

### Common Deployment Issues

**Program Deployment Fails**:
- Check SOL balance: `solana balance`
- Verify program size limits (10MB max)
- Ensure unique program ID

**Token Creation Fails**:
- Verify SOL balance for fees
- Check token program compatibility
- Ensure proper keypair permissions

**Frontend Build Fails**:
- Clear node_modules and package-lock.json
- Update Node.js version
- Check for dependency conflicts

**RPC Connection Issues**:
- Verify network selection (devnet/mainnet)
- Check RPC endpoint status
- Consider using dedicated RPC providers

### Emergency Procedures

**Program Needs Emergency Update**:
1. Deploy new version with upgrade authority
2. Update frontend configuration
3. Notify users of maintenance window

**Token Issues**:
1. Check mint authority status
2. Verify token account configurations
3. Contact Solana support if needed

**Frontend Down**:
1. Check hosting service status
2. Verify DNS configuration
3. Deploy to backup hosting if needed

## 📈 Scaling Considerations

As your application grows, consider:

- **Dedicated RPC Endpoints** (Helius, QuickNode, etc.)
- **CDN Implementation** for global performance
- **Caching Strategies** for leaderboard data
- **Load Balancing** for high traffic
- **Database Solutions** for off-chain data
- **Analytics Implementation** for user insights

## 📞 Support and Resources

- **Solana Documentation**: https://docs.solana.com/
- **Anchor Documentation**: https://book.anchor-lang.com/
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Solana Discord**: https://discord.gg/solana
- **GitHub Issues**: Create issues for bug reports

---

**Good luck with your deployment! 🚀**

Remember to test thoroughly on devnet before deploying to mainnet, and always keep your private keys secure.