import React from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { subjects } from '@/data/subjects';
import { Trophy, Star, Award, BarChart, CheckCircle } from 'lucide-react';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import AxolotlMascot from '@/components/AxolotlMascot';

const Progress = ({ user, onLogout }) => {
  const totalLevels = subjects.reduce((acc, s) => acc + s.levels.length, 0);
  const completedLevels = Object.values(user.progress || {}).reduce((acc, subjectProgress) => acc + Object.keys(subjectProgress).length, 0);
  const totalPoints = Object.values(user.progress || {}).reduce((acc, subjectProgress) => {
      return acc + Object.values(subjectProgress).reduce((sAcc, level) => sAcc + level.score, 0);
  }, 0);
  const overallProgress = totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 0;

  return (
    <>
      <Helmet>
        <title>Mi Progreso - EduCor4U</title>
      </Helmet>
      
      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={onLogout} />

        <div className="container mx-auto px-4 pt-24">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4">Mi Progreso 📈</h1>
            <p className="text-xl text-gray-700">¡Mira lo lejos que has llegado!</p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna Izquierda: Resumen y Mascota */}
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1 space-y-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg">
                <AxolotlMascot mood="celebrating" className="w-32 h-32 mx-auto" />
                <h2 className="text-2xl font-bold text-purple-800 mt-4">{user.name}</h2>
                <p className="text-gray-600">Aprendiz entusiasta</p>
                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-3xl font-bold text-yellow-500">{user.coins || 0}</p>
                        <p className="text-sm text-gray-500">Monedas 🪙</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-blue-500">{totalPoints}</p>
                        <p className="text-sm text-gray-500">Puntos ⭐</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-green-500">{completedLevels}</p>
                        <p className="text-sm text-gray-500">Niveles 🏆</p>
                    </div>
                </div>
              </div>
               <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-purple-800 mb-4">Progreso General</h3>
                    <ProgressBar value={overallProgress} className="h-4" />
                    <p className="text-center mt-2 font-semibold text-gray-600">{Math.round(overallProgress)}% completado</p>
               </div>
            </motion.div>

            {/* Columna Derecha: Progreso por materia */}
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-purple-800 mb-6">Progreso por Materia</h2>
              <div className="space-y-6">
                {subjects.map(subject => {
                  const subjectProgress = user.progress?.[subject.id] || {};
                  const completedInSubject = Object.keys(subjectProgress).length;
                  const totalInSubject = subject.levels.length;
                  const percentage = totalInSubject > 0 ? (completedInSubject / totalInSubject) * 100 : 0;
                  
                  return (
                    <div key={subject.id}>
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-3xl">{subject.emoji}</span>
                        <h3 className="text-xl font-bold text-gray-800">{subject.name}</h3>
                        <span className="ml-auto font-semibold text-gray-600">{completedInSubject}/{totalInSubject}</span>
                      </div>
                      <ProgressBar value={percentage} indicatorClassName={subject.colorStyles.progressIndicator} className="h-3" />
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Progress;