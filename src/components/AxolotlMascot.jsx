import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AxolotlMascot = ({ mood = 'default', className = '', color = 'pink', accessory = 'none' }) => {
  // Paleta de colores según la selección
  const colorPalette = {
    pink: {
      body: ['#FFD4D4', '#FFCCD5'],
      belly: ['#FFE5E5', '#FFDDE5'],
      gills: '#E89AA8',
      gillTips: '#FFB8C6',
      feet: '#FFB8C6',
      blush: '#FFB8C6'
    },
    blue: {
      body: ['#BFDBFE', '#93C5FD'],
      belly: ['#DBEAFE', '#BFDBFE'],
      gills: '#60A5FA',
      gillTips: '#93C5FD',
      feet: '#93C5FD',
      blush: '#93C5FD'
    },
    green: {
      body: ['#A7F3D0', '#6EE7B7'],
      belly: ['#D1FAE5', '#A7F3D0'],
      gills: '#34D399',
      gillTips: '#6EE7B7',
      feet: '#6EE7B7',
      blush: '#6EE7B7'
    },
    yellow: {
      body: ['#FDE68A', '#FCD34D'],
      belly: ['#FEF3C7', '#FDE68A'],
      gills: '#F59E0B',
      gillTips: '#FBBF24',
      feet: '#FBBF24',
      blush: '#FBBF24'
    },
    purple: {
      body: ['#DDD6FE', '#C4B5FD'],
      belly: ['#EDE9FE', '#DDD6FE'],
      gills: '#A78BFA',
      gillTips: '#C4B5FD',
      feet: '#C4B5FD',
      blush: '#C4B5FD'
    },
    orange: {
      body: ['#FED7AA', '#FDBA74'],
      belly: ['#FFEDD5', '#FED7AA'],
      gills: '#FB923C',
      gillTips: '#FDBA74',
      feet: '#FDBA74',
      blush: '#FDBA74'
    }
  };

  const currentColors = colorPalette[color] || colorPalette.pink;

  // Configuración de animaciones según el estado de ánimo
  const animations = {
    default: {
      y: [0, -5, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    },
    happy: {
      rotateY: [0, 360],
      y: [0, -30, 0],
      scale: [1, 1.1, 1],
      transition: { 
        rotateY: { duration: 0.8, ease: "easeInOut" },
        y: { duration: 0.8, ease: "easeOut" },
        scale: { duration: 0.8, ease: "easeOut" }
      }
    },
    thinking: {
      x: [-3, 3, -3],
      rotate: [-2, 2, -2],
      transition: { duration: 1.5, repeat: Infinity }
    },
    celebrating: {
      y: [0, -20, -10, -20, -5, -15, 0],
      rotateY: [0, 180, 360],
      scale: [1, 1.05, 1, 1.03, 1],
      transition: { duration: 1.2, repeat: Infinity }
    },
    sad: {
      y: [0, 3, 0],
      rotate: [0, -1, 0],
      transition: { duration: 2.5, repeat: Infinity }
    }
  };

  // Expresiones faciales
  const expressions = {
    default: {
      leftEye: { cx: 45, cy: 38, r: 4 },
      rightEye: { cx: 75, cy: 38, r: 4 },
      leftPupil: { cx: 46, cy: 37, r: 1.5 },
      rightPupil: { cx: 76, cy: 37, r: 1.5 },
      mouth: "M 50 48 Q 60 52 70 48"
    },
    happy: {
      leftEye: { cx: 45, cy: 38, r: 4 },
      rightEye: { cx: 75, cy: 38, r: 4 },
      leftPupil: { cx: 46, cy: 36, r: 2 },
      rightPupil: { cx: 76, cy: 36, r: 2 },
      mouth: "M 48 48 Q 60 56 72 48",
      tongue: true
    },
    thinking: {
      leftEye: { cx: 45, cy: 38, r: 4 },
      rightEye: { cx: 75, cy: 38, r: 3 },
      leftPupil: { cx: 44, cy: 37, r: 1.5 },
      rightPupil: { cx: 74, cy: 37, r: 1.2 },
      mouth: "M 52 50 L 68 50"
    },
    celebrating: {
      leftEye: { cx: 45, cy: 38, r: 5 },
      rightEye: { cx: 75, cy: 38, r: 5 },
      leftPupil: { cx: 46, cy: 36, r: 2.5 },
      rightPupil: { cx: 76, cy: 36, r: 2.5 },
      mouth: "M 46 48 Q 60 58 74 48",
      openMouth: true
    },
    sad: {
      leftEye: { cx: 45, cy: 38, r: 3.5 },
      rightEye: { cx: 75, cy: 38, r: 3.5 },
      leftPupil: { cx: 45, cy: 39, r: 1.3 },
      rightPupil: { cx: 75, cy: 39, r: 1.3 },
      mouth: "M 50 52 Q 60 48 70 52",
      tear: true
    }
  };

  const currentExpression = expressions[mood] || expressions.default;
  const currentAnimation = animations[mood] || animations.default;

  // Definición de accesorios
  const accessoriesRender = {
    none: null,
    crown: (
      <g>
        {/* Corona dorada */}
        <path d="M 35 20 L 40 15 L 45 20 L 50 15 L 55 20 L 60 15 L 65 20 L 75 20 L 75 25 L 35 25 Z" 
              fill="#FFD700" stroke="#FFA500" strokeWidth="0.5" />
        <circle cx="40" cy="15" r="2" fill="#FF6B6B" />
        <circle cx="50" cy="15" r="2" fill="#4ECDC4" />
        <circle cx="60" cy="15" r="2" fill="#95E1D3" />
        {/* Detalles de la corona */}
        <path d="M 40 20 L 40 24" stroke="#FFA500" strokeWidth="1" />
        <path d="M 50 20 L 50 24" stroke="#FFA500" strokeWidth="1" />
        <path d="M 60 20 L 60 24" stroke="#FFA500" strokeWidth="1" />
      </g>
    ),
    bow: (
      <g>
        {/* Moño rosa */}
        <ellipse cx="40" cy="20" rx="8" ry="6" fill="#FF69B4" opacity="0.9" />
        <ellipse cx="60" cy="20" rx="8" ry="6" fill="#FF69B4" opacity="0.9" />
        <circle cx="50" cy="20" r="4" fill="#FF1493" />
        {/* Detalles del moño */}
        <ellipse cx="40" cy="19" rx="5" ry="3" fill="#FFB6D9" opacity="0.6" />
        <ellipse cx="60" cy="19" rx="5" ry="3" fill="#FFB6D9" opacity="0.6" />
        <circle cx="50" cy="19" r="2" fill="#FFB6D9" opacity="0.6" />
      </g>
    ),
    hat: (
      <g>
        {/* Sombrero mágico */}
        <path d="M 30 25 L 50 5 L 70 25 Z" fill="#4B0082" stroke="#2D0050" strokeWidth="0.5" />
        <ellipse cx="50" cy="25" rx="22" ry="5" fill="#4B0082" stroke="#2D0050" strokeWidth="0.5" />
        {/* Estrella en el sombrero */}
        <motion.g
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          style={{ originX: '50px', originY: '15px' }}
        >
          <text x="46" y="18" fontSize="8" fill="#FFD700">⭐</text>
        </motion.g>
      </g>
    ),
    glasses: (
      <g>
        {/* Lentes de sol */}
        <ellipse cx="45" cy="38" rx="8" ry="6" fill="#000" opacity="0.7" />
        <ellipse cx="75" cy="38" rx="8" ry="6" fill="#000" opacity="0.7" />
        <path d="M 53 38 L 67 38" stroke="#000" strokeWidth="2" opacity="0.7" />
        {/* Brillos en los lentes */}
        <ellipse cx="42" cy="36" rx="2" ry="1.5" fill="white" opacity="0.5" />
        <ellipse cx="72" cy="36" rx="2" ry="1.5" fill="white" opacity="0.5" />
      </g>
    ),
    flower: (
      <g>
        {/* Flor detrás de la oreja */}
        <circle cx="20" cy="28" r="5" fill="#FF69B4" opacity="0.9" />
        <circle cx="17" cy="25" r="3" fill="#FFB6D9" />
        <circle cx="23" cy="25" r="3" fill="#FFB6D9" />
        <circle cx="17" cy="31" r="3" fill="#FFB6D9" />
        <circle cx="23" cy="31" r="3" fill="#FFB6D9" />
        <circle cx="20" cy="28" r="2" fill="#FFD700" />
      </g>
    ),
    headphones: (
      <g>
        {/* Audífonos */}
        <path d="M 35 30 Q 35 15 55 15 Q 75 15 75 30" 
              stroke="#6B7280" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="35" cy="35" rx="6" ry="8" fill="#374151" />
        <ellipse cx="75" cy="35" rx="6" ry="8" fill="#374151" />
        {/* Detalles de los audífonos */}
        <ellipse cx="35" cy="35" rx="4" ry="6" fill="#4B5563" />
        <ellipse cx="75" cy="35" rx="4" ry="6" fill="#4B5563" />
        <circle cx="35" cy="34" r="1.5" fill="#60A5FA" />
        <circle cx="75" cy="34" r="1.5" fill="#60A5FA" />
      </g>
    ),
    party_hat: (
      <g>
        {/* Gorro de fiesta */}
        <path d="M 35 25 L 55 5 L 75 25 Z" fill="#FF6B9D" stroke="#D946A6" strokeWidth="0.5" />
        <ellipse cx="55" cy="25" rx="22" ry="4" fill="#FF6B9D" stroke="#D946A6" strokeWidth="0.5" />
        {/* Pompón */}
        <circle cx="55" cy="5" r="3" fill="#FCD34D" />
        {/* Puntos decorativos */}
        <circle cx="45" cy="15" r="1.5" fill="#FFD700" />
        <circle cx="55" cy="12" r="1.5" fill="#4ECDC4" />
        <circle cx="65" cy="15" r="1.5" fill="#95E1D3" />
      </g>
    ),
    scarf: (
      <g>
        {/* Bufanda */}
        <ellipse cx="55" cy="52" rx="28" ry="6" fill="#F87171" opacity="0.9" />
        <rect x="25" y="52" width="8" height="20" fill="#F87171" opacity="0.9" rx="2" />
        <rect x="30" y="52" width="6" height="18" fill="#EF4444" opacity="0.8" rx="2" />
        {/* Rayas de la bufanda */}
        <line x1="35" y1="52" x2="75" y2="52" stroke="#FCA5A5" strokeWidth="1.5" />
        <line x1="35" y1="56" x2="75" y2="56" stroke="#FCA5A5" strokeWidth="1.5" />
      </g>
    )
  };

  // Generar confeti aleatorio
  const generateConfetti = () => {
    const colors = ['#FFB6C1', '#87CEEB', '#98FB98', '#FFD700', '#FF69B4', '#BA55D3'];
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * 160 - 80,
      y: -20 - Math.random() * 20,
      rotation: Math.random() * 360,
      delay: Math.random() * 0.5
    }));
  };

  // Generar gotas de lluvia
  const generateRain = () => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 160,
      delay: Math.random() * 2
    }));
  };

  const confetti = generateConfetti();
  const raindrops = generateRain();

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <motion.svg
        viewBox="0 0 160 90"
        className={className}
        animate={currentAnimation}
        style={{ 
          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08))',
          transformStyle: 'preserve-3d'
        }}
      >
        <defs>
          <linearGradient id={`bodyGradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: currentColors.body[0], stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: currentColors.body[1], stopOpacity: 1 }} />
          </linearGradient>
          <linearGradient id={`bellyGradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: currentColors.belly[0], stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: currentColors.belly[1], stopOpacity: 0.6 }} />
          </linearGradient>
        </defs>

        <motion.g>
          {/* Cola con movimiento ondulante */}
          <motion.path
            d="M 105 55 Q 125 50 140 55 Q 145 58 140 62 Q 125 60 105 58 Z"
            fill={`url(#bodyGradient-${color})`}
            stroke={currentColors.gillTips}
            strokeWidth="0.5"
            animate={{
              d: [
                "M 105 55 Q 125 50 140 55 Q 145 58 140 62 Q 125 60 105 58 Z",
                "M 105 55 Q 125 48 140 53 Q 147 56 140 64 Q 125 62 105 58 Z",
                "M 105 55 Q 125 52 140 57 Q 143 60 140 60 Q 125 58 105 58 Z",
                "M 105 55 Q 125 50 140 55 Q 145 58 140 62 Q 125 60 105 58 Z"
              ]
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Aleta de cola */}
          <motion.path
            d="M 130 52 Q 140 45 145 50 Q 148 55 145 58 Q 140 56 135 58"
            fill={currentColors.gillTips}
            opacity="0.6"
            animate={{
              d: [
                "M 130 52 Q 140 45 145 50 Q 148 55 145 58 Q 140 56 135 58",
                "M 130 50 Q 140 42 146 48 Q 150 53 146 60 Q 140 58 135 58",
                "M 130 52 Q 140 45 145 50 Q 148 55 145 58 Q 140 56 135 58"
              ]
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Cuerpo principal */}
          <ellipse cx="70" cy="52" rx="50" ry="28" fill={`url(#bodyGradient-${color})`} />
          
          {/* Barriga más clara */}
          <ellipse cx="70" cy="57" rx="42" ry="22" fill={`url(#bellyGradient-${color})`} />
          
          {/* Línea de separación sutil del cuerpo */}
          <path 
            d="M 35 45 Q 70 43 105 45" 
            stroke={currentColors.gillTips} 
            strokeWidth="0.5" 
            fill="none" 
            opacity="0.4"
          />

          {/* Cabeza */}
          <ellipse cx="55" cy="40" rx="30" ry="25" fill={`url(#bodyGradient-${color})`} />
          <ellipse cx="55" cy="43" rx="26" ry="20" fill={`url(#bellyGradient-${color})`} />

          {/* Branquias externas - característica principal del ajolote */}
          {/* Branquia izquierda superior */}
          <motion.g
            animate={{
              rotate: [0, -5, 0, -4, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: '30px', originY: '25px' }}
          >
            <path d="M 30 25 L 18 15" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 20 17 L 14 12 M 22 16 L 18 11 M 24 17 L 20 13" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="14" cy="12" r="1.5" fill={currentColors.gillTips} />
            <circle cx="18" cy="11" r="1.5" fill={currentColors.gillTips} />
            <circle cx="20" cy="13" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Branquia izquierda media */}
          <motion.g
            animate={{
              rotate: [0, -6, 0, -5, 0],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            style={{ originX: '28px', originY: '28px' }}
          >
            <path d="M 28 28 L 16 22" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 19 24 L 13 20 M 21 23 L 16 19 M 23 24 L 19 21" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="13" cy="20" r="1.5" fill={currentColors.gillTips} />
            <circle cx="16" cy="19" r="1.5" fill={currentColors.gillTips} />
            <circle cx="19" cy="21" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Branquia izquierda inferior */}
          <motion.g
            animate={{
              rotate: [0, -4, 0, -3, 0],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            style={{ originX: '30px', originY: '33px' }}
          >
            <path d="M 30 33 L 18 30" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 21 31 L 15 29 M 23 31 L 18 29 M 25 32 L 21 30" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="15" cy="29" r="1.5" fill={currentColors.gillTips} />
            <circle cx="18" cy="29" r="1.5" fill={currentColors.gillTips} />
            <circle cx="21" cy="30" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Branquia derecha superior */}
          <motion.g
            animate={{
              rotate: [0, 5, 0, 4, 0],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: '80px', originY: '25px' }}
          >
            <path d="M 80 25 L 92 15" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 90 17 L 96 12 M 88 16 L 92 11 M 86 17 L 90 13" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="96" cy="12" r="1.5" fill={currentColors.gillTips} />
            <circle cx="92" cy="11" r="1.5" fill={currentColors.gillTips} />
            <circle cx="90" cy="13" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Branquia derecha media */}
          <motion.g
            animate={{
              rotate: [0, 6, 0, 5, 0],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            style={{ originX: '82px', originY: '28px' }}
          >
            <path d="M 82 28 L 94 22" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 91 24 L 97 20 M 89 23 L 94 19 M 87 24 L 91 21" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="97" cy="20" r="1.5" fill={currentColors.gillTips} />
            <circle cx="94" cy="19" r="1.5" fill={currentColors.gillTips} />
            <circle cx="91" cy="21" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Branquia derecha inferior */}
          <motion.g
            animate={{
              rotate: [0, 4, 0, 3, 0],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            style={{ originX: '80px', originY: '33px' }}
          >
            <path d="M 80 33 L 92 30" stroke={currentColors.gills} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 89 31 L 95 29 M 87 31 L 92 29 M 85 32 L 89 30" 
                  stroke={currentColors.gills} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="95" cy="29" r="1.5" fill={currentColors.gillTips} />
            <circle cx="92" cy="29" r="1.5" fill={currentColors.gillTips} />
            <circle cx="89" cy="30" r="1.5" fill={currentColors.gillTips} />
          </motion.g>

          {/* Patas delanteras con animación de caminar */}
          <motion.g
            animate={{
              x: mood === 'happy' || mood === 'celebrating' ? [0, -1, 0, 1, 0] : [0],
              rotate: mood === 'happy' || mood === 'celebrating' ? [0, -8, 0, 8, 0] : [0, -3, 0],
            }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: '42px', originY: '70px' }}
          >
            <ellipse cx="42" cy="70" rx="4" ry="10" fill={currentColors.feet} />
            <path d="M 38 79 L 37 81 M 42 79 L 42 81 M 46 79 L 47 81" 
                  stroke={currentColors.gills} strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          <motion.g
            animate={{
              x: mood === 'happy' || mood === 'celebrating' ? [0, 1, 0, -1, 0] : [0],
              rotate: mood === 'happy' || mood === 'celebrating' ? [0, 8, 0, -8, 0] : [0, 3, 0],
            }}
            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            style={{ originX: '58px', originY: '70px' }}
          >
            <ellipse cx="58" cy="70" rx="4" ry="10" fill={currentColors.feet} />
            <path d="M 54 79 L 53 81 M 58 79 L 58 81 M 62 79 L 63 81" 
                  stroke={currentColors.gills} strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Patas traseras */}
          <motion.g
            animate={{
              rotate: mood === 'happy' || mood === 'celebrating' ? [0, -5, 0] : [0],
            }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }}
            style={{ originX: '80px', originY: '70px' }}
          >
            <ellipse cx="80" cy="70" rx="3.5" ry="9" fill={currentColors.feet} />
            <path d="M 77 78 L 76 80 M 80 78 L 80 80 M 83 78 L 84 80" 
                  stroke={currentColors.gills} strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          <motion.g
            animate={{
              rotate: mood === 'happy' || mood === 'celebrating' ? [0, 5, 0] : [0],
            }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
            style={{ originX: '92px', originY: '70px' }}
          >
            <ellipse cx="92" cy="70" rx="3.5" ry="9" fill={currentColors.feet} />
            <path d="M 89 78 L 88 80 M 92 78 L 92 80 M 95 78 L 96 80" 
                  stroke={currentColors.gills} strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Ojos */}
          <ellipse 
            cx={currentExpression.leftEye.cx} 
            cy={currentExpression.leftEye.cy} 
            rx={currentExpression.leftEye.r} 
            ry={currentExpression.leftEye.r} 
            fill="#3D2817" 
          />
          <ellipse 
            cx={currentExpression.rightEye.cx} 
            cy={currentExpression.rightEye.cy} 
            rx={currentExpression.rightEye.r} 
            ry={currentExpression.rightEye.r} 
            fill="#3D2817" 
          />
          
          {/* Pupilas/brillos */}
          <circle 
            cx={currentExpression.leftPupil.cx} 
            cy={currentExpression.leftPupil.cy} 
            r={currentExpression.leftPupil.r} 
            fill="white" 
            opacity="0.9" 
          />
          <circle 
            cx={currentExpression.rightPupil.cx} 
            cy={currentExpression.rightPupil.cy} 
            r={currentExpression.rightPupil.r} 
            fill="white" 
            opacity="0.9" 
          />

          {/* Boca */}
          <path 
            d={currentExpression.mouth} 
            stroke="#3D2817" 
            strokeWidth="1.5" 
            fill={currentExpression.openMouth ? "#FF9AAA" : "none"} 
            strokeLinecap="round"
          />

          {/* Lengüita cuando está feliz */}
          {currentExpression.tongue && (
            <ellipse cx="60" cy="54" rx="4" ry="2" fill="#FF9AAA" opacity="0.6" />
          )}

          {/* Lágrima cuando está triste */}
          {currentExpression.tear && (
            <motion.ellipse
              cx="47"
              cy="44"
              rx="1.5"
              ry="2.5"
              fill="#6BB6FF"
              opacity="0.7"
              animate={{
                cy: [44, 50],
                opacity: [0.7, 0]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          {/* Rubor en las mejillas */}
          <ellipse 
            cx="35" 
            cy="45" 
            rx={mood === 'happy' || mood === 'celebrating' ? 7 : 6} 
            ry={mood === 'happy' || mood === 'celebrating' ? 5 : 4} 
            fill={currentColors.blush} 
            opacity={mood === 'happy' || mood === 'celebrating' ? 0.7 : 0.5} 
          />
          <ellipse 
            cx="75" 
            cy="45" 
            rx={mood === 'happy' || mood === 'celebrating' ? 7 : 6} 
            ry={mood === 'happy' || mood === 'celebrating' ? 5 : 4} 
            fill={currentColors.blush} 
            opacity={mood === 'happy' || mood === 'celebrating' ? 0.7 : 0.5} 
          />

          {/* Detalles del cuerpo */}
          <ellipse cx="65" cy="50" rx="2" ry="1" fill={currentColors.gillTips} opacity="0.3" />
          <ellipse cx="72" cy="52" rx="1.5" ry="0.8" fill={currentColors.gillTips} opacity="0.3" />
          
          {/* Accesorios */}
          {accessoriesRender[accessory]}
        </motion.g>

        {/* Burbujas de felicidad */}
        {(mood === 'happy' || mood === 'celebrating') && (
          <>
            <motion.circle
              cx="30"
              cy="20"
              r="2"
              fill="#6BB6FF"
              opacity="0.5"
              animate={{
                y: [-5, -25],
                opacity: [0.5, 0],
                scale: [1, 1.3]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="85"
              cy="18"
              r="2.5"
              fill="#6BB6FF"
              opacity="0.5"
              animate={{
                y: [-5, -30],
                opacity: [0.5, 0],
                scale: [1, 1.4]
              }}
              transition={{ duration: 2.3, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle
              cx="60"
              cy="15"
              r="1.8"
              fill="#6BB6FF"
              opacity="0.5"
              animate={{
                y: [-3, -20],
                opacity: [0.5, 0],
                scale: [1, 1.2]
              }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 1 }}
            />
          </>
        )}

        {/* Corazones cuando celebra */}
        {mood === 'celebrating' && (
          <>
            <motion.text
              x="20"
              y="30"
              fontSize="12"
              animate={{
                y: [-10, -35],
                opacity: [0.8, 0],
                rotate: [-10, 10]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ❤️
            </motion.text>
            <motion.text
              x="90"
              y="25"
              fontSize="10"
              animate={{
                y: [-5, -30],
                opacity: [0.8, 0],
                rotate: [10, -10]
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.6 }}
            >
              💕
            </motion.text>
          </>
        )}
      </motion.svg>

      {/* Confeti cuando está feliz */}
      <AnimatePresence>
        {(mood === 'happy' || mood === 'celebrating') && (
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
            {confetti.map((piece) => (
              <motion.div
                key={piece.id}
                initial={{ 
                  x: 80, 
                  y: piece.y,
                  rotate: 0,
                  opacity: 1
                }}
                animate={{
                  x: 80 + piece.x,
                  y: 150,
                  rotate: piece.rotation,
                  opacity: 0
                }}
                transition={{
                  duration: 2 + Math.random(),
                  delay: piece.delay,
                  ease: "easeOut"
                }}
                style={{
                  position: 'absolute',
                  width: '8px',
                  height: '8px',
                  backgroundColor: piece.color,
                  borderRadius: Math.random() > 0.5 ? '50%' : '2px'
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Lluvia y nube cuando está triste */}
      <AnimatePresence>
        {mood === 'sad' && (
          <div style={{ position: 'absolute', top: -30, left: 0, width: '100%', height: '120%', pointerEvents: 'none' }}>
            {/* Nube oscura */}
            <motion.svg
              viewBox="0 0 160 50"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <ellipse cx="60" cy="22" rx="22" ry="14" fill="#000" opacity="0.1" />
              <ellipse cx="80" cy="22" rx="27" ry="17" fill="#000" opacity="0.1" />
              <ellipse cx="100" cy="22" rx="22" ry="14" fill="#000" opacity="0.1" />
              
              <ellipse cx="60" cy="20" rx="22" ry="14" fill="#8B9DC3" opacity="0.9" />
              <ellipse cx="80" cy="20" rx="27" ry="17" fill="#6B7D9F" opacity="0.9" />
              <ellipse cx="100" cy="20" rx="22" ry="14" fill="#8B9DC3" opacity="0.9" />
              
              <ellipse cx="75" cy="18" rx="15" ry="10" fill="#A0B0D0" opacity="0.6" />
              <ellipse cx="85" cy="18" rx="12" ry="8" fill="#B5C5E5" opacity="0.5" />
            </motion.svg>

            {/* Gotas de lluvia */}
            {raindrops.map((drop) => (
              <motion.div
                key={drop.id}
                initial={{ 
                  x: drop.x, 
                  y: 25,
                  opacity: 0.7
                }}
                animate={{
                  y: 120,
                  opacity: 0
                }}
                transition={{
                  duration: 1.2,
                  delay: drop.delay,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  position: 'absolute',
                  width: '3px',
                  height: '14px',
                  background: 'linear-gradient(to bottom, #6BB6FF, transparent)',
                  borderRadius: '2px',
                  boxShadow: '0 0 2px rgba(107, 182, 255, 0.5)'
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AxolotlMascot;