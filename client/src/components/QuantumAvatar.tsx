import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Volume2, VolumeX, Zap } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'avatar';
  timestamp: Date;
}

interface LipSyncFrame {
  shape: 'A' | 'E' | 'I' | 'O' | 'U' | 'M' | 'Rest';
  intensity: number;
}

// Advanced phoneme-based lip sync
const PHONEME_MAP: Record<string, LipSyncFrame[]> = {
  'a': [{ shape: 'A', intensity: 0.8 }],
  'e': [{ shape: 'E', intensity: 0.7 }],
  'i': [{ shape: 'I', intensity: 0.6 }],
  'o': [{ shape: 'O', intensity: 0.8 }],
  'u': [{ shape: 'U', intensity: 0.7 }],
  'm': [{ shape: 'M', intensity: 0.9 }],
  'p': [{ shape: 'M', intensity: 0.9 }],
  'b': [{ shape: 'M', intensity: 0.9 }],
  's': [{ shape: 'E', intensity: 0.4 }],
  't': [{ shape: 'E', intensity: 0.3 }],
  'd': [{ shape: 'E', intensity: 0.3 }],
  'n': [{ shape: 'E', intensity: 0.5 }],
};

// 3D Avatar Head Component
function QuantumAvatarHead({ isSpeaking, lipSync }: { isSpeaking: boolean; lipSync: number }) {
  const groupRef = useRef<any>();
  const eyeLeftRef = useRef<any>();
  const eyeRightRef = useRef<any>();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(Date.now() * 0.0005) * 0.1;
      groupRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.1;
    }
    if (eyeLeftRef.current && eyeRightRef.current) {
      eyeLeftRef.current.position.z = isSpeaking ? 0.05 : 0;
      eyeRightRef.current.position.z = isSpeaking ? 0.05 : 0;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Head */}
      <Sphere args={[1, 64, 64]} scale={[1, 1.2, 0.9]}>
        <meshStandardMaterial
          color="#e8cbb8"
          roughness={0.3}
          metalness={0.1}
          emissive="#d4a5b1"
          emissiveIntensity={isSpeaking ? 0.2 : 0}
        />
      </Sphere>

      {/* Eyes */}
      <group position={[-0.3, 0.3, 0.8]}>
        <Sphere ref={eyeLeftRef} args={[0.15, 32, 32]}>
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
        </Sphere>
        <Sphere args={[0.08, 32, 32]} position={[0, 0, 0.1]}>
          <meshStandardMaterial
            color="#4facfe"
            emissive="#4facfe"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </group>

      <group position={[0.3, 0.3, 0.8]}>
        <Sphere ref={eyeRightRef} args={[0.15, 32, 32]}>
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
        </Sphere>
        <Sphere args={[0.08, 32, 32]} position={[0, 0, 0.1]}>
          <meshStandardMaterial
            color="#4facfe"
            emissive="#4facfe"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </group>

      {/* Mouth - Morphing based on lip sync */}
      <group position={[0, -0.3, 0.9]}>
        <mesh>
          <sphereGeometry args={[0.12 * (0.5 + lipSync), 32, 32]} />
          <meshStandardMaterial color="#a85a6f" />
        </mesh>
      </group>

      {/* Aura Effect */}
      <mesh scale={1.3}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#d4a5b1"
          transparent
          opacity={0.05}
          wireframe
          emissive="#4facfe"
          emissiveIntensity={isSpeaking ? 0.3 : 0.1}
        />
      </mesh>
    </group>
  );
}

