import React from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Diamond, Circle, Hexagon, Triangle, Square, Infinity, Wind, Sparkles } from 'lucide-react';

interface NavigationProps {
  currentSet: number;
}

export default function Navigation({ currentSet }: NavigationProps) {
  const [location, setLocation] = useLocation();

  const icons = [
    { id: 1, icon: Diamond, label: 'Classic' },
    { id: 2, icon: Circle, label: 'Halo' },
    { id: 3, icon: Hexagon, label: 'Modern' },
    { id: 4, icon: Triangle, label: 'Trilliant' },
    { id: 5, icon: Square, label: 'Princess' },
    { id: 6, icon: Infinity, label: 'Eternity' },
    { id: 7, icon: Wind, label: 'Nature' },
    { id: 8, icon: Sparkles, label: 'Royal' },
  ];

  return (
    <motion.div 
      className="fixed left-0 top-0 h-full w-24 z-50 flex flex-col items-center justify-between py-12 glass-panel border-r border-white/10"
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Logo */}
      <Link href="/portal">
        <div className="w-10 h-10 rounded-full border border-[#d4a5b1] flex items-center justify-center cursor-pointer">
          <span className="font-display font-bold text-[#d4a5b1]">N</span>
        </div>
      </Link>

      {/* Nav Items */}
      <div className="flex flex-col gap-6">
        {icons.map((item) => {
          const isActive = currentSet === item.id;
          const Icon = item.icon;
          
          return (
            <Link key={item.id} href={`/set/${item.id}`}>
              <div className="group relative flex items-center justify-center w-10 h-10 cursor-pointer">
                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${isActive ? 'bg-[#d4a5b1]/20 shadow-[0_0_15px_rgba(212,165,177,0.3)]' : 'group-hover:bg-white/5'}`} />
                <Icon 
                  size={18} 
                  className={`transition-colors duration-300 ${isActive ? 'text-[#d4a5b1]' : 'text-white/30 group-hover:text-white'}`} 
                  strokeWidth={1.5}
                />
                
                {/* Tooltip */}
                <div className="absolute left-full ml-4 px-3 py-1 glass-panel opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span className="text-[10px] uppercase tracking-widest text-white">{item.label}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-4">
        <Link href="/customization">
           <div className="w-10 h-10 flex items-center justify-center cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
             <span className="writing-vertical font-ui text-[10px] tracking-widest uppercase rotate-180">Customize</span>
           </div>
        </Link>
      </div>
    </motion.div>
  );
}
