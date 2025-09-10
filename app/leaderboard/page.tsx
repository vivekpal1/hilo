'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Home, Gamepad2 } from 'lucide-react';
import { Leaderboard } from '@/components/Leaderboard';
import { WalletButton } from '@/components/WalletButton';
import Link from 'next/link';

export default function LeaderboardPage() {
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
              HILO Leaderboard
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
              href="/tokens"
              className="text-ocean-secondary hover:text-ocean-accent transition-colors"
            >
              Tokens
            </Link>
            <WalletButton />
          </div>
        </div>
      </motion.nav>

      {/* Leaderboard Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Leaderboard />
        </motion.div>
      </div>

      {/* Competition Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-4xl mx-auto px-4 py-8"
      >
        <div className="glass-card p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-ocean-accent mb-4 text-center">
            🏆 Competition Details
          </h3>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-ocean-secondary">
            <div>
              <h4 className="font-medium text-ocean-accent mb-2">Weekly Competitions</h4>
              <ul className="space-y-1">
                <li>• Resets every Sunday at 00:00 UTC</li>
                <li>• Top 3 players win HILO tokens</li>
                <li>• Minimum 5 games to qualify</li>
                <li>• Tied scores ranked by timestamp</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-ocean-accent mb-2">Scoring System</h4>
              <ul className="space-y-1">
                <li>• Best streak counts for ranking</li>
                <li>• Consecutive correct guesses</li>
                <li>• One wrong answer ends the round</li>
                <li>• Play multiple rounds to improve</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}