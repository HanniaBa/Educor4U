// Utilidades para Text-to-Speech y Speech-to-Text

export const SpeechUtils = {
  // Leer texto en voz alta
  speak: (text, options = {}) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Text-to-Speech no soportado en este navegador');
      return;
    }

    // Cancelar cualquier síntesis en curso
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configuración para voz de niño/a
    utterance.lang = options.lang || 'es-MX';
    utterance.rate = options.rate || 0.85; // Más lento para mejor comprensión
    utterance.pitch = options.pitch || 1.2; // Más agudo, más amigable
    utterance.volume = options.volume || 1;

    // Callbacks
    utterance.onstart = options.onStart || (() => {});
    utterance.onend = options.onEnd || (() => {});
    utterance.onerror = (event) => {
      console.error('Error en síntesis de voz:', event);
      if (options.onError) options.onError(event);
    };

    window.speechSynthesis.speak(utterance);

    return utterance;
  },

  // Detener lectura en curso
  stop: () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  },

  // Iniciar reconocimiento de voz
  startListening: (onResult, onError) => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      if (onError) {
        onError(new Error('Reconocimiento de voz no soportado'));
      }
      return null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'es-MX';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      
      if (onResult) {
        onResult(transcript, confidence);
      }
    };

    recognition.onerror = (event) => {
      console.error('Error de reconocimiento:', event.error);
      if (onError) {
        onError(event.error);
      }
    };

    recognition.onend = () => {
      // Se ejecuta cuando termina de escuchar
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Error al iniciar reconocimiento:', error);
      if (onError) onError(error);
    }

    return recognition;
  },

  // Verificar soporte
  isTextToSpeechSupported: () => {
    return 'speechSynthesis' in window;
  },

  isSpeechToTextSupported: () => {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  }
};