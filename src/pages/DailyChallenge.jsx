import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Star, CheckCircle, XCircle, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AxolotlMascot from '@/components/AxolotlMascot';
import { dailyChallenges } from '@/data/dailyChallenges';

const DailyChallenge = ({ user, onUpdateUser }) => {
  const { toast } = useToast();
  const [challenge, setChallenge] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [axolotlMood, setAxolotlMood] = useState('default');

  useEffect(() => {
    const today = new Date().toDateString();
    const completionData = JSON.parse(localStorage.getItem(`daily_challenge_${user.id}`) || '{}');
    
    if (completionData.date === today && completionData.completed) {
      setCompleted(true);
      setIsCorrect(completionData.isCorrect);
      setShowResult(true);
    }

    // Obtener día del año (1-366)
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    setChallenge(dailyChallenges[dayOfYear - 1] || dailyChallenges[0]);
  }, [user.id]);

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) {
      toast({
        title: "¡Espera! 🤔",
        description: "Por favor escribe tu respuesta",
        variant: "destructive"
      });
      return;
    }

    const isAnswerCorrect = userAnswer.toLowerCase().trim() === challenge.answer.toLowerCase().trim();
    setIsCorrect(isAnswerCorrect);
    setShowResult(true);

    if (isAnswerCorrect) {
      setAxolotlMood('happy');
      const updatedUser = { ...user, coins: (user.coins || 0) + challenge.reward };
      onUpdateUser(updatedUser);

      const today = new Date().toDateString();
      localStorage.setItem(`daily_challenge_${user.id}`, JSON.stringify({
        date: today,
        completed: true,
        isCorrect: true,
        reward: challenge.reward
      }));

      setCompleted(true);

      toast({
        title: "¡Reto completado! 🎉",
        description: `¡Has ganado ${challenge.reward} monedas!`,
      });
    } else {
      setAxolotlMood('sad');
      
      const today = new Date().toDateString();
      localStorage.setItem(`daily_challenge_${user.id}`, JSON.stringify({
        date: today,
        completed: true,
        isCorrect: false,
        reward: 0
      }));

      setCompleted(true);
    }
  };

  if (!challenge) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;

  return (
    <>
      <Helmet>
        <title>Reto Diario - EduCor4U</title>
      </Helmet>
      
      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={() => {}} />

        <div className="container mx-auto px-4 pt-24 text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-purple-700 mb-8">Reto Diario ⭐</h1>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto shadow-lg">
              <AxolotlMascot mood={axolotlMood} className="w-32 h-32 mx-auto mb-4" />

              {challenge && (
                <>
                  <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-6 mb-6">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star className="w-6 h-6 text-yellow-600" />
                      <h2 className="text-2xl font-bold text-yellow-700">{challenge.title}</h2>
                    </div>
                    <p className="text-lg text-gray-700 mb-2">{challenge.description}</p>
                    <p className="text-sm text-gray-500">Categoría: <span className="font-semibold capitalize">{challenge.type}</span></p>
                  </div>
                </>
              )}

              <AnimatePresence mode="wait">
                {!showResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="space-y-4">
                      <Input
                        type="text"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder="Escribe tu respuesta aquí..."
                        className="text-xl p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmitAnswer()}
                      />
                      <Button 
                        onClick={handleSubmitAnswer} 
                        size="lg" 
                        className="w-full text-xl p-6 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white"
                      >
                        Enviar Respuesta 🚀
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    {isCorrect ? (
                      <div className="flex flex-col items-center justify-center gap-4 p-8 bg-green-100 rounded-xl">
                        <CheckCircle className="w-20 h-20 text-green-500" />
                        <p className="text-3xl font-bold text-green-700">¡Excelente! 🎉</p>
                        <p className="text-xl text-gray-600">¡Ganaste {challenge.reward} monedas! 🪙</p>
                        <p className="text-gray-500">Vuelve mañana por un nuevo desafío</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-4 p-8 bg-orange-100 rounded-xl">
                        <Heart className="w-20 h-20 text-orange-500" />
                        <p className="text-3xl font-bold text-orange-700">¡No te rindas! 💪</p>
                        <p className="text-xl text-gray-600">La respuesta correcta era: <span className="font-bold text-purple-600">{challenge.answer}</span></p>
                        <p className="text-lg text-gray-500 mt-2">¡Mañana tendrás otra oportunidad! Sigue aprendiendo. 🌟</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default DailyChallenge;