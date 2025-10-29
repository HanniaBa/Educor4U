import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import AxolotlMascot from '@/components/AxolotlMascot';

const questions = [
  {
    id: 1,
    question: '¿Cómo te llamas?',
    type: 'text',
    field: 'name',
    placeholder: 'Tu nombre'
  },
  {
    id: 2,
    question: '¿Cuántos años tienes?',
    type: 'number',
    field: 'age',
    placeholder: 'Tu edad'
  },
  {
    id: 3,
    question: '¿En qué grado estás?',
    type: 'select',
    field: 'grade',
    options: ['1° Primaria', '2° Primaria', '3° Primaria', '4° Primaria', '5° Primaria', '6° Primaria']
  },
  {
    id: 4,
    question: '¿Cuál es tu materia favorita?',
    type: 'select',
    field: 'favoriteSubject',
    options: ['Matemáticas', 'Español', 'Geografía', 'Historia', 'Idiomas', 'Ortografía']
  },
  {
    id: 5,
    question: '¿Qué te gusta hacer en tu tiempo libre?',
    type: 'select',
    field: 'hobby',
    options: ['Jugar videojuegos', 'Leer', 'Dibujar', 'Deportes', 'Ver películas', 'Jugar con amigos']
  },
  {
    id: 6,
    question: '¿Cómo prefieres aprender?',
    type: 'select',
    field: 'learningStyle',
    options: ['Viendo videos', 'Leyendo', 'Practicando', 'Jugando', 'Escuchando']
  },
  {
    id: 7,
    question: '¿Qué te gustaría aprender primero?',
    type: 'select',
    field: 'firstTopic',
    options: ['Sumas y restas', 'Lectura', 'Países del mundo', 'Historia de México', 'Inglés básico', 'Ortografía']
  },
  {
    id: 8,
    question: '¿Tienes alguna mascota?',
    type: 'select_with_other',
    field: 'hasPet',
    options: ['Sí, un perro', 'Sí, un gato', 'Sí, otra mascota', 'No, pero me gustaría', 'No']
  },
  {
    id: 9,
    question: '¿Cuál es tu color favorito?',
    type: 'select',
    field: 'favoriteColor',
    options: ['Rosa', 'Morado', 'Azul', 'Verde', 'Amarillo', 'Rojo', 'Naranja']
  },
  {
    id: 10,
    question: '¿Qué te motiva a aprender?',
    type: 'select',
    field: 'motivation',
    options: ['Ganar premios', 'Ser el mejor', 'Aprender cosas nuevas', 'Ayudar a otros', 'Divertirme']
  }
];

