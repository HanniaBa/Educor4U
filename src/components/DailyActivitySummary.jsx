import React from 'react';
import { Clock, Target, Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const DailyActivitySummary = ({ user }) => {
  const today = new Date().toDateString();
  const dailyData = JSON.parse(localStorage.getItem(`daily_activity_${user.id}_${today}`) || '{}');

  const {
    timeSpent = 0, // en minutos
    activitiesCompleted = 0,
    coinsEarned = 0,
    questionsAnswered = 0,
    correctAnswers = 0
  } = dailyData;

  const accuracy = questionsAnswered > 0 ? Math.round((correctAnswers / questionsAnswered) * 100) : 0;

  const stats = [
    { icon: Clock, label: 'Tiempo de uso', value: `${timeSpent} min`, color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: Target, label: 'Actividades', value: activitiesCompleted, color: 'text-purple-600', bg: 'bg-purple-100' },
    { icon: Award, label: 'Precisión', value: `${accuracy}%`, color: 'text-green-600', bg: 'bg-green-100' },
    { icon: TrendingUp, label: 'Monedas ganadas', value: `${coinsEarned} 🪙`, color: 'text-yellow-600', bg: 'bg-yellow-100' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
      <h3 className="text-2xl font-bold text-purple-800 mb-4">Resumen del Día 📅</h3>
      
      {timeSpent === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">Aún no hay actividad registrada hoy</p>
          <p className="text-sm mt-2">Las estadísticas se actualizarán a medida que {user.name} use la aplicación</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.bg} rounded-xl p-4`}
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <p className="text-sm text-gray-600 font-semibold">{stat.label}</p>
              </div>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>
      )}

      {questionsAnswered > 0 && (
        <div className="mt-4 p-4 bg-purple-50 rounded-xl">
          <p className="text-sm text-gray-700">
            <span className="font-bold text-purple-700">{correctAnswers}</span> de{' '}
            <span className="font-bold text-purple-700">{questionsAnswered}</span> preguntas correctas
          </p>
        </div>
      )}
    </div>
  );
};

export default DailyActivitySummary;