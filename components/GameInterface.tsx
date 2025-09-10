'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown, Trophy } from 'lucide-react';
import { GameCard } from './GameCard';
import { SearchTerm, getRandomPair } from '@/lib/search-terms';
import { toast } from 'react-hot-toast';
import { useWallet } from '@solana/wallet-adapter-react';

interface GameState {
  currentTerm: SearchTerm;
  nextTerm: SearchTerm;
  streak: number;
  totalGames: number;
  isRevealed: boolean;
  gameOver: boolean;
  showResult: boolean;
}

export function GameInterface() {
  const { publicKey, connected } = useWallet();
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (connected) {
      startNewGame();
    }
  }, [connected]);

  const startNewGame = () => {
    const [first, second] = getRandomPair();
    setGameState({
      currentTerm: first,
      nextTerm: second,
      streak: 0,
      totalGames: 0,
      isRevealed: false,
      gameOver: false,
      showResult: false,
    });
  };

  const handleGuess = async (guess: 'higher' | 'lower') => {
    if (!gameState || gameState.isRevealed || isLoading) return;

    setIsLoading(true);
    
    const correct = guess === 'higher' 
      ? gameState.nextTerm.monthlyVolume > gameState.currentTerm.monthlyVolume
      : gameState.nextTerm.monthlyVolume < gameState.currentTerm.monthlyVolume;

    // Reveal the answer
    setGameState(prev => prev ? { ...prev, isRevealed: true, showResult: true } : null);

    setTimeout(() => {
      if (correct) {
        // Correct guess - continue game
        const [, newNext] = getRandomPair();
        setGameState(prev => prev ? {
          ...prev,
          currentTerm: prev.nextTerm,
          nextTerm: newNext,
          streak: prev.streak + 1,
          totalGames: prev.totalGames + 1,
          isRevealed: false,
          showResult: false,
        } : null);
        
        toast.success(`Correct! Streak: ${gameState.streak + 1}`, {
          icon: '🎉',
          style: {
            background: 'rgba(215, 206, 178, 0.1)',
            color: '#d7ceb2',
            border: '1px solid rgba(215, 206, 178, 0.2)',
            backdropFilter: 'blur(10px)',
          },
        });
      } else {
        // Wrong guess - game over
        setGameState(prev => prev ? {
          ...prev,
          gameOver: true,
          totalGames: prev.totalGames + 1,
        } : null);
        
        toast.error(`Wrong! Final streak: ${gameState.streak}`, {
          icon: '😞',
          style: {
            background: 'rgba(215, 206, 178, 0.1)',
            color: '#d7ceb2',
            border: '1px solid rgba(215, 206, 178, 0.2)',
            backdropFilter: 'blur(10px)',
          },
        });

        // Submit score (placeholder for now)
        if (connected && publicKey) {
          console.log('Submitting score:', gameState.streak, gameState.totalGames + 1);
        }
      }
      setIsLoading(false);
    }, 2000);
  };

  const getStreakReward = (streak: number): string => {
    if (streak >= 20) return '🏆 Legend!';
    if (streak >= 15) return '🔥 On Fire!';
    if (streak >= 10) return '⚡ Hot Streak!';
    if (streak >= 5) return '🌟 Good Run!';
    return '';
  };

  if (!connected) {
    return (
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 max-w-md mx-auto"
        >
          <Trophy className="w-12 h-12 text-ocean-accent mx-auto mb-4" />
          <h3 className="text-xl font-bold text-ocean-accent mb-2">Connect Your Wallet</h3>
          <p className="text-ocean-secondary">
            Connect your Solana wallet to start playing and earn HILO tokens!
          </p>
        </motion.div>
      </div>
    );
  }

  if (!gameState) {
    return (
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-ocean-accent border-t-transparent rounded-full mx-auto"
        />
        <p className="text-ocean-secondary mt-2">Loading game...</p>
      </div>
    );
  }

  if (gameState.gameOver) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6"
      >
        <div className="glass-card p-8 max-w-md mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Trophy className="w-16 h-16 text-ocean-accent mx-auto mb-4" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-ocean-accent mb-2">Game Over!</h2>
          <div className="space-y-2 text-ocean-secondary">
            <p>Final Streak: <span className="font-bold text-ocean-accent">{gameState.streak}</span></p>
            <p>Total Games: <span className="font-bold text-ocean-accent">{gameState.totalGames}</span></p>
            {getStreakReward(gameState.streak) && (
              <motion.p 
                className="text-lg font-bold text-ocean-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {getStreakReward(gameState.streak)}
              </motion.p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startNewGame}
            className="glass-button px-6 py-3 rounded-lg font-semibold text-ocean-accent mt-6 block mx-auto"
          >
            Play Again
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Game Stats */}
      <motion.div 
        className="flex justify-center space-x-6 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="glass-card px-4 py-2 rounded-lg">
          <div className="text-sm text-ocean-secondary">Streak</div>
          <motion.div 
            key={gameState.streak}
            className="text-xl font-bold text-ocean-accent"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {gameState.streak}
          </motion.div>
        </div>
        
        <div className="glass-card px-4 py-2 rounded-lg">
          <div className="text-sm text-ocean-secondary">Games</div>
          <div className="text-xl font-bold text-ocean-accent">{gameState.totalGames}</div>
        </div>
      </motion.div>

      {/* Game Cards */}
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GameCard
          term={gameState.currentTerm}
          revealed={true}
          isComparison={true}
        />
        
        <AnimatePresence mode="wait">
          <GameCard
            key={gameState.nextTerm.term}
            term={gameState.nextTerm}
            revealed={gameState.isRevealed}
          />
        </AnimatePresence>
      </div>

      {/* Game Controls */}
      {!gameState.isRevealed && (
        <motion.div 
          className="flex justify-center space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isLoading}
            onClick={() => handleGuess('higher')}
            className="glass-button px-8 py-4 rounded-lg font-semibold text-ocean-accent flex items-center space-x-2 disabled:opacity-50"
          >
            <ArrowUp className="w-5 h-5" />
            <span>Higher</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isLoading}
            onClick={() => handleGuess('lower')}
            className="glass-button px-8 py-4 rounded-lg font-semibold text-ocean-accent flex items-center space-x-2 disabled:opacity-50"
          >
            <ArrowDown className="w-5 h-5" />
            <span>Lower</span>
          </motion.button>
        </motion.div>
      )}

      {/* Result Animation */}
      <AnimatePresence>
        {gameState.showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              className="text-4xl font-bold"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 0.5 }}
            >
              {gameState.nextTerm.monthlyVolume > gameState.currentTerm.monthlyVolume ? '📈' : '📉'}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}