import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Volume2, VolumeX } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'avatar';
  timestamp: Date;
}

const AVATAR_RESPONSES = [
  "Merhaba! Nurten 2026 koleksiyonuna hoş geldiniz. Size yardımcı olmaktan mutluluk duyacağım.",
  "Hangi tür bir tasarım arıyorsunuz? Klasik, modern yoksa özel tasarım mı?",
  "Bu elmas taşı 2.45 karat, VVS1 berraklığında ve ideal kesimli. Gerçekten muhteşem!",
  "Kişisel stilleme önerileri sunabilirim. Lütfen yüz şeklinizi paylaşır mısınız?",
  "Rose gold, yellow gold veya platinum'dan hangisini tercih edersiniz?",
  "Özel bir hediye mi hazırlamak istiyorsunuz? Gravür seçeneğimiz harika!",
  "AR deneme sistemimiz ile virtual olarak takıyı deneyebilirsiniz.",
  "Fiyatlandırma konusunda soru var mı? Kredi kartı, kripto para veya taksit seçeneklerimiz var."
];

export default function AIAvatar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [lipSyncFrame, setLipSyncFrame] = useState(0);

  // Lip sync animation
  useEffect(() => {
    if (!isSpeaking) return;
    const interval = setInterval(() => {
      setLipSyncFrame((prev) => (prev + 1) % 4);
    }, 150);
    return () => clearInterval(interval);
  }, [isSpeaking]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsSpeaking(true);

    // Simulate avatar response
    setTimeout(() => {
      const response = AVATAR_RESPONSES[Math.floor(Math.random() * AVATAR_RESPONSES.length)];
      const avatarMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'avatar',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, avatarMessage]);

      // Speak response if not muted
      if (!isMuted && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response);
        utterance.lang = 'tr-TR';
        utterance.rate = 0.9;
        utterance.onend = () => setIsSpeaking(false);
        speechSynthesis.speak(utterance);
      } else {
        setIsSpeaking(false);
      }
    }, 800);
  };

  const getMouthShape = () => {
    const shapes = ['😐', '😊', '😮', '😄'];
    return shapes[lipSyncFrame];
  };

  return (
    <>
      {/* Floating Avatar Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full glass-panel border border-[#d4a5b1] flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(212,165,177,0.2)] hover:shadow-[0_0_40px_rgba(212,165,177,0.4)] transition-all"
        data-testid="button-avatar-toggle"
      >
        <motion.div
          animate={isSpeaking ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-3xl"
        >
          👩‍💼
        </motion.div>
      </motion.button>

      {/* Avatar Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-50 w-96 h-[600px] glass-panel border border-white/10 rounded-lg flex flex-col overflow-hidden shadow-2xl"
            data-testid="panel-avatar-chat"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#d4a5b1]/20 to-transparent p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.6, repeat: Infinity }}
                  className="text-2xl"
                >
                  {getMouthShape()}
                </motion.div>
                <div>
                  <h3 className="font-display text-sm text-white">Nurten Assistant</h3>
                  <p className="text-xs text-white/40">AI Sales Representative</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  data-testid="button-avatar-mute"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  data-testid="button-avatar-close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Avatar Visual Representation */}
            <div className="bg-gradient-to-b from-black/40 to-transparent p-4 flex justify-center">
              <motion.div
                animate={isSpeaking ? { y: [-5, 5, -5] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-6xl"
              >
                👰
              </motion.div>
            </div>

            {/* Messages Container */}
            <div
              className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4"
              data-testid="container-avatar-messages"
            >
              {messages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <p className="text-sm text-white/50 mb-2">Merhaba! Ben Nurten Satış Temsilcisi</p>
                    <p className="text-xs text-white/30">Size nasıl yardımcı olabilirim?</p>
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
                      className={`max-w-[70%] p-3 rounded-lg text-xs ${
                        msg.sender === 'user'
                          ? 'bg-[#d4a5b1] text-black'
                          : 'bg-white/10 text-white/90'
                      }`}
                      data-testid={`message-${msg.sender}-${msg.id}`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Sorunuzu yazın..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#d4a5b1] focus:bg-white/10"
                data-testid="input-avatar-message"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="p-2 bg-[#d4a5b1] text-black rounded-lg hover:bg-white transition-colors cursor-pointer"
                data-testid="button-avatar-send"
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
