'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1000, height: 800 });

  useEffect(() => {
    setMounted(true);
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!mounted) {
    return null; // Don't render on server
  }

  // Fixed positions for particles to avoid hydration mismatch
  const particlePositions = [
    { x: dimensions.width * 0.1, y: dimensions.height * 0.2 },
    { x: dimensions.width * 0.3, y: dimensions.height * 0.1 },
    { x: dimensions.width * 0.6, y: dimensions.height * 0.3 },
    { x: dimensions.width * 0.8, y: dimensions.height * 0.15 },
    { x: dimensions.width * 0.2, y: dimensions.height * 0.7 },
    { x: dimensions.width * 0.9, y: dimensions.height * 0.6 },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated Wave Elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, #ffd700 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, #00aaff 0%, transparent 50%)',
            'radial-gradient(circle at 40% 80%, #00ff88 0%, transparent 50%)',
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />

      {/* Floating Particles */}
      {particlePositions.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-ocean-accent/30 rounded-full"
          initial={{ x: pos.x, y: pos.y }}
          animate={{
            x: pos.x + (Math.sin(i) * 100),
            y: pos.y + (Math.cos(i) * 100),
          }}
          transition={{
            duration: 15 + i * 2,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Large Wave Effect */}
      <motion.div
        className="absolute -inset-10 opacity-5"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 120%, #ffd700, transparent)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 1, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Static Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'1\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")'
      }} />
    </div>
  );
}