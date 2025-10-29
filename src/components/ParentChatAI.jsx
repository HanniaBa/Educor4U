import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';
import { Input } from '@/components/ui/input';
import { Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import AxolotlMascot from '@/components/AxolotlMascot';

const ParentChatAI = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Obtener datos de interacción del chat del niño
    const chatHistory = JSON.parse(localStorage.getItem(`chat_history_${user.id}`) || '[]');
    const totalChatMessages = chatHistory.filter(msg => msg.role === 'user').length;
    
    // Analizar temas de conversación
    let emotionalTopics = 0;
    let educationalTopics = 0;
    let casualConversations = 0;
    let concerningTopics = [];
    
    const emotionalKeywords = ['triste', 'feliz', 'enojado', 'miedo', 'preocupado', 'nervioso', 'siento', 'llorar', 'solo', 'aburrido'];
    const educationalKeywords = ['tarea', 'explicar', 'cómo se', 'qué es', 'ayuda', 'duda', 'matemáticas', 'español', 'examen'];
    const concerningKeywords = ['muy triste', 'no puedo', 'odio', 'nunca puedo', 'siempre fallo', 'no sirvo'];
    
    chatHistory.forEach(msg => {
      if (msg.role === 'user') {
        const lowerContent = msg.content.toLowerCase();
        
        if (emotionalKeywords.some(k => lowerContent.includes(k))) emotionalTopics++;
        if (educationalKeywords.some(k => lowerContent.includes(k))) educationalTopics++;
        if (!emotionalKeywords.some(k => lowerContent.includes(k)) && 
            !educationalKeywords.some(k => lowerContent.includes(k))) casualConversations++;
        
        // Detectar temas preocupantes
        if (concerningKeywords.some(k => lowerContent.includes(k))) {
          concerningTopics.push({
            message: msg.content,
            timestamp: msg.timestamp || Date.now()
          });
        }
      }
    });

    const lastInteraction = chatHistory.length > 0 && chatHistory[chatHistory.length - 1].timestamp
      ? new Date(chatHistory[chatHistory.length - 1].timestamp).toLocaleString('es-MX', { 
          day: '2-digit', 
          month: 'short', 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      : 'Nunca';

    const today = new Date().toDateString();
    const dailyData = JSON.parse(localStorage.getItem(`daily_activity_${user.id}_${today}`) || '{}');

    let welcomeMessage = `¡Hola! Soy el asistente educativo para padres de **${user.name}** 🦎💙\n\n`;
    
    // Sección de interacción con chat IA
    welcomeMessage += `📊 INTERACCIÓN CON CHAT IA (${user.avatar?.name || 'Ajolote'}):**\n\n`;
    welcomeMessage += `💬 Total de conversaciones: ${totalChatMessages} mensajes\n`;
    welcomeMessage += `📚 Consultas educativas: ${educationalTopics}\n`;
    welcomeMessage += `💭 Temas emocionales: ${emotionalTopics}\n`;
    welcomeMessage += `🗨️ Charlas casuales: ${casualConversations}\n`;
    welcomeMessage += `🕐 Última interacción: ${lastInteraction}\n\n`;

    // Alertas si hay temas preocupantes
    if (concerningTopics.length > 0) {
      welcomeMessage += `⚠️ **ALERTA:** ${user.name} ha expresado ${concerningTopics.length} vez/veces sentimientos preocupantes en el chat. Considera revisar estas conversaciones y brindar apoyo adicional.\n\n`;
    }

    // Actividad del día
    welcomeMessage += `📈 ACTIVIDAD DEL DÍA:\n\n`;
    welcomeMessage += `⏰ Tiempo de uso: ${dailyData.timeSpent || 0} minutos\n`;
    welcomeMessage += `✅ Actividades completadas: ${dailyData.activitiesCompleted || 0}\n`;
    welcomeMessage += `📝 Preguntas respondidas: ${dailyData.questionsAnswered || 0}\n`;
    welcomeMessage += `🎯 Precisión: ${dailyData.questionsAnswered > 0 ? Math.round((dailyData.correctAnswers / dailyData.questionsAnswered) * 100) : 0}%\n\n`;

    welcomeMessage += `💡 **PUEDO AYUDARTE CON:**\n\n`;
    welcomeMessage += `• Análisis detallado de las conversaciones del chat\n`;
    welcomeMessage += `• Interpretación de patrones emocionales\n`;
    welcomeMessage += `• Consejos pedagógicos personalizados\n`;
    welcomeMessage += `• Estrategias para apoyar a ${user.name}\n`;
    welcomeMessage += `• Recomendaciones según su progreso\n\n`;
    welcomeMessage += `¿En qué puedo ayudarte hoy?`;

    setMessages([{
      role: 'assistant',
      content: welcomeMessage
    }]);
  }, [user.name, user.id, user.avatar?.name]);

  const generateAIResponse = async (userMessage) => {
    const totalLevels = Object.values(user.progress || {}).reduce((acc, subject) => acc + Object.keys(subject).length, 0);
    const totalPoints = Object.values(user.progress || {}).reduce((acc, subject) => {
      return acc + Object.values(subject).reduce((sAcc, level) => sAcc + (level.score || 0), 0);
    }, 0);

    const today = new Date().toDateString();
    const dailyData = JSON.parse(localStorage.getItem(`daily_activity_${user.id}_${today}`) || '{}');
    const chatHistory = JSON.parse(localStorage.getItem(`chat_history_${user.id}`) || '[]');
    
    // Obtener los últimos 5 mensajes del chat del niño
    const recentChats = chatHistory.slice(-5).map(msg => 
      `${msg.role === 'user' ? user.name : user.avatar?.name || 'Ajolote'}: ${msg.content}`
    ).join('\n');

    const parentContext = `
PERFIL DEL ESTUDIANTE:
- Nombre: ${user.name}
- Edad: ${user.age} años
- Grado: ${user.grade}
- Materia favorita: ${user.favoriteSubject}
- Estilo de aprendizaje: ${user.learningStyle}
- Motivación principal: ${user.motivation}
- Hobbies: ${user.hobby}

PROGRESO ACADÉMICO:
- Niveles completados: ${totalLevels}
- Puntos totales acumulados: ${totalPoints}
- Monedas ganadas: ${user.coins || 0}
- Racha de estudio: ${user.streak || 0} días consecutivos

ACTIVIDAD DEL DÍA (${today}):
- Tiempo de uso: ${dailyData.timeSpent || 0} minutos
- Actividades completadas: ${dailyData.activitiesCompleted || 0}
- Preguntas respondidas: ${dailyData.questionsAnswered || 0}
- Respuestas correctas: ${dailyData.correctAnswers || 0}
- Precisión: ${dailyData.questionsAnswered > 0 ? Math.round((dailyData.correctAnswers / dailyData.questionsAnswered) * 100) : 0}%

INTERACCIÓN CON CHAT IA:
- Total de mensajes enviados al ajolote: ${chatHistory.filter(m => m.role === 'user').length}
- Conversaciones recientes (últimas 5):
${recentChats || 'No hay conversaciones recientes'}

ANÁLISIS DE TEMAS:
${chatHistory.length > 0 ? `El niño ha usado el chat ${chatHistory.length} veces. Analiza los temas recientes para identificar patrones emocionales, áreas de dificultad académica o necesidades de apoyo.` : 'Aún no ha usado el chat IA.'}

PREGUNTA DEL PADRE/TUTOR:
${userMessage}

INSTRUCCIONES PARA TU RESPUESTA:
1. Si pregunta sobre el chat: Analiza las conversaciones recientes y da insights
2. Si pregunta sobre emociones: Interpreta patrones y da consejos empáticos
3. Si pregunta sobre académico: Usa datos de progreso y precisión
4. Si pregunta consejos: Da estrategias pedagógicas adaptadas a ${user.age} años
5. Si detectas señales preocupantes en el chat: Sugiere gentilmente buscar apoyo profesional
6. Siempre sé profesional, empático y orientado a soluciones
7. Máximo 350 palabras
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
              content: `Eres un asistente educativo especializado en ayudar a padres y tutores a entender y apoyar el progreso académico Y emocional de sus hijos. Respondes en español de manera amigable, profesional y motivadora.

TUS CAPACIDADES ESPECIALES:
- Analizas las conversaciones del niño con el chat IA para identificar patrones
- Detectas señales emocionales (tristeza, frustración, ansiedad)
- Relacionas el estado emocional con el rendimiento académico
- Das consejos prácticos basados en pedagogía moderna
- Sugieres estrategias de apoyo emocional cuando es necesario
- Siempre eres positivo pero honesto

SI DETECTAS SEÑALES PREOCUPANTES (depresión, ansiedad severa, etc.):
- Menciona gentilmente que podría ser útil hablar con un profesional
- No alarmes, pero sé honesto sobre la importancia del apoyo
- Sugiere recursos o pasos siguientes

FORMATO DE RESPUESTA:
- Usa formato markdown para organizar información (** para negrita)
- Divide en secciones claras
- Bullets points para listas
- Empático pero profesional`
            },
            {
              role: 'user',
              content: parentContext
            }
          ]
        })
      });

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Error al obtener respuesta de IA:', error);
      return 'Lo siento, hubo un problema al procesar tu pregunta. Por favor, intenta de nuevo en un momento.';
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      role: 'user',
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    const aiResponse = await generateAIResponse(inputMessage);

    setIsTyping(false);
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: aiResponse
    }]);
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg flex flex-col h-[600px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-t-2xl flex items-center gap-3">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <AxolotlMascot mood="happy" className="w-10 h-10" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Asistente para Padres</h3>
          <p className="text-sm opacity-90">Análisis de {user.name}</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-start gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                message.role === 'user' ? 'bg-purple-500' : 'bg-white'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-6 h-6 text-white" />
                ) : (
                  <AxolotlMascot mood="default" className="w-9 h-9" />
                )}
              </div>
              <div className={`max-w-[75%] p-4 rounded-2xl ${
                message.role === 'user' 
                  ? 'bg-purple-100 text-purple-900' 
                  : 'bg-pink-50 text-gray-800'
              }`}>
<div className="prose prose-pink max-w-none">
  <ReactMarkdown>{message.content}</ReactMarkdown>
</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
              <AxolotlMascot mood="thinking" className="w-9 h-9" />
            </div>
            <div className="bg-pink-50 p-4 rounded-2xl">
              <div className="flex gap-2">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                  className="w-2 h-2 bg-pink-500 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  className="w-2 h-2 bg-pink-500 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                  className="w-2 h-2 bg-pink-500 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Escribe tu pregunta..."
            className="flex-1 text-lg p-6 rounded-xl"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <Button 
            onClick={handleSendMessage} 
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          💡 Pregunta sobre progreso, emociones o interacciones del chat
        </p>
      </div>
    </div>
  );
};

export default ParentChatAI;