'use client';

import { useState, useEffect, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { motion } from 'framer-motion';
import { Coins, Zap } from 'lucide-react';
import { getTokenBalance, getSolBalance, formatTokenAmount } from '@/lib/solana-utils';

export function TokenBalance() {
  const { publicKey, connected } = useWallet();
  const [hiloBalance, setHiloBalance] = useState(0);
  const [solBalance, setSolBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchBalances = useCallback(async () => {
    if (!publicKey) return;
    
    setLoading(true);
    try {
      const [hilo, sol] = await Promise.all([
        getTokenBalance(publicKey),
        getSolBalance(publicKey)
      ]);
      
      setHiloBalance(hilo.balance);
      setSolBalance(sol);
    } catch (error) {
      console.error('Error fetching balances:', error);
    }
    setLoading(false);
  }, [publicKey]);

  useEffect(() => {
    if (connected && publicKey) {
      fetchBalances();
    }
  }, [connected, publicKey, fetchBalances]);

  if (!connected) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4 rounded-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-lg font-semibold text-ocean-light flex items-center space-x-2">
          <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-ocean-warning" />
          <span>Wallet Balance</span>
        </h3>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchBalances}
          disabled={loading}
          className="glass-button p-2 rounded-lg text-ocean-accent disabled:opacity-50"
          title="Refresh balances"
        >
          <motion.div
            animate={loading ? { rotate: 360 } : {}}
            transition={{ duration: 1, repeat: loading ? Infinity : 0, ease: "linear" }}
          >
            <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
          </motion.div>
        </motion.button>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm sm:text-base text-ocean-neutral">💰 HILO</span>
          <motion.span
            key={hiloBalance}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="font-bold text-ocean-accent text-sm sm:text-base"
          >
            {formatTokenAmount(hiloBalance, 2)}
          </motion.span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm sm:text-base text-ocean-neutral">◎ SOL</span>
          <motion.span
            key={solBalance}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="font-bold text-ocean-info text-sm sm:text-base"
          >
            {formatTokenAmount(solBalance, 4)}
          </motion.span>
        </div>
      </div>

      {hiloBalance === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-ocean-accent/10 rounded-lg border border-ocean-accent/20"
        >
          <p className="text-xs sm:text-sm text-ocean-accent text-center">
            🎁 Play your first game to earn HILO tokens!
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}