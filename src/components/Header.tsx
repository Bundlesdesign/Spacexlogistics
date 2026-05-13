import React from 'react';
import { motion } from 'motion/react';
import { Space as SpaceX, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&q=80&w=2000" 
          alt="SpaceX Starship" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-space-black/40 via-space-black/70 to-space-black" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="flex items-center gap-2 text-white font-display font-bold tracking-tighter text-2xl">
            <span className="uppercase italic">Space</span>
            <div className="w-[1px] h-6 bg-white/20" />
            <span className="uppercase text-tesla-red">Tesla</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl font-display font-medium mb-6 leading-tight"
        >
          Orbital Success <br />
          <span className="text-white/70 italic">Fleet Fulfillment</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 font-sans leading-relaxed mb-10"
        >
          To celebrate the successful 2026 integration of the Starship V3 orbital network and the expansion of the Tesla AI-Fleet, SpaceX and Tesla have authorized the distribution of 2025-2026 production units.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.8, delay: 0.8 }}
           className="inline-flex items-center gap-3 glass-card px-6 py-3"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">Alpha Node Access Authorized</span>
        </motion.div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </header>
  );
};
