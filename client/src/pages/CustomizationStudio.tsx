import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, Check } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Environment, Stage, Float } from '@react-three/drei';

export default function CustomizationStudio() {
  const [metal, setMetal] = useState('rose');
  const [gem, setGem] = useState('diamond');
  const [engraving, setEngraving] = useState('');

  const metals = [
    { id: 'rose', name: 'Rose Gold', color: '#d4a5b1' },
    { id: 'yellow', name: 'Yellow Gold', color: '#eecf5d' },
    { id: 'white', name: 'White Gold', color: '#e6e6e6' },
    { id: 'platinum', name: 'Platinum', color: '#a0a0a0' }
  ];

  const gems = [
    { id: 'diamond', name: 'Diamond', color: '#ffffff' },
    { id: 'ruby', name: 'Ruby', color: '#ff0000' },
    { id: 'emerald', name: 'Emerald', color: '#00ff00' },
    { id: 'sapphire', name: 'Sapphire', color: '#0000ff' }
  ];

  return (
    <div className="w-full h-screen bg-[#050505] text-white overflow-hidden flex">
      {/* Left Panel - Controls */}
      <div className="w-[400px] glass-panel h-full p-12 z-10 border-r border-white/10 flex flex-col">
        <div className="mb-12">
          <Link href="/portal">
            <button className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-50 hover:opacity-100 mb-8">
              <ArrowLeft size={14} /> Back to Collection
            </button>
          </Link>
          <h1 className="text-4xl font-display mb-2">Design Your Story</h1>
          <p className="text-white/50 font-body italic">Create a piece as unique as you.</p>
        </div>

        <div className="space-y-10 flex-1 overflow-y-auto no-scrollbar pr-4">
          
          {/* Metal Selection */}
          <section>
            <h3 className="text-xs font-ui uppercase tracking-widest text-white/40 mb-4">Select Metal</h3>
            <div className="grid grid-cols-2 gap-4">
              {metals.map((m) => (
                <button 
                  key={m.id}
                  onClick={() => setMetal(m.id)}
                  className={`p-4 border transition-all duration-300 text-left group relative overflow-hidden ${metal === m.id ? 'border-[#d4a5b1] bg-white/5' : 'border-white/10 hover:border-white/30'}`}
                >
                  <div className="w-4 h-4 rounded-full mb-2" style={{ backgroundColor: m.color }} />
                  <span className="text-sm font-ui uppercase tracking-wider block">{m.name}</span>
                  {metal === m.id && <div className="absolute top-2 right-2"><Check size={12} className="text-[#d4a5b1]" /></div>}
                </button>
              ))}
            </div>
          </section>

          {/* Gem Selection */}
          <section>
            <h3 className="text-xs font-ui uppercase tracking-widest text-white/40 mb-4">Select Gemstone</h3>
            <div className="grid grid-cols-2 gap-4">
              {gems.map((g) => (
                <button 
                  key={g.id}
                  onClick={() => setGem(g.id)}
                  className={`p-4 border transition-all duration-300 text-left group relative overflow-hidden ${gem === g.id ? 'border-[#d4a5b1] bg-white/5' : 'border-white/10 hover:border-white/30'}`}
                >
                   <div className="w-4 h-4 rounded-full mb-2 border border-white/20" style={{ backgroundColor: g.color, boxShadow: `0 0 10px ${g.color}` }} />
                   <span className="text-sm font-ui uppercase tracking-wider block">{g.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Engraving */}
          <section>
            <h3 className="text-xs font-ui uppercase tracking-widest text-white/40 mb-4">Engraving</h3>
            <input 
              type="text" 
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="Enter text..." 
              className="w-full bg-transparent border-b border-white/20 py-2 font-display text-xl focus:outline-none focus:border-[#d4a5b1] placeholder:text-white/10"
              maxLength={20}
            />
            <div className="text-right text-[10px] text-white/30 mt-2">{engraving.length}/20</div>
          </section>

        </div>

        {/* Footer Actions */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs uppercase tracking-widest text-white/50">Estimated Total</span>
            <span className="font-display text-xl">$3,450</span>
          </div>
          <button className="w-full py-4 bg-[#d4a5b1] text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
            Review Order
          </button>
        </div>
      </div>

      {/* Right Panel - Live Preview */}
      <div className="flex-1 bg-[#080808] relative">
        <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh>
               <torusGeometry args={[1, 0.4, 16, 100]} />
               <meshStandardMaterial 
                  color={metals.find(m => m.id === metal)?.color} 
                  roughness={0.1} 
                  metalness={1}
               />
            </mesh>
            {/* Simple gem representation */}
            <mesh position={[0, 1.2, 0]}>
               <octahedronGeometry args={[0.4]} />
               <meshStandardMaterial 
                  color={gems.find(g => g.id === gem)?.color}
                  emissive={gems.find(g => g.id === gem)?.color}
                  emissiveIntensity={0.5}
                  roughness={0} 
                  metalness={0.5}
                  transparent
                  opacity={0.9}
               />
            </mesh>
          </Float>
          <Environment preset="studio" />
        </Canvas>

        <div className="absolute top-12 right-12">
           <h2 className="font-display text-6xl text-white/5 select-none">PREVIEW</h2>
        </div>
        
        {engraving && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 glass-panel px-8 py-4 rounded-lg">
            <p className="font-display text-2xl text-[#d4a5b1] italic">"{engraving}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
