import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import SubjectCard from '@/components/SubjectCard';
import { subjects } from '@/data/subjects';
import AxolotlMascot from '@/components/AxolotlMascot';

// Componente para la racha animada con llama adorable compacta
const AnimatedStreak = ({ value }) => {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="relative w-20 h-20 mx-auto">
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          className="w-full h-full"
          fill="none"
        >
          <defs>
            <linearGradient id="fire-gradient" x1="50" y1="0" x2="50" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFC837" />
              <stop offset="50%" stopColor="#FF8C42" />
              <stop offset="100%" stopColor="#643422ff" />
            </linearGradient>
            <linearGradient id="fire-inner" x1="50" y1="20" x2="50" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE66D" />
              <stop offset="100%" stopColor="#FFAD5A" />
            </linearGradient>
          </defs>

          {/* Base redondeada de la llama */}
          <motion.ellipse
            cx="50"
            cy="70"
            rx="35"
            ry="30"
            fill="url(#fire-gradient)"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />

          {/* Llamas superiores (forma de racha) */}
          <motion.path
            d="M50 15 Q45 25 40 35 Q35 30 30 40 Q35 35 35 45 Q30 40 25 50 Q30 45 32 55 L35 70 Q40 75 50 75 Q60 75 65 70 L68 55 Q70 45 75 50 Q70 40 65 45 Q65 35 70 40 Q65 30 60 35 Q55 25 50 15Z"
            fill="url(#fire-gradient)"
            animate={{ 
              d: [
                "M50 15 Q45 25 40 35 Q35 30 30 40 Q35 35 35 45 Q30 40 25 50 Q30 45 32 55 L35 70 Q40 75 50 75 Q60 75 65 70 L68 55 Q70 45 75 50 Q70 40 65 45 Q65 35 70 40 Q65 30 60 35 Q55 25 50 15Z",
                "M50 12 Q46 23 42 33 Q37 28 32 38 Q37 33 37 43 Q32 38 27 48 Q32 43 34 53 L37 68 Q42 73 50 73 Q58 73 63 68 L66 53 Q68 43 73 48 Q68 38 63 43 Q63 33 68 38 Q63 28 58 33 Q54 23 50 12Z",
                "M50 15 Q45 25 40 35 Q35 30 30 40 Q35 35 35 45 Q30 40 25 50 Q30 45 32 55 L35 70 Q40 75 50 75 Q60 75 65 70 L68 55 Q70 45 75 50 Q70 40 65 45 Q65 35 70 40 Q65 30 60 35 Q55 25 50 15Z"
              ]
            }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          />

          {/* Capa interna brillante */}
          <motion.ellipse
            cx="50"
            cy="65"
            rx="25"
            ry="22"
            fill="url(#fire-inner)"
            opacity={0.7}
            animate={{ scale: [1, 1.05, 1], opacity: [0.7, 0.9, 0.7] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          />

          {/* Ojos con parpadeo */}
          {!isBlinking ? (
            <>
              <ellipse cx="40" cy="60" rx="5" ry="6" fill="#2C1810" />
              <ellipse cx="60" cy="60" rx="5" ry="6" fill="#2C1810" />
              <circle cx="42" cy="58" r="2" fill="#FFFFFF" opacity={0.9} />
              <circle cx="62" cy="58" r="2" fill="#FFFFFF" opacity={0.9} />
            </>
          ) : (
            <>
              <line x1="37" y1="60" x2="43" y2="60" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" />
              <line x1="57" y1="60" x2="63" y2="60" stroke="#2C1810" strokeWidth="2" strokeLinecap="round" />
            </>
          )}

          {/* Sonrisa */}
          <motion.path
            d="M42 70 Q50 74 58 70"
            stroke="#2C1810"
            strokeWidth="2"
            fill="transparent"
            strokeLinecap="round"
            animate={{ d: ["M42 70 Q50 74 58 70", "M42 70 Q50 75 58 70", "M42 70 Q50 74 58 70"] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>

      {/* Texto con valor de la racha */}
      <div className="absolute -bottom-2 inset-x-0 text-center text-orange-600 font-extrabold text-xl select-none">
        {value}
      </div>
    </div>
  );
};

const Home = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Inicio - Educor4U</title>
        <meta
          name="description"
          content="Explora todas las materias disponibles en EduCor4U y comienza tu aventura de aprendizaje"
        />
      </Helmet>

      <div className="min-h-screen pb-20 bg-gradient-to-b from-purple-50 to-purple-100">
        <Navbar user={user} onLogout={onLogout} />

        <div className="container mx-auto px-4 pt-24">
          {/* Bienvenida personalizada */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div className="mb-4">
              <AxolotlMascot mood="happy" className="w-32 h-32 mx-auto" />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4">
              ¡Hola, {user.name}! 👋
            </h1>
            <p className="text-xl text-purple-600 font-semibold">
              {user.avatar?.name || 'Tu ajolote'} está listo para aprender 💕
            </p>

            <p className="text-xl md:text-2xl text-gray-700">
              ¿Qué quieres aprender hoy?
            </p>
          </motion.div>

          {/* Estadísticas rápidas centradas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center items-center gap-6 mb-12 flex-wrap"
          >
            {/* Monedas */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg w-36 h-40 flex flex-col justify-center">
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-2xl font-bold text-yellow-600">{user.coins || 0}</div>
              <div className="text-sm text-gray-600">Monedas</div>
            </div>

            {/* Niveles */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg w-36 h-40 flex flex-col justify-center">
              <div className="text-4xl mb-2">⭐</div>
              <div className="text-2xl font-bold text-purple-600">
                {Object.keys(user.progress || {}).length}
              </div>
              <div className="text-sm text-gray-600">Niveles</div>
            </div>

            {/* Racha animada */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg w-36 h-40 flex flex-col justify-center">
              <AnimatedStreak value={user.streak || 0} />
              <div className="text-sm text-gray-600 mt-2">Racha</div>
            </div>
          </motion.div>

          {/* Materias */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-purple-700 mb-8 text-center">
              Elige tu materia 📚
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject, index) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  index={index}
                  onClick={() => navigate(`/subject/${subject.id}`)}
                  userProgress={user.progress?.[subject.id] || {}}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;