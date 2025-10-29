import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const FloatingBubbleFeedback = ({ type, message, onComplete }) => {
  const isCorrect = type === 'correct';

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete && onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      {/* Burbuja flotante */}
      <motion.div
        initial={{ scale: 0, y: 100, opacity: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          y: [100, -20, -60],
          opacity: [0, 1, 1],
        }}
        transition={{
          duration: 1,
          times: [0, 0.6, 1],
          ease: "easeOut"
        }}
        className="relative"
      >
        {/* Burbuja principal */}
        <motion.div
          animate={{
            y: [-60, -100],
          }}
          transition={{
            duration: 0.8,
            delay: 1
          }}
          className={`relative px-10 py-6 rounded-full shadow-2xl backdrop-blur-sm ${
            isCorrect
              ? 'bg-gradient-to-br from-green-400/95 to-emerald-500/95'
              : 'bg-gradient-to-br from-orange-400/95 to-amber-500/95'
          }`}
          style={{
            boxShadow: isCorrect 
              ? '0 0 40px rgba(52, 211, 153, 0.6), inset 0 2px 10px rgba(255,255,255,0.3)' 
              : '0 0 40px rgba(251, 146, 60, 0.6), inset 0 2px 10px rgba(255,255,255,0.3)'
          }}
        >
          <div className="flex items-center gap-4">
            <motion.span
              animate={{
                rotate: [0, 15, -15, 10, 0],
                scale: [1, 1.3, 1.1, 1.2, 1],
              }}
              transition={{ duration: 0.8 }}
              className="text-5xl"
            >
              {isCorrect ? '✨' : '💪'}
            </motion.span>
            <p className="text-3xl font-bold text-white drop-shadow-lg">
              {message}
            </p>
          </div>

          {/* Brillo superior de la burbuja */}
          <div className="absolute top-3 left-8 w-20 h-10 bg-white opacity-40 rounded-full blur-lg" />

          {/* Estrellitas decorativas cuando es correcto */}
          {isCorrect && (
            <>
              <motion.div
                className="absolute -top-4 -right-4 text-3xl"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.4, 1],
                }}
                transition={{ duration: 1, repeat: 1 }}
              >
                ⭐
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 text-2xl"
                animate={{
                  rotate: [0, -360],
                  scale: [1, 1.5, 1],
                }}
                transition={{ duration: 1.2, repeat: 1, delay: 0.3 }}
              >
                🌟
              </motion.div>
            </>
          )}
        </motion.div>

        {/* Explosión de la burbuja con partículas */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 4],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 0.6,
            delay: 1.8,
            ease: "easeOut"
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className={`w-40 h-40 rounded-full ${
            isCorrect ? 'bg-green-400' : 'bg-orange-400'
          }`} />
        </motion.div>

        {/* Partículas que salen de la explosión */}
        {[...Array(16)].map((_, i) => {
          const angle = (i * 360) / 16;
          const distance = 120;
          const x = Math.cos((angle * Math.PI) / 180) * distance;
          const y = Math.sin((angle * Math.PI) / 180) * distance;
          
          return (
            <motion.div
              key={i}
              className={`absolute w-4 h-4 rounded-full ${
                isCorrect 
                  ? i % 3 === 0 ? 'bg-green-300' : i % 3 === 1 ? 'bg-emerald-400' : 'bg-teal-300'
                  : i % 3 === 0 ? 'bg-orange-300' : i % 3 === 1 ? 'bg-amber-400' : 'bg-yellow-300'
              }`}
              initial={{ x: 0, y: -60, opacity: 0, scale: 0 }}
              animate={{
                x: x,
                y: y - 60,
                opacity: [0, 1, 1, 0],
                scale: [0, 1.2, 1, 0.5],
              }}
              transition={{
                duration: 1,
                delay: 1.8,
                ease: "easeOut"
              }}
              style={{
                left: '50%',
                top: '50%',
              }}
            />
          );
        })}

        {/* Mini estrellas adicionales si es correcto */}
        {isCorrect && [...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8 + 22.5;
          const distance = 80;
          const x = Math.cos((angle * Math.PI) / 180) * distance;
          const y = Math.sin((angle * Math.PI) / 180) * distance;
          
          return (
            <motion.span
              key={`star-${i}`}
              className="absolute text-2xl"
              initial={{ x: 0, y: -60, opacity: 0, scale: 0 }}
              animate={{
                x: x,
                y: y - 60,
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 1.2,
                delay: 1.8 + (i * 0.05),
                ease: "easeOut"
              }}
              style={{
                left: '50%',
                top: '50%',
              }}
            >
              {i % 2 === 0 ? '⭐' : '✨'}
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
};

export default FloatingBubbleFeedback;