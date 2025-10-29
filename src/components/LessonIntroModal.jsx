import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BookOpen, Target, Lightbulb, X, Award } from 'lucide-react';
import AxolotlMascot from '@/components/AxolotlMascot';

const LessonIntroModal = ({ isOpen, onClose, lesson, subject, user }) => {
  if (!isOpen || !lesson || !subject) return null;

  const axolotlName = user.avatar?.name || 'Tu ajolote';

  // Explicaciones detalladas por nivel y materia
  const lessonExplanations = {
    math: {
      level1: {
        title: "¡Bienvenido a las Sumas Básicas!",
        intro: `Hola ${user.name}, soy ${axolotlName} y voy a enseñarte a sumar 🦎💕`,
        description: "Sumar es como juntar cosas. Si tienes 2 manzanas y te dan 3 más, ¿cuántas tienes en total? ¡Vamos a descubrirlo juntos!",
        objectives: [
          "Aprender a sumar números del 1 al 10",
          "Entender qué significa 'juntar' cantidades",
          "Practicar con ejemplos divertidos"
        ],
        tips: "💡 Consejo: Puedes usar tus dedos para contar. ¡No hay problema! Es una forma muy útil de aprender.",
        funFact: "🎈 ¿Sabías que? Los antiguos egipcios ya sumaban hace más de 5000 años usando palitos y piedras."
      },
      level2: {
        title: "Ahora las Restas",
        intro: `¡Genial ${user.name}! Ahora vamos con las restas 🦎`,
        description: "Restar es como quitar cosas. Si tienes 8 dulces y te comes 3, ¿cuántos te quedan? ¡Es como magia matemática!",
        objectives: [
          "Restar números del 1 al 10",
          "Comprender qué significa 'quitar' cantidades",
          "Resolver problemas de la vida diaria"
        ],
        tips: "💡 Consejo: Imagina que tienes objetos en tu mano y los vas quitando uno por uno.",
        funFact: "🎈 ¿Sabías que? Restar es lo opuesto a sumar. ¡Son como superhéroes contrarios!"
      },
      level3: {
        title: "¡Multiplicación Inicial!",
        intro: `${user.name}, ahora vamos a multiplicar 🚀`,
        description: "Multiplicar es como sumar el mismo número varias veces. 2 x 3 es lo mismo que 2 + 2 + 2. ¡Es un atajo mágico!",
        objectives: [
          "Aprender las tablas del 2, 5 y 10",
          "Entender la multiplicación como suma repetida",
          "Practicar con ejercicios divertidos"
        ],
        tips: "💡 Consejo: La tabla del 2 es fácil: cuenta de 2 en 2 (2, 4, 6, 8, 10...)",
        funFact: "🎈 ¿Sabías que? La tabla del 9 tiene un truco secreto con los dedos. ¡Pregúntale a ${axolotlName}!"
      },
      // Puedes agregar más niveles...
    },
    spanish: {
      level1: {
        title: "Las Letras Mágicas",
        intro: `¡Hola ${user.name}! Vamos a conocer las vocales y consonantes 📖`,
        description: "Las letras son como los bloques de LEGO de las palabras. Hay 5 vocales especiales (A, E, I, O, U) y muchas consonantes que les hacen compañía.",
        objectives: [
          "Identificar las 5 vocales",
          "Reconocer consonantes básicas",
          "Diferenciar entre vocales y consonantes"
        ],
        tips: "💡 Consejo: Canta el alfabeto para recordar mejor. ¡La música ayuda a tu cerebro!",
        funFact: "🎈 ¿Sabías que? La letra 'A' es la vocal más usada en español. ¡Aparece en casi todas las palabras!"
      },
      // Más niveles...
    },
    geography: {
      level1: {
        title: "Estados de México",
        intro: `${user.name}, vamos a viajar por México 🗺️`,
        description: "México tiene 32 estados, cada uno con su propia historia, comida y tradiciones. ¡Vamos a conocerlos!",
        objectives: [
          "Conocer los 32 estados de México",
          "Identificar su ubicación",
          "Aprender datos curiosos de cada estado"
        ],
        tips: "💡 Consejo: Imagina que estás haciendo un viaje en carro por todo el país.",
        funFact: "🎈 ¿Sabías que? Chihuahua es el estado más grande y la Ciudad de México es la más pequeña."
      },
      // Más niveles...
    },
    history: {
      level1: {
        title: "¡Dinosaurios!",
        intro: `${user.name}, vamos a viajar al pasado lejano 🦕`,
        description: "Los dinosaurios vivieron hace millones de años. Algunos eran gigantes, otros pequeños. ¡Descubramos juntos su mundo!",
        objectives: [
          "Conocer diferentes tipos de dinosaurios",
          "Aprender cuándo vivieron",
          "Descubrir datos asombrosos"
        ],
        tips: "💡 Consejo: Compara el tamaño de los dinosaurios con cosas que conoces, como un autobús o una casa.",
        funFact: "🎈 ¿Sabías que? El T-Rex tenía dientes del tamaño de un plátano. ¡Impresionante!"
      },
      // Más niveles...
    },
    languages: {
      level1: {
        title: "Greetings & Colors",
        intro: `Hello ${user.name}! Let's learn English together 🗣️`,
        description: "Vamos a aprender saludos y colores en inglés. Es como aprender un código secreto para hablar con niños de todo el mundo.",
        objectives: [
          "Saludar en inglés (Hello, Hi, Good morning)",
          "Aprender los colores básicos",
          "Practicar pronunciación"
        ],
        tips: "💡 Consejo: Repite las palabras en voz alta. ¡Tu boca necesita practicar los sonidos nuevos!",
        funFact: "🎈 ¿Sabías que? El inglés se habla en más de 100 países. ¡Es como tener un superpoder!"
      },
      // Más niveles...
    },
    spelling: {
      level1: {
        title: "Acentuación Básica",
        intro: `${user.name}, vamos a aprender sobre los acentos ✍️`,
        description: "Los acentos (´) son como sombreros que llevan algunas letras. Nos ayudan a saber cómo pronunciar las palabras correctamente.",
        objectives: [
          "Identificar palabras agudas",
          "Entender cuándo llevan acento",
          "Practicar con ejemplos cotidianos"
        ],
        tips: "💡 Consejo: Lee las palabras en voz alta. Tu oído te ayudará a saber dónde va el acento.",
        funFact: "🎈 ¿Sabías que? Las palabras agudas son las que suenan más fuerte en la última sílaba. ¡Como 'pa-PÁ'!"
      },
      // Más niveles...
    }
  };

  // Obtener explicación actual o usar una genérica
  const currentExplanation = lessonExplanations[subject.id]?.[lesson.id] || {
    title: lesson.name,
    intro: `¡Hola ${user.name}! ${axolotlName} está listo para esta lección 🦎`,
    description: lesson.description || "Vamos a aprender cosas nuevas y divertidas juntos.",
    objectives: [
      "Completar todas las actividades",
      "Aprender conceptos nuevos",
      "Divertirte mientras aprendes"
    ],
    tips: "💡 Recuerda: Puedes avanzar a tu ritmo. ¡No hay prisa!",
    funFact: "🎈 ¡Cada lección te acerca más a ser un experto!"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay oscuro */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {/* Header colorido según materia */}
              <div className={`${subject.colorStyles.bg} p-6 rounded-t-3xl relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-colors shadow-lg"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-6xl">{subject.emoji}</div>
                  <div>
                    <p className={`text-sm font-semibold ${subject.colorStyles.text} opacity-80`}>
                      {subject.name}
                    </p>
                    <h2 className={`text-3xl font-bold ${subject.colorStyles.text}`}>
                      {currentExplanation.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Contenido del modal */}
              <div className="p-8 space-y-6">
                {/* Ajolote saludando */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <AxolotlMascot 
                    mood="happy" 
                    className="w-32 h-32" 
                    color={user.avatar?.color || 'pink'}
                    accessory={user.avatar?.accessory || 'none'}
                  />
                  <p className="text-lg text-purple-600 font-semibold mt-2">
                    {currentExplanation.intro}
                  </p>
                </motion.div>

                {/* ¿Qué vamos a aprender? */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-purple-800 mb-2">¿Qué vamos a aprender?</h3>
                      <p className="text-gray-700 leading-relaxed">{currentExplanation.description}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Objetivos */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-blue-800 mb-3">Objetivos de la lección:</h3>
                      <ul className="space-y-2">
                        {currentExplanation.objectives.map((objective, index) => (
                          <motion.li
                            key={index}
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.5 + (index * 0.1) }}
                            className="flex items-start gap-3"
                          >
                            <span className="text-blue-500 font-bold text-xl mt-0.5">✓</span>
                            <span className="text-gray-700 flex-1">{objective}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>

                {/* Consejo del Ajolote */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-yellow-800 mb-2">Consejo de {axolotlName}:</h3>
                      <p className="text-gray-700">{currentExplanation.tips}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Dato curioso */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 border-2 border-pink-200"
                >
                  <p className="text-gray-700 text-center leading-relaxed">
                    {currentExplanation.funFact}
                  </p>
                </motion.div>

                {/* Recompensa */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="text-center p-6 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-2xl border-2 border-purple-300"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Award className="w-6 h-6 text-purple-600" />
                    <p className="text-lg font-semibold text-purple-700">Recompensa al completar:</p>
                  </div>
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
                    {lesson.points} puntos
                  </p>
                  <p className="text-sm text-gray-600 mt-1">¡Más las monedas que ganes! 🪙</p>
                </motion.div>

                {/* Botón comenzar */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <Button
                    onClick={onClose}
                    size="lg"
                    className="w-full text-2xl p-8 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white font-bold shadow-xl rounded-2xl"
                  >
                    ¡Comenzar Lección! 🚀
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LessonIntroModal;