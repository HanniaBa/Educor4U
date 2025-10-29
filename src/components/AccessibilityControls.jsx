import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Mic, Eye, Type, Minimize2, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';

const AccessibilityControls = ({ user, onUpdateUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const [settings, setSettings] = useState(user.accessibilitySettings || {
    textToSpeech: false,
    speechToText: false,
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    visualCaptions: false
  });

  // Escuchar evento desde el menú de usuario
  useEffect(() => {
    const handleOpenPanel = () => setIsOpen(true);
    window.addEventListener('openAccessibilityPanel', handleOpenPanel);
    return () => window.removeEventListener('openAccessibilityPanel', handleOpenPanel);
  }, []);

  const toggleSetting = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    
    const updatedUser = { ...user, accessibilitySettings: newSettings };
    onUpdateUser(updatedUser);

    if (key === 'highContrast') {
      document.documentElement.classList.toggle('high-contrast', newSettings.highContrast);
    }
    if (key === 'largeText') {
      document.documentElement.classList.toggle('large-text', newSettings.largeText);
    }
    if (key === 'reducedMotion') {
      document.documentElement.classList.toggle('reduced-motion', newSettings.reducedMotion);
    }

    toast({
      title: "Configuración actualizada ✅",
      description: `${getSettingLabel(key)} ${newSettings[key] ? 'activado' : 'desactivado'}`,
    });
  };

  const getSettingLabel = (key) => {
    const labels = {
      textToSpeech: 'Leer en voz alta',
      speechToText: 'Responder por voz',
      highContrast: 'Alto contraste',
      largeText: 'Texto grande',
      reducedMotion: 'Menos movimiento',
      visualCaptions: 'Subtítulos visuales'
    };
    return labels[key];
  };

  useEffect(() => {
    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    }
    if (settings.largeText) {
      document.documentElement.classList.add('large-text');
    }
    if (settings.reducedMotion) {
      document.documentElement.classList.add('reduced-motion');
    }
  }, []);

  const settingsOptions = [
    {
      key: 'textToSpeech',
      icon: settings.textToSpeech ? Volume2 : VolumeX,
      label: 'Leer en voz alta',
      description: 'La app lee las preguntas y respuestas',
      color: 'blue'
    },
    {
      key: 'speechToText',
      icon: Mic,
      label: 'Responder por voz',
      description: 'Puedes responder hablando',
      color: 'green'
    },
    {
      key: 'highContrast',
      icon: Eye,
      label: 'Alto contraste',
      description: 'Colores más marcados y visibles',
      color: 'yellow'
    },
    {
      key: 'largeText',
      icon: Type,
      label: 'Texto grande',
      description: 'Letras más grandes y fáciles de leer',
      color: 'purple'
    },
    {
      key: 'reducedMotion',
      icon: Minimize2,
      label: 'Menos movimiento',
      description: 'Reduce animaciones y efectos',
      color: 'pink'
    },
    {
      key: 'visualCaptions',
      icon: Eye,
      label: 'Subtítulos visuales',
      description: 'Muestra texto de todo el audio',
      color: 'indigo'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          />

            {/* Panel de accesibilidad - ANCLADO ARRIBA A LA DERECHA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed top-24 right-4 bg-white rounded-3xl shadow-2xl p-6 w-[90vw] sm:w-96 z-50 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
                <Settings className="w-7 h-7" />
                Accesibilidad
              </h3>
                            <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 text-2xl font-bold"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {settingsOptions.map((option) => {
                const Icon = option.icon;
                const isActive = settings[option.key];
                
                return (
                  <motion.button
                    key={option.key}
                    onClick={() => toggleSetting(option.key)}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl transition-all border-2 ${
                      isActive 
                        ? `bg-${option.color}-100 border-${option.color}-500` 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive 
                        ? option.color === 'blue' ? 'bg-blue-500' :
                          option.color === 'green' ? 'bg-green-500' :
                          option.color === 'yellow' ? 'bg-yellow-500' :
                          option.color === 'purple' ? 'bg-purple-500' :
                          option.color === 'pink' ? 'bg-pink-500' :
                          'bg-indigo-500'
                        : 'bg-gray-300'
                    }`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-gray-800">{option.label}</span>
                        <div className={`w-12 h-6 rounded-full relative transition-colors ${
                          isActive 
                            ? option.color === 'blue' ? 'bg-blue-500' :
                              option.color === 'green' ? 'bg-green-500' :
                              option.color === 'yellow' ? 'bg-yellow-500' :
                              option.color === 'purple' ? 'bg-purple-500' :
                              option.color === 'pink' ? 'bg-pink-500' :
                              'bg-indigo-500'
                            : 'bg-gray-300'
                        }`}>
                          <motion.div
                            className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-md"
                            animate={{ x: isActive ? 24 : 2 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{option.description}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
              <p className="text-sm text-gray-700 text-center">
                💡 Estos ajustes te ayudan a aprender de la manera que mejor te funcione
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AccessibilityControls;