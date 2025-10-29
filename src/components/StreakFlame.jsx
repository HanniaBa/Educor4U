import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const StreakFlame = ({ streak, size = 'large', className = '' }) => {
  const [isActive, setIsActive] = useState(true);
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  // Detectar interacción del usuario
  useEffect(() => {
    const handleInteraction = () => {
      setIsActive(true);
      setLastInteraction(Date.now());
    };

    const events = ['mousemove', 'keydown', 'click', 'touchstart', 'scroll'];
    events.forEach(event => window.addEventListener(event, handleInteraction));

    const interval = setInterval(() => {
      const timeSinceLastInteraction = Date.now() - lastInteraction;
      if (timeSinceLastInteraction > 5000) setIsActive(false);
    }, 1000);

    return () => {
      events.forEach(event => window.removeEventListener(event, handleInteraction));
      clearInterval(interval);
    };
  }, [lastInteraction]);

  // Nivel de evolución visual según la racha
  const getEvolution = () => {
    if (streak >= 100) return 'legendary';
    if (streak >= 50) return 'mega';
    if (streak >= 30) return 'super';
    if (streak >= 10) return 'big';
    if (streak >= 3) return 'medium';
    return 'small';
  };

  const evolution = getEvolution();

  // Dimensiones
  const sizeMap = {
    small: { w: 60, h: 80 },
    medium: { w: 80, h: 100 },
    large: { w: 100, h: 120 }
  };
  const dim = sizeMap[size] || sizeMap.large;

  // Colores
  const colors = isActive
    ? {
        outer: '#FF6B35',
        middle: '#FFB84D',
        inner: '#FFF9C4',
        glow: 'rgba(255, 107, 53, 0.6)'
      }
    : {
        outer: '#9E9E9E',
        middle: '#CFD8DC',
        inner: '#FAFAFA',
        glow: 'rgba(0, 0, 0, 0.1)'
      };

  return (
    <motion.div
      className={`relative flex flex-col items-center ${className}`}
      animate={{
        y: [0, -10, 0], // efecto flotante general
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      <motion.svg
        width={dim.w}
        height={dim.h}
        viewBox={`0 0 ${dim.w} ${dim.h}`}
        animate={
          isActive
            ? { y: [0, -6, 0], scale: [1, 1.05, 1] }
            : { y: [0, 2, 0], scale: [1, 0.95, 1] }
        }
        transition={{
          duration: isActive ? 1.8 : 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          filter: `drop-shadow(0 0 ${isActive ? 20 : 5}px ${colors.glow})`
        }}
      >
        {/* 🔥 Llama exterior */}
        <motion.path
          d="M 30 100 Q 15 70 20 50 Q 25 30 30 15 Q 32 8 35 5 Q 38 8 40 15 Q 45 30 50 50 Q 55 70 40 100 Z"
          fill={colors.outer}
          opacity={isActive ? 0.9 : 0.5}
          animate={
            isActive
              ? {
                  d: [
                    "M 30 100 Q 15 70 20 50 Q 25 30 30 15 Q 32 8 35 5 Q 38 8 40 15 Q 45 30 50 50 Q 55 70 40 100 Z",
                    "M 30 100 Q 18 68 22 48 Q 27 28 32 13 Q 34 6 35 3 Q 36 6 38 13 Q 43 28 48 48 Q 52 68 40 100 Z",
                    "M 30 100 Q 15 70 20 50 Q 25 30 30 15 Q 32 8 35 5 Q 38 8 40 15 Q 45 30 50 50 Q 55 70 40 100 Z"
                  ]
                }
              : {}
          }
          transition={{ duration: 1, repeat: Infinity }}
        />

        {/* 🔥 Llama media */}
        <motion.path
          d="M 28 90 Q 20 65 24 48 Q 28 32 32 20 Q 34 15 35 12 Q 36 15 38 20 Q 42 32 46 48 Q 50 65 42 90 Z"
          fill={colors.middle}
          opacity={isActive ? 0.85 : 0.4}
          animate={
            isActive
              ? {
                  d: [
                    "M 28 90 Q 20 65 24 48 Q 28 32 32 20 Q 34 15 35 12 Q 36 15 38 20 Q 42 32 46 48 Q 50 65 42 90 Z",
                    "M 28 90 Q 22 63 26 46 Q 30 30 34 18 Q 35 13 35 10 Q 35 13 36 18 Q 40 30 44 46 Q 48 63 42 90 Z",
                    "M 28 90 Q 20 65 24 48 Q 28 32 32 20 Q 34 15 35 12 Q 36 15 38 20 Q 42 32 46 48 Q 50 65 42 90 Z"
                  ]
                }
              : {}
          }
          transition={{ duration: 1.2, repeat: Infinity }}
        />

        {/* 🔥 Llama interior */}
        <motion.path
          d="M 30 80 Q 25 60 28 45 Q 31 32 34 25 Q 35 22 35 20 Q 35 22 36 25 Q 39 32 42 45 Q 45 60 40 80 Z"
          fill={colors.inner}
          opacity={isActive ? 1 : 0.3}
          transition={{ duration: 0.8, repeat: Infinity }}
        />

        {/* 👀 OJOS ANIMADOS */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.circle
            cx="31"
            cy="55"
            r="2.5"
            fill="#222"
            animate={{
              scaleY: [1, 0.1, 1],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              repeatDelay: 3 + Math.random() * 2
            }}
          />
          <motion.circle
            cx="39"
            cy="55"
            r="2.5"
            fill="#222"
            animate={{
              scaleY: [1, 0.1, 1],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              repeatDelay: 2 + Math.random() * 3
            }}
          />
        </motion.g>

        {/* 😄 BOCA SONRIENTE */}
        <motion.path
          d="M 30 62 Q 35 67 40 62"
          stroke="#222"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{
            d: [
              "M 30 62 Q 35 67 40 62",
              "M 30 62 Q 35 69 40 62",
              "M 30 62 Q 35 67 40 62"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>

      {/* Texto de la racha */}
      <motion.div
        className="text-center mt-2"
        animate={
          isActive ? { scale: [1, 1.1, 1] } : { scale: [1, 0.95, 1] }
        }
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className={`text-2xl font-bold ${isActive ? 'text-orange-600' : 'text-gray-500'}`}>
          {streak} 🔥
        </p>
        <p className="text-sm text-gray-600">
          {streak === 0 ? '¡Empieza tu racha!' :
           streak === 1 ? 'día' :
           streak < 100 ? 'días' :
           '¡LEYENDA!'}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default StreakFlame;
