'use client';

import { motion } from 'framer-motion';
import { SearchTerm } from '@/lib/search-terms';

interface GameCardProps {
  term: SearchTerm;
  revealed?: boolean;
  isComparison?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function GameCard({ 
  term, 
  revealed = false, 
  isComparison = false, 
  onClick,
  disabled = false 
}: GameCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        glass-card p-4 sm:p-6 cursor-pointer transition-all duration-300 noise-overlay
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl hover:scale-105'}
        ${isComparison ? 'border-ocean-accent/40 bg-ocean-accent/5' : ''}
      `}
      style={{
        borderColor: term.color ? `${term.color}40` : undefined,
        background: term.color ? `linear-gradient(135deg, ${term.color}10, ${term.color}05)` : undefined,
      }}
      onClick={disabled ? undefined : onClick}
    >
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 mb-2">
          {term.emoji && (
            <span className="text-2xl sm:text-3xl" role="img" aria-label={term.category}>
              {term.emoji}
            </span>
          )}
          {term.category && (
            <span 
              className="text-xs px-2 py-1 rounded-full font-medium"
              style={{ 
                backgroundColor: term.color ? `${term.color}20` : 'rgba(245, 230, 168, 0.2)',
                color: term.color || '#f5e6a8'
              }}
            >
              {term.category}
            </span>
          )}
        </div>
        
        <motion.h3 
          className="text-lg sm:text-xl font-bold text-ocean-light"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          {term.term}
        </motion.h3>
        
        {term.description && (
          <p className="text-xs sm:text-sm text-ocean-muted">
            {term.description}
          </p>
        )}

        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-ocean-neutral">Monthly Google Searches (2017)</p>
          
          {revealed ? (
            <motion.div
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 20,
                delay: 0.2 
              }}
              className="text-2xl sm:text-3xl font-bold text-ocean-accent"
              style={{ color: term.color || '#f5e6a8' }}
            >
              {formatNumber(term.monthlyVolume)}
            </motion.div>
          ) : (
            <motion.div 
              className="text-2xl sm:text-3xl font-bold text-ocean-neutral"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ???
            </motion.div>
          )}
        </div>

        {!revealed && !isComparison && (
          <motion.div 
            className="text-sm text-ocean-secondary opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.3 }}
          >
            Click to reveal
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}