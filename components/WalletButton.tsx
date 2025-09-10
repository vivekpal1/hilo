'use client';

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import { motion } from 'framer-motion';
import { Wallet, LogOut } from 'lucide-react';
import { formatWalletAddress } from '@/lib/solana-utils';

export function WalletButton() {
  const { connected, publicKey, disconnect } = useWallet();

  if (connected && publicKey) {
    return (
      <div className="flex items-center space-x-2">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card px-3 py-2 rounded-lg flex items-center space-x-2"
        >
          <Wallet className="w-4 h-4 text-ocean-accent" />
          <span className="text-sm text-ocean-accent">
            {formatWalletAddress(publicKey.toString())}
          </span>
        </motion.div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={disconnect}
          className="glass-button p-2 rounded-lg text-ocean-accent"
          title="Disconnect"
        >
          <LogOut className="w-4 h-4" />
        </motion.button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <WalletMultiButton />
    </motion.div>
  );
}