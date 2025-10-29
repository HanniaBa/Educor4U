import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { subjects } from '@/data/subjects';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import LessonIntroModal from '@/components/LessonIntroModal';

const SubjectLevels = ({ user, onUpdateUser }) => {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Estados para el modal de introducción
  const [showIntroModal, setShowIntroModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);

  const subject = subjects.find(s => s.id === subjectId);
  const userProgress = user.progress?.[subjectId] || {};

  if (!subject) {
    return <div>Materia no encontrada</div>;
  }

  const handleLevelClick = (level, index) => {
    // El primer nivel siempre está desbloqueado
    if (index === 0) {
      setSelectedLesson(level);
      setShowIntroModal(true);
      return;
    }
    
    // Un nivel está desbloqueado si el anterior fue completado
    const previousLevelId = subject.levels[index - 1].id;
    if (userProgress[previousLevelId]?.score > 0) {
      setSelectedLesson(level);
      setShowIntroModal(true);
    } else {
      toast({
        title: "¡Nivel bloqueado! 🔒",
        description: "Completa el nivel anterior para desbloquear este.",
        variant: "destructive"
      });
    }
  };

  const handleStartLesson = () => {
    setShowIntroModal(false);
    if (selectedLesson) {
      navigate(`/activity/${subjectId}/${selectedLesson.id}`);
    }
  };

  return (
    <>
      <Helmet>
        <title>Niveles de {subject.name} - EduCor4U</title>
        <meta name="description" content={`Explora los niveles de ${subject.name} y pon a prueba tus conocimientos.`} />
      </Helmet>
      
      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={() => {}} />

        <div className="container mx-auto px-4 pt-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className={`text-7xl mb-4 ${subject.colorStyles.text}`}>{subject.emoji}</div>
            <h1 className={`text-4xl md:text-5xl font-bold ${subject.colorStyles.text}`}>
              {subject.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mt-2">
              Selecciona un nivel para comenzar
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {subject.levels.map((level, index) => {
              const progress = userProgress[level.id] || { score: 0 };
              const isCompleted = progress.score > 0;
              const isLocked = index > 0 && !(userProgress[subject.levels[index - 1].id]?.score > 0);
              
              return (
                <motion.div
                  key={level.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <button
                    onClick={() => handleLevelClick(level, index)}
                    disabled={isLocked}
                    className={`w-full text-left p-6 rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-between
                      ${isLocked ? 'bg-gray-200 cursor-not-allowed' : `${subject.colorStyles.bg} hover:shadow-xl hover:scale-105`}
                    `}
                    aria-label={`Nivel ${index + 1}: ${level.name}. ${isLocked ? 'Bloqueado.' : isCompleted ? 'Completado.' : 'Disponible.'}`}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`text-4xl font-bold ${subject.colorStyles.text}`}>{index + 1}</div>
                      <div>
                        <h2 className={`text-2xl font-bold ${subject.colorStyles.text}`}>{level.name}</h2>
                        <p className={`text-md opacity-80 ${subject.colorStyles.text}`}>{level.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {isCompleted && <span className="text-sm font-bold text-green-600">¡{progress.score} Puntos!</span>}
                      {isLocked ? (
                        <Lock className="w-8 h-8 text-gray-500" />
                      ) : isCompleted ? (
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      ) : (
                        <PlayCircle className="w-8 h-8 text-purple-600" />
                      )}
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal de introducción a la lección */}
      <LessonIntroModal
        isOpen={showIntroModal}
        onClose={handleStartLesson}
        lesson={selectedLesson}
        subject={subject}
        user={user}
      />
    </>
  );
};

export default SubjectLevels;