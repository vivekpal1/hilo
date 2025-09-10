'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Medal, Star, Crown, Zap } from 'lucide-react';
import { getLeaderboard, formatWalletAddress, GameScore } from '@/lib/solana-utils';
import { useWallet } from '@solana/wallet-adapter-react';

export function Leaderboard() {
  const { publicKey } = useWallet();
  const [scores, setScores] = useState<GameScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'all'>('weekly');

  useEffect(() => {
    fetchLeaderboard();
  }, [selectedPeriod]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await getLeaderboard();
      setScores(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
    setLoading(false);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-300" />;
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />;
      default:
        return <Star className="w-4 h-4 text-ocean-neutral" />;
    }
  };

  const getRankGlow = (rank: number) => {
    switch (rank) {
      case 1:
        return 'shadow-yellow-400/20 border-yellow-400/30';
      case 2:
        return 'shadow-gray-300/20 border-gray-300/30';
      case 3:
        return 'shadow-amber-600/20 border-amber-600/30';
      default:
        return '';
    }
  };

  const isCurrentUser = (playerKey: string) => {
    return publicKey && playerKey === publicKey.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Trophy className="w-8 h-8 text-ocean-accent" />
          <h2 className="text-3xl font-bold text-ocean-accent">Leaderboard</h2>
        </div>
        
        {/* Period Selector */}
        <div className="glass-card p-2 rounded-lg inline-flex space-x-1">
          {(['daily', 'weekly', 'all'] as const).map((period) => (
            <motion.button
              key={period}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPeriod(period)}
              className={`
                px-4 py-2 rounded-md font-medium transition-all duration-200 capitalize
                ${selectedPeriod === period 
                  ? 'bg-ocean-accent text-ocean-primary' 
                  : 'text-ocean-secondary hover:text-ocean-accent'
                }
              `}
            >
              {period}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Refresh Button */}
      <motion.div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchLeaderboard}
          disabled={loading}
          className="glass-button px-4 py-2 rounded-lg font-semibold text-ocean-accent flex items-center space-x-2 disabled:opacity-50"
        >
          <motion.div
            animate={loading ? { rotate: 360 } : {}}
            transition={{ duration: 1, repeat: loading ? Infinity : 0, ease: "linear" }}
          >
            <Zap className="w-4 h-4" />
          </motion.div>
          <span>Refresh</span>
        </motion.button>
      </motion.div>

      {/* Leaderboard */}
      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-ocean-accent border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-ocean-secondary">Loading leaderboard...</p>
            </motion.div>
          ) : scores.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-12"
            >
              <Trophy className="w-16 h-16 text-ocean-neutral mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-ocean-accent mb-2">No Scores Yet</h3>
              <p className="text-ocean-secondary">Be the first to set a record!</p>
            </motion.div>
          ) : (
            <motion.div
              key="scores"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {scores.map((score, index) => (
                <motion.div
                  key={`${score.player.toString()}-${score.timestamp}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    glass-card p-4 rounded-lg noise-overlay transition-all duration-300
                    ${getRankGlow(index + 1)}
                    ${isCurrentUser(score.player.toString()) ? 'ring-2 ring-ocean-accent/50' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {/* Rank */}
                      <div className="flex items-center justify-center w-12 h-12">
                        {getRankIcon(index + 1)}
                        {index >= 3 && (
                          <span className="text-lg font-bold text-ocean-neutral">
                            {index + 1}
                          </span>
                        )}
                      </div>

                      {/* Player Info */}
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className={`
                            font-semibold 
                            ${isCurrentUser(score.player.toString()) 
                              ? 'text-ocean-accent' 
                              : 'text-ocean-secondary'
                            }
                          `}>
                            {formatWalletAddress(score.player.toString(), 6)}
                          </span>
                          {isCurrentUser(score.player.toString()) && (
                            <span className="text-xs bg-ocean-accent/20 text-ocean-accent px-2 py-1 rounded-full">
                              You
                            </span>
                          )}
                        </div>
                        
                        <div className="text-sm text-ocean-neutral">
                          {score.totalGames} games • {
                            new Date(score.timestamp).toLocaleDateString()
                          }
                        </div>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-ocean-accent">
                        {score.streak}
                      </div>
                      <div className="text-xs text-ocean-secondary">
                        Best Streak
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rewards Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-md mx-auto"
      >
        <div className="glass-card p-4 rounded-lg text-center">
          <h3 className="font-semibold text-ocean-accent mb-2">Weekly Rewards</h3>
          <div className="space-y-1 text-sm text-ocean-secondary">
            <div>🥇 1st Place: 50 HILO</div>
            <div>🥈 2nd Place: 25 HILO</div>
            <div>🥉 3rd Place: 10 HILO</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}