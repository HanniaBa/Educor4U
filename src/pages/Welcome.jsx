import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Sparkles, BookOpen, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AxolotlMascot from '@/components/AxolotlMascot';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Bienvenido a EduCor4U 🎓</title>
        <meta name="description" content="¡Bienvenido a EduCor4U! La plataforma educativa más divertida para aprender jugando." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Elementos decorativos flotantes */}
        <motion.div
          className="absolute top-20 left-10 text-6xl"
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ⭐
        </motion.div>
        
        <motion.div
          className="absolute top-40 right-20 text-5xl"
          animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        >
          🌈
        </motion.div>
        
        <motion.div
          className="absolute bottom-32 left-20 text-5xl"
          animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
        >
          🎨
        </motion.div>
        
        <motion.div
          className="absolute bottom-40 right-10 text-6xl"
          animate={{ y: [0, -25, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
        >
          📚
        </motion.div>

        {/* Contenido principal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 z-10"
        >
          {/* Mascota Ajolote */}
          <AxolotlMascot mood="happy" className="w-48 h-48 md:w-64 md:h-64 mx-auto" />

          {/* Logo y título */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-shadow">
              EduCor4U
            </h1>
            
            <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl text-purple-700 font-semibold">
              <Sparkles className="w-8 h-8" />
              <span>¡Aprende Jugando!</span>
              <Sparkles className="w-8 h-8" />
            </div>
          </motion.div>

          {/* Descripción */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto font-medium"
          >
            Descubre un mundo mágico de aprendizaje con tu amigo el ajolote rosa 💕
          </motion.p>

          {/* Características */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-6 mt-8"
          >
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <BookOpen className="w-6 h-6 text-pink-500" />
              <span className="font-semibold text-gray-700">6 Materias</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <Star className="w-6 h-6 text-yellow-500" />
              <span className="font-semibold text-gray-700">30 Niveles</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="font-semibold text-gray-700">100% Interactivo</span>
            </div>
          </motion.div>

          {/* Botón principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="pt-8"
          >
            <Button
              onClick={() => navigate('/auth')}
              size="lg"
              className="text-2xl px-12 py-8 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white font-bold shadow-2xl hover-lift transform transition-all duration-300"
              aria-label="Comenzar a aprender en EduCor4U"
            >
              ¡Empieza Ahora! 🚀
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default Welcome;