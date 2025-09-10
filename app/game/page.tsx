'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { GameInterface } from '@/components/GameInterface';
import { WalletButton } from '@/components/WalletButton';
import { MobileNavigation } from '@/components/MobileNavigation';
import Link from 'next/link';

export default function GamePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 sm:p-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link 
              href="/"
              className="glass-button p-2 rounded-lg text-ocean-accent hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl sm:text-2xl font-bold text-ocean-accent"
            >
              🎯 HILO Game
            </motion.div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link 
              href="/"
              className="text-ocean-neutral hover:text-ocean-accent transition-colors flex items-center space-x-2 text-sm sm:text-base"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link 
              href="/leaderboard"
              className="text-ocean-neutral hover:text-ocean-accent transition-colors hidden sm:block text-sm sm:text-base"
            >
              Leaderboard
            </Link>
            <WalletButton />
            <MobileNavigation />
          </div>
        </div>
      </motion.nav>

      {/* Game Content */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GameInterface />
        </motion.div>
      </div>

      {/* Game Instructions (Footer) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-6xl mx-auto px-4 py-6 sm:py-8"
      >
        <div className="glass-card p-6 sm:p-8 rounded-xl border border-ocean-accent/30">
          <h3 className="text-xl sm:text-2xl font-bold text-ocean-accent mb-6 text-center">
            🎯 Pro Game Tips
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto bg-ocean-accent/10 border border-ocean-accent/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">🌍</span>
              </div>
              <span className="block text-lg font-bold text-ocean-accent">Think Big</span>
              <p className="text-ocean-neutral">Consider global events and pop culture from 2017</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-16 h-16 mx-auto bg-ocean-warning/10 border border-ocean-warning/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">🔥</span>
              </div>
              <span className="block text-lg font-bold text-ocean-warning">Build Streaks</span>
              <p className="text-ocean-neutral">Longer streaks earn bigger HILO token rewards</p>
            </div>
            <div className="text-center space-y-3 sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 mx-auto bg-ocean-error/10 border border-ocean-error/30 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <span className="block text-lg font-bold text-ocean-error">Stay Sharp</span>
              <p className="text-ocean-neutral">One wrong guess ends the round - choose wisely!</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}