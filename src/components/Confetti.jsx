import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const ConfettiPiece = ({ x, y, rotate, color }) => {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 10,
        height: 10,
        backgroundColor: color,
      }}
      initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
      animate={{
        x: x,
        y: y,
        opacity: 0,
        rotate: rotate,
      }}
      transition={{ duration: 2, ease: 'easeOut' }}
    />
  );
};

const Confetti = ({ count = 100 }) => {
  const confetti = useMemo(() => {
    const colors = ['#FFB6C1', '#CBA0FF', '#A0E7E5', '#FFF6A3'];
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * window.innerWidth,
      y: (Math.random() - 0.5) * window.innerHeight * 1.5,
      rotate: Math.random() * 360 * 5,
      color: colors[i % colors.length],
    }));
  }, [count]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}>
      {confetti.map(({ id, x, y, rotate, color }) => (
        <ConfettiPiece key={id} x={x} y={y} rotate={rotate} color={color} />
      ))}
    </div>
  );
};

export default Confetti;