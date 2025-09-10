import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { Connection, clusterApiUrl, PublicKey } from '@solana/web3.js';
import { 
  PhantomWalletAdapter,
  SolflareWalletAdapter,
  TrustWalletAdapter,
} from '@solana/wallet-adapter-wallets';

export const NETWORK = WalletAdapterNetwork.Devnet;
export const ENDPOINT = clusterApiUrl(NETWORK);

export const connection = new Connection(ENDPOINT, 'confirmed');

export const wallets = [
  new PhantomWalletAdapter(),
  new SolflareWalletAdapter(),
  new TrustWalletAdapter(),
];

// Program IDs - Update these after deploying the Anchor program
export const HILO_PROGRAM_ID = new PublicKey('11111111111111111111111111111112'); // Placeholder
export const HILO_TOKEN_MINT = new PublicKey('11111111111111111111111111111112'); // Placeholder

export const GAME_CONFIG = {
  ENTRY_FEE: 1, // 1 HILO token
  DAILY_REWARD: 0.1, // 0.1 HILO for daily play
  STREAK_BONUS_10: 5, // 5 HILO for 10+ streak
  STREAK_BONUS_20: 15, // 15 HILO for 20+ streak
  LEADERBOARD_REWARDS: [50, 25, 10], // Top 3 weekly rewards
};