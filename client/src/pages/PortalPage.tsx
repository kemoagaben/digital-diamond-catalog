import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import roseGoldPortal from '@assets/generated_images/abstract_rose_gold_liquid_metal_portal.png';

export default function PortalPage() {
  const [_, setLocation] = useLocation();

  const sets = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    label: `SET 0${i + 1}`,
    angle: (i * 360) / 8
  }));

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a0b0e] via-[#050505] to-[#050505]" />

      {/* Center Portal */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 w-[600px] h-[600px] rounded-full flex items-center justify-center"
      >
        <img 
          src={roseGoldPortal} 
          alt="Rose Gold Portal" 
          className="w-full h-full object-cover opacity-80 mix-blend-screen animate-[spin_60s_linear_infinite]" 
        />
        
        <div className="absolute inset-0 flex items-center justify-center">
           <h2 className="text-4xl font-display text-transparent bg-clip-text bg-gradient-to-b from-[#d4a5b1] to-[#8e5e68] tracking-[0.2em]">
             SELECT SET
           </h2>
        </div>
      </motion.div>

      {/* Orbiting Sets */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {sets.map((set) => {
          // Calculate position on a circle
          // We'll use CSS transforms for the rotation to keep it simple and performant
          return (
            <div 
              key={set.id}
              className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{ 
                transform: `rotate(${set.angle}deg)` 
              }}
            >
              <motion.button
                whileHover={{ scale: 1.2 }}
                onClick={() => setLocation(`/set/${set.id}`)}
                className="pointer-events-auto cursor-pointer group relative"
                style={{ 
                  transform: `translateY(-350px) rotate(-${set.angle}deg)` 
                }}
              >
                <div className="w-16 h-16 rounded-full border border-white/20 glass-panel flex items-center justify-center group-hover:border-[#d4a5b1] group-hover:shadow-[0_0_30px_rgba(212,165,177,0.3)] transition-all duration-500">
                  <span className="font-ui text-xs tracking-widest text-white/70 group-hover:text-white">{set.id}</span>
                </div>
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-[10px] uppercase tracking-[0.2em] text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap">
                  Explore Set {set.id}
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
