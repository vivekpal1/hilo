'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Trophy, Coins } from 'lucide-react';
import Link from 'next/link';

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="sm:hidden">
      {/* Menu Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={toggleMenu}
        className="glass-button p-2 rounded-lg"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-ocean-accent" />
        ) : (
          <Menu className="w-5 h-5 text-ocean-accent" />
        )}
      </motion.button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-ocean-primary/80 backdrop-blur-sm z-40"
              onClick={closeMenu}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full right-0 mt-2 w-48 glass-card rounded-lg shadow-xl z-50"
            >
              <nav className="p-2">
                <Link 
                  href="/leaderboard"
                  onClick={closeMenu}
                  className="flex items-center space-x-2 w-full p-3 text-ocean-neutral hover:text-ocean-accent hover:bg-ocean-accent/10 rounded-lg transition-colors"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Leaderboard</span>
                </Link>
                
                <Link 
                  href="/tokens"
                  onClick={closeMenu}
                  className="flex items-center space-x-2 w-full p-3 text-ocean-neutral hover:text-ocean-accent hover:bg-ocean-accent/10 rounded-lg transition-colors"
                >
                  <Coins className="w-4 h-4" />
                  <span>Tokens</span>
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}