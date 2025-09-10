'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Home, Gamepad2 } from 'lucide-react';
import { TokenManagement } from '@/components/TokenManagement';
import { WalletButton } from '@/components/WalletButton';
import Link from 'next/link';

export default function TokensPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 md:p-6"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className="glass-button p-2 rounded-lg text-ocean-accent hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-ocean-accent"
            >
              HILO Tokens
            </motion.div>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className="text-ocean-secondary hover:text-ocean-accent transition-colors flex items-center space-x-2"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link 
              href="/game"
              className="text-ocean-secondary hover:text-ocean-accent transition-colors flex items-center space-x-2"
            >
              <Gamepad2 className="w-4 h-4" />
              <span className="hidden sm:inline">Play</span>
            </Link>
            <Link 
              href="/leaderboard"
              className="text-ocean-secondary hover:text-ocean-accent transition-colors"
            >
              Leaderboard
            </Link>
            <WalletButton />
          </div>
        </div>
      </motion.nav>

      {/* Token Management Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TokenManagement />
        </motion.div>
      </div>

      {/* Tokenomics Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-4xl mx-auto px-4 py-8"
      >
        <div className="glass-card p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-ocean-accent mb-4 text-center">
            📊 HILO Tokenomics
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-ocean-secondary">
            <div>
              <h4 className="font-medium text-ocean-accent mb-2">Token Distribution</h4>
              <ul className="space-y-1">
                <li>• Total Supply: 1,000,000 HILO</li>
                <li>• Game Rewards: 40% (400,000)</li>
                <li>• Liquidity Pool: 30% (300,000)</li>
                <li>• Development: 20% (200,000)</li>
                <li>• Community: 10% (100,000)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-ocean-accent mb-2">Reward Schedule</h4>
              <ul className="space-y-1">
                <li>• Daily play bonus reduces over time</li>
                <li>• Streak bonuses encourage engagement</li>
                <li>• Leaderboard rewards create competition</li>
                <li>• Staking rewards for long-term holders</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-ocean-accent/20">
            <p className="text-center text-xs text-ocean-neutral">
              HILO tokens are utility tokens for gameplay and rewards. Not financial advice.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}