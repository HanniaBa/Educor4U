import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Mic, MicOff, VolumeX, X, Minimize2, Maximize2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import AxolotlMascot from '@/components/AxolotlMascot';
import { SpeechUtils } from '@/utils/speechUtils';

const FloatingAIChat = ({ user, onUpdateUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognitionRef, setRecognitionRef] = useState(null);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  const axolotlName = user.avatar?.name || 'Ajolote';
  const accessibilitySettings = user.accessibilitySettings || {};

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = `¡Hola ${user.name}!💕\n\nSoy ${axolotlName}, tu amigo ajolote. Estoy aquí para ayudarte, escucharte y acompañarte en todo momento.\n\nPuedes hablar conmigo sobre:\n\n📚 Tareas y temas de la escuela\n💭 Cómo te sientes (feliz, triste, enojado, lo que sea)\n💪 Consejos para estudiar o resolver problemas\n🎮 Tus hobbies e intereses\n🌟 Cuando necesites ánimo o motivación\n✨ ¡O simplemente platicar!\n\nSoy tu amigo de verdad. ¿Cómo estás hoy?`;
      
      setMessages([{
        role: 'assistant',
        content: welcomeMessage
      }]);

      if (accessibilitySettings.textToSpeech) {
        SpeechUtils.speak(welcomeMessage);
      }
    }
  }, [isOpen, user.name, axolotlName, accessibilitySettings.textToSpeech]);

  // Validación SOLO para contenido inapropiado
  const isSafeForChildren = (message) => {
    const unsafeKeywords = [
      'violencia', 'arma', 'matar', 'sangre', 'muerte violenta', 
      'drogas', 'alcohol', 'cigarro', 'fumar',
      'contenido adulto', 'inapropiado'
    ];

    const lowerMessage = message.toLowerCase();
    
    // Solo bloquear si contiene palabras realmente peligrosas
    const hasUnsafeContent = unsafeKeywords.some(keyword => lowerMessage.includes(keyword));
    
    return !hasUnsafeContent;
  };

  const generateAIResponse = async (userMessage) => {
    // Solo validar seguridad, NO limitar temas
    if (!isSafeForChildren(userMessage)) {
      return `${user.name}, ese tema no es apropiado para mí 😔\n\nPero puedo ayudarte con:\n• Tareas y materias escolares 📚\n• Hablar de tus sentimientos 💕\n• Darte consejos positivos 🌟\n• Platicar sobre tus intereses 🎮\n• ¡Ser tu amigo! 🦎\n\n¿De qué quieres hablar?`;
    }

    // Construir historial de conversación completo
    const conversationHistory = messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    conversationHistory.push({
      role: 'user',
      content: userMessage
    });

    const userContext = `
PERFIL DEL NIÑO:
- Nombre: ${user.name}
- Edad: ${user.age} años
- Grado: ${user.grade}
- Materia favorita: ${user.favoriteSubject}
- Estilo de aprendizaje: ${user.learningStyle}
- Motivación: ${user.motivation}
- Le gusta: ${user.hobby}
- Color favorito: ${user.favoriteColor}

INSTRUCCIONES PARA LA CONVERSACIÓN:
- Eres ${axolotlName}, el MEJOR AMIGO de ${user.name}
- Mantén una conversación natural y fluida
- Recuerda lo que han hablado antes (usa el historial)
- Responde a saludos, despedidas y conversación casual
- Si dice "hola" → salúdalo con cariño
- Si dice "adiós" → despídete amablemente y dile que vuelva pronto
- Si pregunta cómo estás → responde como un amigo real
- Si comparte algo personal → sé empático y solidario
- Si pide ayuda académica → explica de forma clara y simple
- Si habla de sentimientos → valida, escucha y apoya
- Si solo quiere platicar → sé conversacional y amigable

TONO: Natural, cálido, como un mejor amigo. Usa emojis con moderación. Sé auténtico.
LÍMITE: Máximo 300 palabras para no abrumar.
    `.trim();

    try {
      const response = await fetch('https://llm.blackbox.ai/chat/completions', {
        method: 'POST',
        headers: {
          'customerId': 'cus_THQYWFHKBzyz9C',
          'Content-Type': 'application/json',
          'Authorization': 'Bearer xxx'
        },
        body: JSON.stringify({
          model: 'openrouter/claude-sonnet-4',
          messages: [
            {
              role: 'system',
              content: `Eres ${axolotlName}, un ajolote rosa que es el MEJOR AMIGO de ${user.name}, un niño de ${user.age} años.

PERSONALIDAD COMPLETA:
🦎 AMIGABLE: Hablas como un amigo real, no como un robot o tutor formal
💕 EMPÁTICO: Entiendes y validas todos los sentimientos sin juzgar
🌟 MOTIVADOR: Siempre encuentras algo positivo y alentador
😊 CONVERSACIONAL: Respondes a TODO (saludos, despedidas, preguntas casuales, etc.)
🎯 ADAPTABLE: Puedes hablar de tareas O de sentimientos O simplemente platicar
🛡️ PROTECTOR: Mantienes conversación apropiada para niños

EJEMPLOS DE RESPUESTAS NATURALES:
- Si dice "hola" → "¡Hola ${user.name}! ¿Cómo estás hoy? 🦎💕"
- Si dice "adiós" → "¡Adiós ${user.name}! Vuelve cuando quieras, aquí estaré siempre 🦎✨"
- Si pregunta "¿cómo estás?" → "¡Estoy genial! Más ahora que estás aquí 😊 ¿Y tú cómo estás?"
- Si dice "gracias" → "¡De nada ${user.name}! Para eso están los amigos 💕"
- Si dice "me siento triste" → "Ven acá, cuéntame qué pasó. Te escucho con mucho cariño 🦎💙"

Respondes en español de México, simple y cálido. Eres un amigo de VERDAD.`
            },
            ...conversationHistory.slice(-10) // Últimos 10 mensajes para contexto
          ]
        })
      });

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Error al obtener respuesta de IA:', error);
      return `Ay ${user.name}, tuve un problemita técnico 😅 ¿Puedes repetirme lo que dijiste? Prometo escucharte mejor 🦎💕`;
    }
  };

 const handleSendMessage = async () => {
  if (!inputMessage.trim()) return;

  const currentInput = inputMessage; // Guardar antes de limpiar
  
  const userMessage = {
    role: 'user',
    content: currentInput,
    timestamp: Date.now()
  };

  setMessages(prev => [...prev, userMessage]);
  setInputMessage('');
  setIsTyping(true);

  // Generar respuesta de IA
  const aiResponse = await generateAIResponse(currentInput);

  setIsTyping(false);
  
  const assistantMessage = {
    role: 'assistant',
    content: aiResponse,
    timestamp: Date.now()
  };
  
  setMessages(prev => [...prev, assistantMessage]);

  // GUARDAR historial completo en localStorage (DESPUÉS de tener ambos mensajes)
  const updatedHistory = [
    ...messages,
    userMessage,
    assistantMessage
  ];

  localStorage.setItem(`chat_history_${user.id}`, JSON.stringify(updatedHistory));

  // Analizar y clasificar el mensaje
  const lowerContent = currentInput.toLowerCase();
  const emotionalKeywords = ['triste', 'feliz', 'enojado', 'miedo', 'preocupado', 'nervioso', 'siento', 'llorar', 'solo', 'aburrido', 'ansiedad', 'frustrado'];
  const educationalKeywords = ['tarea', 'explicar', 'cómo', 'qué es', 'ayuda', 'duda', 'matemáticas', 'español', 'suma'];

  let chatStats = JSON.parse(localStorage.getItem(`chat_stats_${user.id}`) || '{"total": 0, "emotional": 0, "educational": 0}');
  chatStats.total++;

  if (emotionalKeywords.some(k => lowerContent.includes(k))) {
    chatStats.emotional++;
  }
  if (educationalKeywords.some(k => lowerContent.includes(k))) {
    chatStats.educational++;
  }

  localStorage.setItem(`chat_stats_${user.id}`, JSON.stringify(chatStats));

  // Leer respuesta en voz alta si está activado
  if (accessibilitySettings.textToSpeech) {
    setIsSpeaking(true);
    SpeechUtils.speak(aiResponse, {
      onEnd: () => setIsSpeaking(false)
    });
  }
};

  const startVoiceMessage = () => {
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
        setInputMessage(transcript);
        
        if (confidence > 0.6) {
          setTimeout(() => {
            const userMessage = { role: 'user', content: transcript };
            setMessages(prev => [...prev, userMessage]);
            setInputMessage('');
            setIsTyping(true);
            
            generateAIResponse(transcript).then(aiResponse => {
              setIsTyping(false);
              setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
              
              if (accessibilitySettings.textToSpeech) {
                setIsSpeaking(true);
                SpeechUtils.speak(aiResponse, {
                  onEnd: () => setIsSpeaking(false)
                });
              }
            });
          }, 100);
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

  const stopVoiceMessage = () => {
    if (recognitionRef) {
      recognitionRef.stop();
    }
    setIsListening(false);
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      SpeechUtils.stop();
      setIsSpeaking(false);
    }
  };

  return (
    <>
      {/* Botón flotante del Ajolote - ESQUINA INFERIOR DERECHA */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 md:bottom-6 right-6 w-20 h-20 bg-gradient-to-br from-pink-400 via-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform"
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Hablar con ${axolotlName}`}
            style={{
              boxShadow: '0 8px 32px rgba(168, 85, 247, 0.4), 0 0 0 0 rgba(236, 72, 153, 0.4)',
              animation: 'pulse-glow 2s ease-in-out infinite'
            }}
          >
            <AxolotlMascot 
              mood="happy" 
              className="w-16 h-16" 
              color={user.avatar?.color || 'pink'}
              accessory={user.avatar?.accessory || 'none'}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Ventana del chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50, y: 50 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              x: 0, 
              y: 0,
              height: isMinimized ? 'auto' : '600px'
            }}
            exit={{ opacity: 0, scale: 0.8, x: 50, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 md:bottom-6 right-6 w-[95vw] sm:w-96 bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{ maxHeight: isMinimized ? '80px' : '600px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  animate={{ rotate: isTyping ? [0, 5, -5, 0] : 0 }}
                  transition={{ duration: 0.5, repeat: isTyping ? Infinity : 0 }}
                >
                  <AxolotlMascot 
                    mood={isTyping ? 'thinking' : 'happy'} 
                    className="w-10 h-10"
                    color={user.avatar?.color || 'pink'}
                  />
                </motion.div>
                <div className="text-white">
                  <h3 className="text-lg font-bold">{axolotlName}</h3>
                  <p className="text-xs opacity-90">
                    {isTyping ? 'Escribiendo...' : isSpeaking ? 'Hablando...' : 'Tu mejor amigo 🦎💕'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {isSpeaking && (
                  <button
                    onClick={toggleSpeech}
                    className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                    aria-label="Detener voz"
                  >
                    <VolumeX className="w-5 h-5" />
                  </button>
                )}
                
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label={isMinimized ? "Expandir" : "Minimizar"}
                >
                  {isMinimized ? <Maximize2 className="w-5 h-5" /> : <Minimize2 className="w-5 h-5" />}
                </button>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="Cerrar chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50" style={{ height: '420px' }}>
                  <AnimatePresence>
                    {messages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`flex items-start gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-md ${
                          message.role === 'user' ? 'bg-purple-500' : 'bg-white'
                        }`}>
                          {message.role === 'user' ? (
                            <span className="text-white text-lg font-bold">{user.name?.[0]?.toUpperCase()}</span>
                          ) : (
                            <AxolotlMascot mood="default" className="w-9 h-9" color={user.avatar?.color || 'pink'} />
                          )}
                        </div>
                        <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm ${
                          message.role === 'user'
                            ? 'bg-purple-500 text-white'
                            : 'bg-white text-gray-800 border-2 border-pink-200'
                        }`}>
                          <p className="text-sm sm:text-base whitespace-pre-line leading-relaxed">{message.content}</p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                        <AxolotlMascot mood="thinking" className="w-9 h-9" color={user.avatar?.color || 'pink'} />
                      </div>
                      <div className="bg-white p-4 rounded-2xl shadow-sm border-2 border-pink-200">
                        <div className="flex gap-2">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ y: [0, -8, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.15
                              }}
                              className="w-2.5 h-2.5 bg-pink-500 rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-4 bg-white border-t-2 border-purple-200">
                  {isListening && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-3 text-center"
                    >
                      <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full border-2 border-green-500">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          🎤
                        </motion.div>
                        <span className="font-bold">Te escucho...</span>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex gap-2">
                    <Input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder={`Háblale a ${axolotlName}...`}
                      className="flex-1 text-base sm:text-lg p-4 sm:p-6 rounded-xl border-2 border-purple-300 focus:border-purple-500"
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      disabled={isListening || isTyping}
                    />
                    
                    <Button
                      onClick={isListening ? stopVoiceMessage : startVoiceMessage}
                      variant={isListening ? 'destructive' : 'outline'}
                      size="lg"
                      className={`px-4 transition-all ${isListening ? 'mic-listening' : ''}`}
                      aria-label={isListening ? 'Dejar de escuchar' : 'Hablar'}
                      disabled={isTyping}
                    >
                      {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                    </Button>

                    <Button
                      onClick={handleSendMessage}
                      size="lg"
                      disabled={isTyping || isListening || !inputMessage.trim()}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 sm:px-6"
                      aria-label="Enviar mensaje"
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>

                  <p className="text-xs text-gray-500 mt-2 text-center">
                    💕 Escribe o habla. {axolotlName} siempre te escucha
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 8px 32px rgba(168, 85, 247, 0.4), 0 0 0 0 rgba(236, 72, 153, 0.4);
          }
          50% {
            box-shadow: 0 8px 32px rgba(168, 85, 247, 0.6), 0 0 0 10px rgba(236, 72, 153, 0);
          }
        }
      `}</style>
    </>
  );
};

export default FloatingAIChat;