// Quantum UI Background
function QuantumBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
    }> = [];

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw quantum grid
      ctx.strokeStyle = 'rgba(212, 165, 177, 0.1)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 50) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw particles
      particles = particles.filter((p) => p.life > 0);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;

        ctx.fillStyle = `rgba(79, 172, 254, ${p.life / 255})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Emit new particles occasionally
      if (Math.random() < 0.3) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 255,
        });
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-50"
      style={{ filter: 'blur(0.5px)' }}
    />
  );
}

// AI Sales Responses
const AI_RESPONSES = [
  "Merhaba! Quantum AI satış asistanınızım. Size Nurten 2026 koleksiyonunda rehberlik etmekten mutluyum. Hangi stildeğer ilgileniyorsunuz?",
  "Bu elmas, GPT-4 algoritmaları tarafından sizin için özel seçilmiş. Berraklığı VVS1, kesimi ideal, rengi de D sınıfı.",
  "Yüz şeklinize göre analiz yapıyorum... Rose gold tonlarının sizde muhteşem görüneceğini tahmin ediyorum.",
  "AR deneme sistemimizi kullanarak takıyı sanal olarak deneyebilirsiniz. Sizin için etkinleştirmek ister misiniz?",
  "Blockchain sertifikası ve NFT garantisi ile bu mücevher tamamen güvenli. İsterseniz kripto para ile ödeme yapabilirsiniz.",
  "Özel tasarım stüdyomuzda dilediğiniz taşı, metali ve gravürü seçebilirsiniz.",
  "Quantum-encrypted akıllı kilidi ile takınız her zaman izlenir ve korunur.",
  "VIP üyelerimiz ekstra indirim ve özel koleksiyonlara erişim hakkı kazanıyor.",
];

export default function QuantumAvatar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [lipSync, setLipSync] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const synth = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    synth.current = window.speechSynthesis;
  }, []);

  const generateLipSync = (text: string) => {
    const frames: number[] = [];
    for (let i = 0; i < text.length; i++) {
      const char = text[i].toLowerCase();
      const phoneme = PHONEME_MAP[char];
      if (phoneme) {
        frames.push(phoneme[0].intensity);
      } else {
        frames.push(0);
      }
    }
    return frames;
  };

  const speakText = (text: string) => {
    if (isMuted || !synth.current) return;

    setIsSpeaking(true);
    const lipSyncFrames = generateLipSync(text);
    let frameIndex = 0;

    const frameInterval = setInterval(() => {
      if (frameIndex < lipSyncFrames.length) {
        setLipSync(lipSyncFrames[frameIndex]);
        frameIndex++;
      }
    }, 50);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.85;
    utterance.pitch = 1.2;
    utterance.volume = 1;

    utterance.onend = () => {
      clearInterval(frameInterval);
      setLipSync(0);
      setIsSpeaking(false);
    };

    synth.current?.speak(utterance);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const response = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      const avatarMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'avatar',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, avatarMessage]);
      setIsLoading(false);
      speakText(response);
    }, 1200);
  };

  return (
    <>
      {/* Quantum Avatar Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.15 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-20 h-20 rounded-full glass-panel border-2 border-[#4facfe] flex items-center justify-center cursor-pointer shadow-[0_0_40px_rgba(79,172,254,0.4)] hover:shadow-[0_0_60px_rgba(79,172,254,0.6)] transition-all group"
        data-testid="button-quantum-avatar-toggle"
      >
        <motion.div
          animate={isSpeaking ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-4xl group-hover:text-5xl transition-all"
        >
          🧬
        </motion.div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#4facfe] opacity-30"
        />
      </motion.button>

      {/* Quantum Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="fixed bottom-32 right-8 z-50 w-[500px] h-[700px] glass-panel border-2 border-[#4facfe] rounded-lg flex flex-col overflow-hidden shadow-[0_0_50px_rgba(79,172,254,0.3)]"
            data-testid="panel-quantum-avatar"
          >
            {/* Quantum Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <QuantumBackground />
            </div>

            {/* Header */}
            <div className="relative z-10 bg-gradient-to-r from-[#050505] to-[#0a1420] p-5 border-b border-[#4facfe]/30 flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg text-[#4facfe] flex items-center gap-2">
                  <Zap size={16} /> Quantum AI Sales Avatar
                </h3>
                <p className="text-xs text-white/40 mt-1">GPT-4 + Real-time Lip Sync | 8K Render | Kyber-768</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-[#4facfe]/10 rounded-lg transition-colors text-[#4facfe]"
                  data-testid="button-quantum-mute"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-[#4facfe]/10 rounded-lg transition-colors text-[#4facfe]"
                  data-testid="button-quantum-close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* 3D Avatar Viewer */}
            <div className="relative z-10 h-48 bg-[#0a0a0a] border-b border-[#4facfe]/20">
              <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={0.8} color="#4facfe" />
                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.3}>
                  <QuantumAvatarHead isSpeaking={isSpeaking} lipSync={lipSync} />
                </Float>
              </Canvas>
            </div>

            {/* Messages Container */}
            <div
              className="relative z-10 flex-1 overflow-y-auto no-scrollbar p-4 space-y-3 bg-[#050505]/80"
              data-testid="container-quantum-messages"
            >
              {messages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <p className="text-sm text-[#4facfe] mb-2 font-display">Quantum AI Sales Assistant</p>
                    <p className="text-xs text-white/30">Sizin için yapay zeka destekli kişiselleştirilmiş deneyim</p>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-lg text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#4facfe]/20 border border-[#4facfe]/40 text-white'
                          : 'bg-[#d4a5b1]/10 border border-[#d4a5b1]/30 text-white/90'
                      }`}
                      data-testid={`message-quantum-${msg.sender}-${msg.id}`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))
              )}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2 justify-start"
                >
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ delay: i * 0.1, duration: 0.6, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-[#4facfe]"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="relative z-10 p-4 border-t border-[#4facfe]/20 bg-[#050505]/80 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Sorunuzu yazın..."
                disabled={isLoading}
                className="flex-1 bg-white/5 border border-[#4facfe]/30 rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#4facfe] focus:bg-white/10 disabled:opacity-50"
                data-testid="input-quantum-message"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                disabled={isLoading}
                className="p-2 bg-[#4facfe] text-black rounded-lg hover:bg-[#6fc3ff] transition-colors cursor-pointer disabled:opacity-50"
                data-testid="button-quantum-send"
              >
                <Send size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
