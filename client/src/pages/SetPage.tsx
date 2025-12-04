import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute } from 'wouter';
import { Canvas } from '@react-three/fiber';
import { Environment, Stage, Float } from '@react-three/drei';
import Navigation from '@/components/Navigation';
import modelImage from '@assets/generated_images/high_fashion_model_wearing_diamond_necklace.png';
import ringImage from '@assets/generated_images/photorealistic_diamond_ring_with_sparkles.png';

export default function SetPage() {
  const [match, params] = useRoute('/set/:id');
  const setId = params?.id || '1';
  const [viewMode, setViewMode] = useState<'model' | 'product'>('model');

  return (
    <div className="w-full h-screen bg-[#050505] text-white overflow-hidden flex">
      <Navigation currentSet={parseInt(setId)} />

      {/* Split View */}
      <div className="flex-1 flex relative">
        
        {/* Model View (Left Panel - Ambient) */}
        <motion.div 
          className="relative w-1/2 h-full overflow-hidden border-r border-white/5"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img 
            src={modelImage} 
            alt="Model" 
            className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-1000 scale-105 hover:scale-100" 
          />
          <div className="absolute bottom-0 left-0 p-12 bg-gradient-to-t from-black to-transparent w-full">
            <h2 className="text-6xl font-display text-gradient-gold mb-4">The Ethereal Collection</h2>
            <p className="font-body text-xl text-white/70 max-w-md italic">
              "Every stone is a feeling, every piece is a love story."
            </p>
          </div>
          
          {/* Mode Switcher */}
          <button 
            onClick={() => setViewMode('model')}
            className={`absolute top-1/2 left-12 -translate-y-1/2 -rotate-90 origin-left text-xs tracking-[0.3em] uppercase hover:text-[#d4a5b1] transition-colors ${viewMode === 'model' ? 'text-[#d4a5b1]' : 'text-white/30'}`}
          >
            Motion Portrait
          </button>
        </motion.div>

        {/* Product View (Right Panel - Interactive) */}
        <motion.div 
          className="relative w-1/2 h-full bg-[#080808]"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="absolute top-12 right-12 z-20 flex gap-8">
             <div className="text-right">
               <h3 className="font-ui text-xs text-white/40 tracking-widest uppercase">Carat</h3>
               <p className="font-display text-2xl">2.45</p>
             </div>
             <div className="text-right">
               <h3 className="font-ui text-xs text-white/40 tracking-widest uppercase">Clarity</h3>
               <p className="font-display text-2xl">VVS1</p>
             </div>
             <div className="text-right">
               <h3 className="font-ui text-xs text-white/40 tracking-widest uppercase">Cut</h3>
               <p className="font-display text-2xl">Ideal</p>
             </div>
          </div>

          {/* 3D Viewer Placeholder */}
          <div className="w-full h-[70%] relative cursor-move">
            <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                 {/* In a real app, we'd load a GLTF here. For now, a simple sphere with environment mapping */}
                 <mesh>
                   <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                   <meshStandardMaterial 
                      color="#ffffff" 
                      roughness={0.1} 
                      metalness={1}
                      envMapIntensity={1}
                   />
                 </mesh>
              </Float>
              <Environment preset="city" />
            </Canvas>
            
            {/* Fallback Overlay for visual richness */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20 mix-blend-screen">
              <img src={ringImage} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Actions */}
          <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-black to-transparent">
            <div className="flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-display mb-2">Solitaire Supreme</h1>
                <p className="font-ui text-rose-200/60 text-sm tracking-widest">$125,000 USD</p>
              </div>
              
              <div className="flex gap-4">
                <button className="px-8 py-4 glass-panel border border-white/20 hover:bg-white/10 uppercase tracking-widest text-xs transition-all">
                  AR Try-On
                </button>
                <button className="px-8 py-4 bg-[#d4a5b1] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
                  Add to Collection
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
