import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';

function DiamondDust(props: any) {
  const ref = useRef<any>();
  // @ts-ignore - maath types are sometimes tricky
  const [sphere] = React.useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#fff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function IntroPage() {
  const [_, setLocation] = useLocation();

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <DiamondDust />
          <ambientLight intensity={0.5} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="space-y-8"
        >
          <h1 className="text-5xl md:text-7xl font-display text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
            Nurten 2026
          </h1>
          <p className="text-lg md:text-xl font-body text-rose-100/80 tracking-[0.3em] uppercase">
            World's Most Advanced Digital Diamond Catalog
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          whileHover={{ scale: 1.05, borderColor: "rgba(183, 110, 121, 0.8)" }}
          onClick={() => setLocation('/portal')}
          className="mt-16 px-12 py-4 border border-white/20 text-white font-ui tracking-widest uppercase text-sm glass-panel hover:bg-white/10 transition-all duration-500 pointer-events-auto cursor-pointer"
        >
          Enter Experience
        </motion.button>
      </div>
    </div>
  );
}