const Questionnaire = ({ user, onComplete }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState(1);
  const [showOtherPetInput, setShowOtherPetInput] = useState(false);
  const [otherPetName, setOtherPetName] = useState('');

  const handleNext = () => {
    const question = questions[currentQuestion];
    
    // Validación especial para la edad
    if (question.field === 'age') {
      const age = parseInt(answers[question.field]);
      if (!age || age < 5 || age > 15) {
        toast({
          title: "¡Edad no válida! 😅",
          description: "Por favor, ingresa una edad entre 5 y 15 años.",
          variant: "destructive"
        });
        return;
      }
    }
    
    // Validación especial para la pregunta de mascota con "otra"
    if (question.type === 'select_with_other' && answers[question.field] === 'Sí, otra mascota') {
      if (!otherPetName.trim()) {
        toast({
          title: "¡Espera! 🤔",
          description: "Por favor dinos qué mascota tienes",
          variant: "destructive"
        });
        return;
      }
    } else if (!answers[question.field]) {
      toast({
        title: "¡Espera! 🤔",
        description: "Por favor responde esta pregunta antes de continuar",
        variant: "destructive"
      });
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setDirection(1);
      setCurrentQuestion(currentQuestion + 1);
      setShowOtherPetInput(false);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setDirection(-1);
      setCurrentQuestion(currentQuestion - 1);
      
      // Verificar si la pregunta anterior era de mascota y tenía "otra" seleccionada
      const prevQuestion = questions[currentQuestion - 1];
      if (prevQuestion.type === 'select_with_other' && answers[prevQuestion.field] === 'Sí, otra mascota') {
        setShowOtherPetInput(true);
      } else {
        setShowOtherPetInput(false);
      }
    }
  };

  const handleSelectOption = (field, option) => {
    setAnswers({ ...answers, [field]: option });
    
    // Mostrar campo de texto si selecciona "Sí, otra mascota"
    if (option === 'Sí, otra mascota') {
      setShowOtherPetInput(true);
    } else {
      setShowOtherPetInput(false);
      setOtherPetName('');
    }
  };

  const handleComplete = () => {
    const finalAnswers = { ...answers };
    
    // Si seleccionó "otra mascota", agregar el nombre de la mascota
    if (answers.hasPet === 'Sí, otra mascota' && otherPetName.trim()) {
      finalAnswers.hasPet = `Sí, ${otherPetName}`;
    }

    const updatedUser = {
      ...user,
      ...finalAnswers,
      questionnaireCompleted: true
    };

    const users = JSON.parse(localStorage.getItem('educor4u_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    users[userIndex] = updatedUser;
    localStorage.setItem('educor4u_users', JSON.stringify(users));

    toast({
      title: `¡Genial, ${finalAnswers.name}! 🎉`,
      description: "¡Ya estamos listos para empezar a aprender juntos!"
    });

    onComplete(updatedUser);
    navigate('/home');
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <>
      <Helmet>
        <title>Cuéntanos sobre ti - EduCor4U</title>
        <meta name="description" content="Completa tu perfil en EduCor4U para personalizar tu experiencia de aprendizaje" />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Mascota animada */}
          <motion.div className="text-center mb-8">
            <AxolotlMascot mood="happy" className="w-24 h-24 sm:w-32 sm:h-32 mx-auto" />
          </motion.div>

          {/* Barra de progreso */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-base sm:text-lg font-semibold text-purple-700">
                Pregunta {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-base sm:text-lg font-semibold text-purple-700">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-3 sm:h-4 bg-white/50 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Tarjeta de pregunta */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 300 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 * direction }}
              transition={{ duration: 0.3 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 card-shadow"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-6 sm:mb-8 text-center">
                {question.question}
              </h2>

              <div className="space-y-4">
                {question.type === 'text' && (
                  <Input
                    type="text"
                    value={answers[question.field] || ''}
                    onChange={(e) => setAnswers({ ...answers, [question.field]: e.target.value })}
                    placeholder={question.placeholder}
                    className="text-lg sm:text-xl p-4 sm:p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                    aria-label={question.question}
                  />
                )}

                {question.type === 'number' && (
                  <Input
                    type="number"
                    value={answers[question.field] || ''}
                    onChange={(e) => setAnswers({ ...answers, [question.field]: e.target.value })}
                    placeholder={question.placeholder}
                    min="3"
                    max="15"
                    className="text-lg sm:text-xl p-4 sm:p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                    aria-label={question.question}
                  />
                )}

                {(question.type === 'select' || question.type === 'select_with_other') && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      {question.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleSelectOption(question.field, option)}
                          className={`p-4 sm:p-6 rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 ${
                            answers[question.field] === option
                              ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105'
                              : 'bg-white border-2 border-purple-200 text-gray-700 hover:border-purple-400 hover:shadow-md'
                          }`}
                          aria-label={`Seleccionar ${option}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {/* Campo de texto para "otra mascota" */}
                    {showOtherPetInput && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6"
                      >
                        <Label htmlFor="otherPet" className="text-base sm:text-lg font-semibold text-purple-700 mb-2 block">
                          ¿Qué mascota tienes? 🐾
                        </Label>
                        <Input
                          id="otherPet"
                          type="text"
                          value={otherPetName}
                          onChange={(e) => setOtherPetName(e.target.value)}
                          placeholder="Ejemplo: un conejo, un pez, un hámster..."
                          className="text-lg sm:text-xl p-4 sm:p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                          aria-label="Escribe qué mascota tienes"
                        />
                      </motion.div>
                    )}
                  </>
                )}
              </div>

              {/* Botones de navegación RESPONSIVE */}
              <div className="flex justify-between mt-6 sm:mt-8 gap-2 sm:gap-4">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  variant="outline"
                  className="text-sm sm:text-base md:text-lg px-3 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6 rounded-xl flex items-center justify-center min-w-[90px] sm:min-w-[120px]"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mr-1 sm:mr-2" />
                  <span>Anterior</span>
                </Button>

                <Button
                  onClick={handleNext}
                  className="text-sm sm:text-base md:text-lg px-3 sm:px-6 md:px-8 py-3 sm:py-4 md:py-6 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 flex items-center justify-center min-w-[90px] sm:min-w-[120px]"
                >
                  <span>{currentQuestion === questions.length - 1 ? '¡Terminar!' : 'Siguiente'}</span>
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ml-1 sm:ml-2" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
            {/* Controles de accesibilidad disponibles en toda la app */}
      {user && <AccessibilityControls user={user} onUpdateUser={handleLogin} />}
      
      {/* Chat IA flotante para niños */}
      {user && <FloatingAIChat user={user} onUpdateUser={handleLogin} />}
    </>
  );
};

export default Questionnaire;