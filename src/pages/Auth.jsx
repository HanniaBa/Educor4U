import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import AxolotlMascot from '@/components/AxolotlMascot';

const Auth = ({ onLogin }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      toast({
        title: "¡Ups! 😅",
        description: "Por favor completa todos los campos",
        variant: "destructive"
      });
      return;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      toast({
        title: "¡Ups! 😅",
        description: "Las contraseñas no coinciden",
        variant: "destructive"
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem('educor4u_users') || '[]');

    if (isLogin) {
      const user = users.find(u => u.username === formData.username && u.password === formData.password);
      
      if (user) {
        toast({
          title: `¡Bienvenido de nuevo, ${user.name || user.username}! 🎉`,
          description: "¡Vamos a seguir aprendiendo!"
        });
        onLogin(user);
        navigate('/home');
      } else {
        toast({
          title: "¡Ups! 😅",
          description: "Usuario o contraseña incorrectos",
          variant: "destructive"
        });
      }
    } else {
      const existingUser = users.find(u => u.username === formData.username);
      
      if (existingUser) {
        toast({
          title: "¡Ups! 😅",
          description: "Este nombre de usuario ya existe",
          variant: "destructive"
        });
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        username: formData.username,
        password: formData.password,
        questionnaireCompleted: false,
        coins: 0,
        progress: {},
        achievements: [],
        avatar: {
          color: 'pink',
          accessory: 'none',
          background: 'bubbles'
        },
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('educor4u_users', JSON.stringify(users));
      
      toast({
        title: "¡Cuenta creada! 🎉",
        description: "Ahora vamos a conocerte mejor"
      });
      
      onLogin(newUser);
      navigate('/questionnaire');
    }
  };

  return (
    <>
      <Helmet>
        <title>{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'} - EduCor4U</title>
        <meta name="description" content={isLogin ? 'Inicia sesión en EduCor4U' : 'Crea tu cuenta en EduCor4U'} />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mascota Ajolote Rosa */}
          <motion.div className="text-center mb-8">
            <AxolotlMascot mood="happy" className="w-32 h-32 mx-auto" />
            <p className="text-2xl font-bold text-purple-700 mt-4">
              {isLogin ? '¡Hola de nuevo!' : '¡Bienvenido!'}
            </p>
          </motion.div>

          {/* Formulario */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 card-shadow">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-lg font-semibold text-gray-700">
                  Nombre de usuario
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="text-lg p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                  placeholder="Escribe tu nombre de usuario"
                  aria-label="Nombre de usuario"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-lg font-semibold text-gray-700">
                  Contraseña
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="text-lg p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500 pr-12"
                    placeholder="Escribe tu contraseña"
                    aria-label="Contraseña"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-lg font-semibold text-gray-700">
                    Confirmar contraseña
                  </Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="text-lg p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                    placeholder="Confirma tu contraseña"
                    aria-label="Confirmar contraseña"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full text-xl py-6 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold shadow-lg"
              >
                {isLogin ? (
                  <>
                    <LogIn className="w-6 h-6 mr-2" />
                    Iniciar Sesión
                  </>
                ) : (
                  <>
                    <UserPlus className="w-6 h-6 mr-2" />
                    Crear Cuenta
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-purple-600 hover:text-purple-800 font-semibold text-lg underline"
              >
                {isLogin ? '¿No tienes cuenta? ¡Créala aquí!' : '¿Ya tienes cuenta? ¡Inicia sesión!'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Auth;