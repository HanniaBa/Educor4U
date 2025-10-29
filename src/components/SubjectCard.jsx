import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const SubjectCard = ({ subject, index, onClick, userProgress }) => {
  const completedLevels = Object.values(userProgress).filter(p => p.score > 0).length;
  const totalLevels = subject.levels.length;
  const progressPercentage = totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className={`relative rounded-3xl p-6 flex flex-col justify-between h-56 cursor-pointer overflow-hidden transition-transform duration-300 hover:scale-105 shadow-lg group ${subject.colorStyles.bg}`}
    >
      {/* Fondo */}
      <div className={`absolute -bottom-10 -right-10 text-9xl opacity-10 group-hover:scale-125 transition-transform duration-500 ${subject.colorStyles.text}`}>
        {subject.emoji}
      </div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <h3 className={`text-3xl font-bold ${subject.colorStyles.text}`}>
              {subject.name}
            </h3>
            <p className={`text-lg opacity-80 ${subject.colorStyles.text}`}>
              {subject.description}
            </p>
          </div>
          <div className={`text-5xl ${subject.colorStyles.text}`}>{subject.emoji}</div>
        </div>
      </div>

      <div className="relative z-10 mt-auto">
        <div className="flex justify-between items-center mb-2">
          <span className={`text-sm font-semibold ${subject.colorStyles.text}`}>Progreso</span>
          <span className={`text-sm font-bold ${subject.colorStyles.text}`}>{completedLevels} / {totalLevels}</span>
        </div>
        <Progress value={progressPercentage} className="h-3" indicatorClassName={subject.colorStyles.progressIndicator} />
      </div>
    </motion.div>
  );
};

export default SubjectCard;