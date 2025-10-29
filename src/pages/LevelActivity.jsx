import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { subjects } from '@/data/subjects';
import { activities } from '@/data/activities';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2 } from 'lucide-react';
import AxolotlMascot from '@/components/AxolotlMascot';
import Confetti from '@/components/Confetti';
import FloatingBubbleFeedback from '@/components/FloatingBubbleFeedback';
import { SpeechUtils } from '@/utils/speechUtils';
import { StreakUtils } from '@/utils/streakUtils'; // NUEVO IMPORT

const LevelActivity = ({ user, onUpdateUser }) => {
  const { subjectId, levelId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [activity, setActivity] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [axolotlMood, setAxolotlMood] = useState('default');
  const [isAnswered, setIsAnswered] = useState(false);
  const [showFloatingFeedback, setShowFloatingFeedback] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognitionRef, setRecognitionRef] = useState(null);
  
  const accessibilitySettings = user.accessibilitySettings || {};
  const currentQuestion = activity?.questions?.[currentQuestionIndex];

  useEffect(() => {
    const act = activities[subjectId]?.[levelId];
    if (act) {
      setActivity(act);
    } else {
      setActivity({ type: 'not_found', title: 'Actividad no encontrada' });
    }
  }, [subjectId, levelId]);

  useEffect(() => {
    if (accessibilitySettings.textToSpeech && currentQuestion && !showResult && activity) {
      const questionText = `Pregunta ${currentQuestionIndex + 1}. ${currentQuestion.question}`;
      
      SpeechUtils.speak(questionText, {
        onEnd: () => {
          if (activity.type === 'multiple_choice' && currentQuestion.options) {
            const optionsText = `Las opciones son: ${currentQuestion.options.join(', ')}`;
            setTimeout(() => {
              SpeechUtils.speak(optionsText);
            }, 500);
          }
        }
      });
    }

    return () => {
      SpeechUtils.stop();
    };
  }, [currentQuestionIndex, accessibilitySettings.textToSpeech, showResult, currentQuestion, activity]);

  const startVoiceAnswer = () => {
    if (!SpeechUtils.isSpeechToTextSupported()) {
      toast({
        title: "No disponible 😥",
        description: "Tu navegador no soporta reconocimiento de voz. Intenta usar Chrome o Edge.",
        variant: "destructive"
      });
      return;
    }

    setIsListening(true);
    
    const recognition = SpeechUtils.startListening(
      (transcript, confidence) => {
        setIsListening(false);
        
        if (activity.type === 'multiple_choice') {
          const matchedOption = currentQuestion.options.find(option => 
            option.toLowerCase().includes(transcript.toLowerCase()) ||
            transcript.toLowerCase().includes(option.toLowerCase())
          );
          
          if (matchedOption) {
            handleAnswer(matchedOption);
          } else {
            toast({
              title: "No entendí bien 🤔",
              description: `Escuché: "${transcript}". Intenta de nuevo o usa los botones.`,
              variant: "destructive"
            });
          }
        } else {
          handleAnswer(transcript);
        }
      },
      (error) => {
        setIsListening(false);
        toast({
          title: "Error de voz 🎤",
          description: "No pude escucharte bien. Asegúrate de tener permiso de micrófono.",
          variant: "destructive"
        });
      }
    );
    
    setRecognitionRef(recognition);
  };

  const stopVoiceAnswer = () => {
    if (recognitionRef) {
      recognitionRef.stop();
    }
    setIsListening(false);
  };

  const handleAnswer = (answer) => {
    if (isAnswered) return;
    setIsAnswered(true);

    const isCorrect = activity.questions[currentQuestionIndex].answer === answer;
    
    const today = new Date().toDateString();
    const dailyDataKey = `daily_activity_${user.id}_${today}`;
    const dailyData = JSON.parse(localStorage.getItem(dailyDataKey) || '{}');
    
    dailyData.questionsAnswered = (dailyData.questionsAnswered || 0) + 1;
    if (isCorrect) {
      dailyData.correctAnswers = (dailyData.correctAnswers || 0) + 1;
    }
    
    localStorage.setItem(dailyDataKey, JSON.stringify(dailyData));

    if (isCorrect) {
      setScore(prev => prev + (100 / activity.questions.length));
      setAxolotlMood('happy');
      setFeedback({ type: 'correct', message: '¡Increíble!' });
      setShowFloatingFeedback(true);
      
      if (accessibilitySettings.textToSpeech) {
        setTimeout(() => {
          SpeechUtils.speak('¡Increíble! Respuesta correcta.');
        }, 300);
      }
    } else {
      setAxolotlMood('sad');
      setFeedback({ type: 'incorrect', message: '¡No te rindas!' });
      setShowFloatingFeedback(true);
      
      if (accessibilitySettings.textToSpeech) {
        setTimeout(() => {
          SpeechUtils.speak('No te rindas. Puedes intentarlo de nuevo.');
        }, 300);
      }
    }

    setTimeout(() => {
      setFeedback(null);
      setShowFloatingFeedback(false);
      if (currentQuestionIndex < activity.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setAxolotlMood('default');
      } else {
        setShowResult(true);
        setAxolotlMood('celebrating');
        
        if (accessibilitySettings.textToSpeech) {
          const finalScore = Math.round(score);
          setTimeout(() => {
            SpeechUtils.speak(`¡Resultados! Obtuviste ${finalScore} puntos. ${finalScore >= 70 ? '¡Excelente trabajo!' : '¡Buen intento! Sigue practicando.'}`);
          }, 500);
        }
      }
      setIsAnswered(false);
    }, 2500);
  };

  const handleCompleteLevel = () => {
  const finalScore = Math.round(score);
  const subjectData = subjects.find(s => s.id === subjectId);
  const levelData = subjectData.levels.find(l => l.id === levelId);
  const coinsEarned = Math.round(finalScore / 100 * levelData.points / 2);

  // Tracking de actividad diaria
  const today = new Date().toDateString();
  const dailyDataKey = `daily_activity_${user.id}_${today}`;
  const dailyData = JSON.parse(localStorage.getItem(dailyDataKey) || '{}');
  
  dailyData.activitiesCompleted = (dailyData.activitiesCompleted || 0) + 1;
  dailyData.coinsEarned = (dailyData.coinsEarned || 0) + coinsEarned;
  
  localStorage.setItem(dailyDataKey, JSON.stringify(dailyData));

  // Crear usuario actualizado con TODOS los cambios
  const updatedUser = {
    ...user,
    coins: (user.coins || 0) + coinsEarned,
    progress: {
      ...user.progress,
      [subjectId]: {
        ...(user.progress?.[subjectId] || {}),
        [levelId]: {
          score: finalScore,
          completedAt: new Date().toISOString()
        }
      }
    }
  };

  // Actualizar racha
  const currentStreak = StreakUtils.updateStreak(user.id);
  updatedUser.streak = currentStreak;
  updatedUser.bestStreak = StreakUtils.getBestStreak(user.id);

  // GUARDAR directamente en localStorage ANTES de llamar onUpdateUser
  const users = JSON.parse(localStorage.getItem('educor4u_users') || '[]');
  const userIndex = users.findIndex(u => u.id === user.id);
  if (userIndex > -1) {
    users[userIndex] = updatedUser;
    localStorage.setItem('educor4u_users', JSON.stringify(users));
  }
  localStorage.setItem('educor4u_user', JSON.stringify(updatedUser));

  // Ahora sí llamar onUpdateUser
  onUpdateUser(updatedUser);

  // Mensaje con racha
  const streakMessage = currentStreak > 1 ? ` ¡Racha de ${currentStreak} días! 🔥` : '';

  toast({
    title: "¡Nivel completado! 🎉",
    description: `¡Has ganado ${finalScore} puntos y ${coinsEarned} monedas!${streakMessage}`,
  });

  navigate(`/subject/${subjectId}`);
};

  if (!activity) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  
  if (activity.type === 'not_found') return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <AxolotlMascot mood="thinking" className="w-40 h-40" />
      <h1 className="text-3xl font-bold text-purple-700 mt-4">¡Ups! Actividad en construcción 🚧</h1>
      <p className="text-xl text-gray-600 mt-2">Estamos trabajando para traer esta lección. ¡Vuelve pronto!</p>
      <Button onClick={() => navigate(`/subject/${subjectId}`)} className="mt-8">Volver a los niveles</Button>
    </div>
  );

  const progressPercentage = ((currentQuestionIndex + 1) / (activity.questions?.length || 1)) * 100;

  return (
    <>
      <Helmet><title>Actividad: {activity.title}</title></Helmet>
      {showResult && score >= 70 && <Confetti />}
      
      <AnimatePresence>
        {showFloatingFeedback && feedback && (
          <FloatingBubbleFeedback
            type={feedback.type}
            message={feedback.message}
            onComplete={() => setShowFloatingFeedback(false)}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={() => {}} />
        <div className="container mx-auto px-4 pt-24 text-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div 
                key={currentQuestionIndex} 
                initial={{ opacity: 0, x: 100 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: -100 }}
              >
                <h1 className="text-3xl md:text-4xl font-bold text-purple-700 mb-2">{activity.title}</h1>
                <p className="text-lg text-gray-600 mb-8">Pregunta {currentQuestionIndex + 1} de {activity.questions.length}</p>
                <Progress value={progressPercentage} className="max-w-xl mx-auto mb-8" />
                
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-lg relative overflow-hidden">
                  <AxolotlMascot 
                    mood={axolotlMood} 
                    className="w-24 h-24 mx-auto mb-4" 
                    color={user.avatar?.color || 'pink'} 
                    accessory={user.avatar?.accessory || 'none'} 
                  />
                  <h2 className="text-2xl font-bold mb-6">{currentQuestion?.question}</h2>
                  
                  {accessibilitySettings.speechToText && !isAnswered && currentQuestion && (
                    <div className="mb-6">
                      <Button
                        onClick={isListening ? stopVoiceAnswer : startVoiceAnswer}
                        size="lg"
                        className={`w-full text-xl p-6 font-bold transition-all ${
                          isListening 
                            ? 'bg-red-500 hover:bg-red-600 mic-listening' 
                            : 'bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600'
                        } text-white`}
                      >
                        {isListening ? (
                          <>
                            <Volume2 className="w-6 h-6 mr-2 animate-pulse" />
                            🎤 Escuchando...
                          </>
                        ) : (
                          <>
                            <Mic className="w-6 h-6 mr-2" />
                            🗣️ Responder por Voz
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                  
                  {activity.type === 'multiple_choice' && currentQuestion && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentQuestion.options.map(option => (
                        <Button 
                          key={option} 
                          onClick={() => handleAnswer(option)} 
                          variant="outline" 
                          size="lg" 
                          disabled={isAnswered} 
                          className="text-xl p-8 hover:scale-105 transition-transform"
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  )}
                  
                  {activity.type === 'fill_in_blank' && (
                    <form 
                      onSubmit={(e) => { 
                        e.preventDefault(); 
                        handleAnswer(e.target.elements.answer.value); 
                        e.target.elements.answer.value = ''; 
                      }} 
                      className="flex gap-4 justify-center"
                    >
                      <Input 
                        name="answer" 
                        type="text" 
                        placeholder="Tu respuesta" 
                        disabled={isAnswered} 
                        className="text-xl p-6 w-48 text-center" 
                      />
                      <Button type="submit" size="lg" disabled={isAnswered}>Enviar</Button>
                    </form>
                  )}

                  {accessibilitySettings.visualCaptions && !isAnswered && currentQuestion && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-purple-100 rounded-xl border-2 border-purple-300"
                    >
                      <p className="text-lg font-semibold text-purple-800">
                        📝 Pregunta: {currentQuestion.question}
                      </p>
                      {activity.type === 'multiple_choice' && (
                        <p className="text-md text-purple-600 mt-2">
                          Opciones: {currentQuestion.options.join(' • ')}
                        </p>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                <h1 className="text-4xl font-bold text-purple-700 mb-4">¡Resultados!</h1>
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-lg">
                  <AxolotlMascot 
                    mood="celebrating" 
                    className="w-40 h-40 mx-auto" 
                    color={user.avatar?.color || 'pink'} 
                    accessory={user.avatar?.accessory || 'none'} 
                  />
                  <h2 className="text-3xl font-bold my-4">{Math.round(score) >= 70 ? "¡Excelente trabajo!" : "¡Buen intento!"}</h2>
                  <p className="text-5xl font-bold text-purple-600 my-4">{Math.round(score)} <span className="text-3xl">puntos</span></p>
                  <p className="text-xl text-gray-700">Respondiste {Math.round(score / (100 / activity.questions.length))} de {activity.questions.length} preguntas correctamente.</p>
                  <Button 
                    onClick={handleCompleteLevel} 
                    size="lg" 
                    className="mt-8 text-xl p-8 bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                  >
                    Continuar
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default LevelActivity;