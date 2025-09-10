'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Coins, Zap, Users } from 'lucide-react';
import { WalletButton } from '@/components/WalletButton';
import { TokenBalance } from '@/components/TokenBalance';
import { MobileNavigation } from '@/components/MobileNavigation';
import { useWallet } from '@solana/wallet-adapter-react';
import Link from 'next/link';

export default function HomePage() {
  const { connected } = useWallet();

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 sm:p-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl sm:text-2xl font-bold text-ocean-accent"
          >
            🎯 HILO
          </motion.div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link 
              href="/leaderboard"
              className="text-sm sm:text-base text-ocean-neutral hover:text-ocean-accent transition-colors hidden sm:block"
            >
              Leaderboard
            </Link>
            <Link 
              href="/tokens"
              className="text-sm sm:text-base text-ocean-neutral hover:text-ocean-accent transition-colors hidden sm:block"
            >
              Tokens
            </Link>
            <WalletButton />
            <MobileNavigation />
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start lg:items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-ocean-light leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-ocean-accent">Higher</span> or{' '}
                <span className="text-ocean-warning">Lower</span>?
              </motion.h1>
              
              <motion.p
                className="text-xl sm:text-2xl text-ocean-neutral max-w-2xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Test your knowledge of <span className="text-ocean-accent font-semibold">2017 Google search trends</span> and earn <span className="text-ocean-warning font-semibold">HILO tokens</span>. 
                Compete with players worldwide on Solana blockchain.
              </motion.p>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              <div className="glass-card p-4 sm:p-6 rounded-xl hover:scale-105 transition-all duration-300 hover:border-ocean-accent/50">
                <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-ocean-accent mb-3 mx-auto" />
                <h3 className="font-bold text-ocean-light text-base sm:text-lg text-center">Compete</h3>
                <p className="text-sm text-ocean-neutral text-center mt-1">Global leaderboards</p>
              </div>
              
              <div className="glass-card p-4 sm:p-6 rounded-xl hover:scale-105 transition-all duration-300 hover:border-ocean-warning/50">
                <Coins className="w-8 h-8 sm:w-10 sm:h-10 text-ocean-warning mb-3 mx-auto" />
                <h3 className="font-bold text-ocean-light text-base sm:text-lg text-center">Earn</h3>
                <p className="text-sm text-ocean-neutral text-center mt-1">HILO token rewards</p>
              </div>
              
              <div className="glass-card p-4 sm:p-6 rounded-xl hover:scale-105 transition-all duration-300 hover:border-ocean-info/50">
                <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-ocean-info mb-3 mx-auto" />
                <h3 className="font-bold text-ocean-light text-base sm:text-lg text-center">Streak</h3>
                <p className="text-sm text-ocean-neutral text-center mt-1">Build your record</p>
              </div>
              
              <div className="glass-card p-4 sm:p-6 rounded-xl hover:scale-105 transition-all duration-300 hover:border-ocean-success/50">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-ocean-success mb-3 mx-auto" />
                <h3 className="font-bold text-ocean-light text-base sm:text-lg text-center">Community</h3>
                <p className="text-sm text-ocean-neutral text-center mt-1">Join the fun</p>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {connected ? (
                <Link href="/game">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto glass-button px-8 py-4 rounded-xl font-bold text-xl text-ocean-accent flex items-center justify-center space-x-3 group shadow-lg hover:shadow-ocean-accent/20"
                  >
                    <span>🎮 Start Playing</span>
                    <motion.div
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>
                  </motion.button>
                </Link>
              ) : (
                <div className="glass-card p-6 rounded-xl border-2 border-ocean-accent/40 text-center">
                  <div className="text-6xl mb-4">🚀</div>
                  <h3 className="text-xl font-bold text-ocean-light mb-3">Ready to Play?</h3>
                  <p className="text-ocean-neutral mb-6 text-lg">
                    Connect your Solana wallet to start earning HILO tokens
                  </p>
                  <WalletButton />
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Right Column - Token Balance / Game Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {connected && (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <TokenBalance />
              </motion.div>
            )}
            
            {/* Game Preview */}
            <div className="glass-card p-6 sm:p-8 rounded-xl border-2 border-ocean-info/20">
              <h3 className="text-2xl font-bold text-ocean-light mb-6 flex items-center justify-center space-x-2">
                <span>📚</span>
                <span>How to Play</span>
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <span className="flex-shrink-0 w-10 h-10 bg-ocean-accent/20 border-2 border-ocean-accent/40 rounded-full flex items-center justify-center text-lg text-ocean-accent font-bold">
                    1
                  </span>
                  <div>
                    <h4 className="font-semibold text-ocean-light mb-1">View Search Term</h4>
                    <p className="text-ocean-neutral">See a search term with its 2017 Google search volume</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <span className="flex-shrink-0 w-10 h-10 bg-ocean-warning/20 border-2 border-ocean-warning/40 rounded-full flex items-center justify-center text-lg text-ocean-warning font-bold">
                    2
                  </span>
                  <div>
                    <h4 className="font-semibold text-ocean-light mb-1">Make Your Guess</h4>
                    <p className="text-ocean-neutral">Predict if the next term has higher or lower search volume</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <span className="flex-shrink-0 w-10 h-10 bg-ocean-success/20 border-2 border-ocean-success/40 rounded-full flex items-center justify-center text-lg text-ocean-success font-bold">
                    3
                  </span>
                  <div>
                    <h4 className="font-semibold text-ocean-light mb-1">Earn Rewards</h4>
                    <p className="text-ocean-neutral">Build streaks and earn HILO tokens for achievements</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 border border-ocean-success/30"
                whileHover={{ borderColor: "rgba(0, 255, 136, 0.5)" }}
              >
                <div className="text-3xl mb-2">👥</div>
                <motion.div
                  className="text-3xl font-bold text-ocean-success mb-1"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  1,234
                </motion.div>
                <div className="text-sm font-medium text-ocean-neutral">Active Players</div>
              </motion.div>
              
              <motion.div 
                className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 border border-ocean-info/30"
                whileHover={{ borderColor: "rgba(0, 170, 255, 0.5)" }}
              >
                <div className="text-3xl mb-2">🎮</div>
                <motion.div
                  className="text-3xl font-bold text-ocean-info mb-1"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  12,456
                </motion.div>
                <div className="text-sm font-medium text-ocean-neutral">Games Played</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}