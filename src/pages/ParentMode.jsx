import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { Shield, Lock, Key, Edit, MessageCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { subjects } from '@/data/subjects';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DailyActivitySummary from '@/components/DailyActivitySummary';
import ParentChatAI from '@/components/ParentChatAI';

const ParentMode = ({ user, onLogout }) => {
  const [locked, setLocked] = useState(true);
  const [pin, setPin] = useState('');
  const [parentPin, setParentPin] = useState(null);
  const [isSettingPin, setIsSettingPin] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedPin = localStorage.getItem(`parent_pin_${user.id}`);
    if (storedPin) {
      setParentPin(storedPin);
    } else {
      setIsSettingPin(true);
    }
  }, [user.id]);

  const handleUnlock = () => {
    if (pin === parentPin) {
      setLocked(false);
      setPin('');
    } else {
      toast({
        title: "PIN incorrecto",
        description: "Inténtalo de nuevo.",
        variant: "destructive"
      });
      setPin('');
    }
  };

  const handleSetPin = () => {
    if (pin.length === 4 && /^\d+$/.test(pin)) {
      localStorage.setItem(`parent_pin_${user.id}`, pin);
      setParentPin(pin);
      setIsSettingPin(false);
      setLocked(false);
      setPin('');
      toast({
        title: "¡PIN establecido!",
        description: "Has protegido el modo padres.",
      });
    } else {
      toast({
        title: "PIN inválido",
        description: "El PIN debe tener 4 números.",
        variant: "destructive"
      });
    }
  };

  if (locked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center bg-white/80 backdrop-blur-sm p-12 rounded-2xl shadow-lg w-full max-w-md">
          {isSettingPin ? (
            <>
              <Key className="w-16 h-16 mx-auto text-purple-500 mb-4" />
              <h1 className="text-2xl font-bold mb-4">Establece tu PIN de Padres</h1>
              <p className="mb-6 text-gray-600">Crea un PIN de 4 dígitos para proteger esta sección.</p>
              <div className="flex justify-center gap-4">
                <Input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Nuevo PIN de 4 dígitos"
                  maxLength="4"
                  className="text-center text-2xl w-56 p-6"
                  onKeyPress={(e) => e.key === 'Enter' && handleSetPin()}
                />
                <Button onClick={handleSetPin} size="lg">Guardar</Button>
              </div>
            </>
          ) : (
            <>
              <Lock className="w-16 h-16 mx-auto text-purple-500 mb-4" />
              <h1 className="text-2xl font-bold mb-4">Modo Padres Protegido</h1>
              <p className="mb-6 text-gray-600">Ingresa el PIN para continuar.</p>
              <div className="flex justify-center gap-4">
                <Input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="PIN de 4 dígitos"
                  maxLength="4"
                  className="text-center text-2xl w-48 p-6"
                  onKeyPress={(e) => e.key === 'Enter' && handleUnlock()}
                />
                <Button onClick={handleUnlock} size="lg">Desbloquear</Button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Modo Padres - EduCor4U</title>
      </Helmet>
      
      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={onLogout} />
        <div className="container mx-auto px-4 pt-24">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-purple-700 mb-2">Panel de Padres 🛡️</h1>
              <p className="text-xl text-gray-600">Seguimiento de <span className="font-bold">{user.name}</span></p>
            </div>
            <Button onClick={() => { setIsSettingPin(true); setLocked(true); }} variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Cambiar PIN
            </Button>
          </div>

          <Tabs defaultValue="progress" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="progress" className="text-lg">📊 Progreso</TabsTrigger>
              <TabsTrigger value="daily" className="text-lg">📅 Resumen Diario</TabsTrigger>
              <TabsTrigger value="chat" className="text-lg">💬 Asistente IA</TabsTrigger>
            </TabsList>

            <TabsContent value="progress">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                <h2 className="text-2xl font-bold text-purple-800 mb-6">Desempeño por Materia</h2>
                <div className="space-y-6">
                  {subjects.map(subject => {
                    const subjectProgress = user.progress?.[subject.id] || {};
                    const completedInSubject = Object.keys(subjectProgress).length;
                    const totalInSubject = subject.levels.length;
                    const percentage = totalInSubject > 0 ? (completedInSubject / totalInSubject) * 100 : 0;
                    const totalPoints = Object.values(subjectProgress).reduce((acc, level) => acc + (level.score || 0), 0);

                    return (
                      <div key={subject.id} className="p-4 border rounded-xl bg-white/50">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-3xl">{subject.emoji}</span>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800">{subject.name}</h3>
                            <p className="text-sm text-gray-500">{totalPoints} puntos acumulados</p>
                          </div>
                          <span className="ml-auto font-semibold text-gray-600">{completedInSubject}/{totalInSubject} niveles</span>
                        </div>
                        <ProgressBar value={percentage} indicatorClassName={subject.colorStyles.progressIndicator} className="h-3" />
                      </div>
                    )
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="daily">
              <DailyActivitySummary user={user} />
            </TabsContent>

            <TabsContent value="chat">
              <ParentChatAI user={user} />
            </TabsContent>
          </Tabs>

          <Button onClick={() => setLocked(true)} variant="destructive" className="mt-8">
            <Lock className="w-4 h-4 mr-2" />
            Bloquear Panel
          </Button>
        </div>
      </div>
    </>
  );
};

export default ParentMode;