'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Gift, Zap, Lock, TrendingUp } from 'lucide-react';
import { useWallet } from '@solana/wallet-adapter-react';
import { getTokenBalance, claimReward, formatTokenAmount } from '@/lib/solana-utils';
import { toast } from 'react-hot-toast';

interface RewardHistory {
  id: string;
  type: 'daily' | 'streak' | 'leaderboard';
  amount: number;
  timestamp: number;
  claimed: boolean;
}

export function TokenManagement() {
  const { publicKey, connected } = useWallet();
  const [balance, setBalance] = useState(0);
  const [stakedAmount, setStakedAmount] = useState(0);
  const [availableRewards, setAvailableRewards] = useState<RewardHistory[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'rewards' | 'stake'>('overview');

  const fetchTokenData = useCallback(async () => {
    if (!publicKey) return;
    
    setLoading(true);
    try {
      const tokenBalance = await getTokenBalance(publicKey);
      setBalance(tokenBalance.balance);
      
      // Mock data for rewards and staking
      setStakedAmount(Math.random() * 100);
      setAvailableRewards([
        {
          id: '1',
          type: 'daily',
          amount: 0.1,
          timestamp: Date.now() - 86400000,
          claimed: false,
        },
        {
          id: '2',
          type: 'streak',
          amount: 5.0,
          timestamp: Date.now() - 172800000,
          claimed: false,
        },
      ]);
    } catch (error) {
      console.error('Error fetching token data:', error);
    }
    setLoading(false);
  }, [publicKey]);

  useEffect(() => {
    if (connected && publicKey) {
      fetchTokenData();
    }
  }, [connected, publicKey, fetchTokenData]);

  const handleClaimReward = async (reward: RewardHistory) => {
    if (!publicKey) return;
    
    setLoading(true);
    try {
      await claimReward(null, reward.amount);
      
      setAvailableRewards(prev => 
        prev.map(r => r.id === reward.id ? { ...r, claimed: true } : r)
      );
      
      setBalance(prev => prev + reward.amount);
      
      toast.success(`Claimed ${reward.amount} HILO!`, {
        icon: '🎉',
        style: {
          background: 'rgba(215, 206, 178, 0.1)',
          color: '#d7ceb2',
          border: '1px solid rgba(215, 206, 178, 0.2)',
          backdropFilter: 'blur(10px)',
        },
      });
    } catch (error) {
      toast.error('Failed to claim reward');
      console.error('Claim error:', error);
    }
    setLoading(false);
  };

  const getRewardIcon = (type: RewardHistory['type']) => {
    switch (type) {
      case 'daily':
        return <Gift className="w-4 h-4" />;
      case 'streak':
        return <Zap className="w-4 h-4" />;
      case 'leaderboard':
        return <TrendingUp className="w-4 h-4" />;
    }
  };

  const getRewardDescription = (type: RewardHistory['type']) => {
    switch (type) {
      case 'daily':
        return 'Daily Play Bonus';
      case 'streak':
        return 'Streak Achievement';
      case 'leaderboard':
        return 'Leaderboard Reward';
    }
  };

  const totalClaimable = availableRewards
    .filter(r => !r.claimed)
    .reduce((sum, r) => sum + r.amount, 0);

  if (!connected) {
    return (
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 max-w-md mx-auto"
        >
          <Coins className="w-12 h-12 text-ocean-accent mx-auto mb-4" />
          <h3 className="text-xl font-bold text-ocean-accent mb-2">Connect Wallet</h3>
          <p className="text-ocean-secondary">
            Connect your wallet to manage HILO tokens and claim rewards
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Coins className="w-8 h-8 text-ocean-accent" />
          <h2 className="text-3xl font-bold text-ocean-accent">Token Management</h2>
        </div>
        
        {/* Balance Overview */}
        <div className="glass-card p-6 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-sm text-ocean-secondary mb-1">Available Balance</div>
              <motion.div
                key={balance}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-ocean-accent"
              >
                {formatTokenAmount(balance, 2)} HILO
              </motion.div>
            </div>
            
            <div className="text-center">
              <div className="text-sm text-ocean-secondary mb-1">Staked Amount</div>
              <div className="text-2xl font-bold text-ocean-accent">
                {formatTokenAmount(stakedAmount, 2)} HILO
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-sm text-ocean-secondary mb-1">Claimable Rewards</div>
              <div className="text-2xl font-bold text-ocean-accent">
                {formatTokenAmount(totalClaimable, 2)} HILO
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="glass-card p-2 rounded-lg flex space-x-1 max-w-md mx-auto">
        {(['overview', 'rewards', 'stake'] as const).map((tab) => (
          <motion.button
            key={tab}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(tab)}
            className={`
              flex-1 px-4 py-2 rounded-md font-medium transition-all duration-200 capitalize
              ${activeTab === tab 
                ? 'bg-ocean-accent text-ocean-primary' 
                : 'text-ocean-secondary hover:text-ocean-accent'
              }
            `}
          >
            {tab}
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-lg">
                <h3 className="font-semibold text-ocean-accent mb-3">How to Earn HILO</h3>
                <div className="space-y-2 text-sm text-ocean-secondary">
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4 text-ocean-accent" />
                    <span>0.1 HILO daily for playing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-ocean-accent" />
                    <span>5 HILO bonus for 10+ streaks</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-ocean-accent" />
                    <span>Weekly leaderboard rewards</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-4 rounded-lg">
                <h3 className="font-semibold text-ocean-accent mb-3">Token Utility</h3>
                <div className="space-y-2 text-sm text-ocean-secondary">
                  <div>• Entry fees for competitive modes</div>
                  <div>• Stake for score multipliers</div>
                  <div>• Unlock premium search packs</div>
                  <div>• Purchase hints and power-ups</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'rewards' && (
          <motion.div
            key="rewards"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            {availableRewards.length === 0 ? (
              <div className="text-center py-8">
                <Gift className="w-16 h-16 text-ocean-neutral mx-auto mb-4 opacity-50" />
                <p className="text-ocean-secondary">No rewards available</p>
              </div>
            ) : (
              <div className="space-y-3">
                {availableRewards.map((reward) => (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`
                      glass-card p-4 rounded-lg flex items-center justify-between
                      ${reward.claimed ? 'opacity-50' : ''}
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-ocean-accent">
                        {getRewardIcon(reward.type)}
                      </div>
                      <div>
                        <div className="font-medium text-ocean-accent">
                          {getRewardDescription(reward.type)}
                        </div>
                        <div className="text-sm text-ocean-secondary">
                          {new Date(reward.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="font-bold text-ocean-accent">
                          +{formatTokenAmount(reward.amount, 2)} HILO
                        </div>
                      </div>

                      {!reward.claimed ? (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleClaimReward(reward)}
                          disabled={loading}
                          className="glass-button px-4 py-2 rounded-lg font-medium text-ocean-accent disabled:opacity-50"
                        >
                          Claim
                        </motion.button>
                      ) : (
                        <div className="text-sm text-ocean-neutral">Claimed</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'stake' && (
          <motion.div
            key="stake"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <div className="glass-card p-6 rounded-lg text-center">
              <Lock className="w-12 h-12 text-ocean-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-ocean-accent mb-2">Staking Coming Soon</h3>
              <p className="text-ocean-secondary mb-4">
                Stake your HILO tokens to earn multipliers and boost your rewards!
              </p>
              <div className="text-sm text-ocean-neutral">
                • 2x score multiplier for 100+ HILO staked<br />
                • 3x score multiplier for 500+ HILO staked<br />
                • Exclusive access to premium game modes
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}