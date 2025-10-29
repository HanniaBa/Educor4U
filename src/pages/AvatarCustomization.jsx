import React, { useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Navbar from '@/components/Navbar';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Paintbrush, Crown, Heart, User } from 'lucide-react';
import { motion } from 'framer-motion';
import AxolotlMascot from '@/components/AxolotlMascot';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const AvatarCustomization = ({ user, onUpdateUser }) => {
  const { toast } = useToast();
  const [selectedColor, setSelectedColor] = useState(user.avatar?.color || 'pink');
  const [selectedAccessory, setSelectedAccessory] = useState(user.avatar?.accessory || 'none');
  const [axolotlName, setAxolotlName] = useState(user.avatar?.name || '');
  const fileInputRef = useRef(null);

  // Colores y accesorios disponibles
  const colors = [
    { name: 'pink', hex: '#FBCFE8', label: 'Rosa', cost: 0 },
    { name: 'blue', hex: '#BFDBFE', label: 'Azul', cost: 50 },
    { name: 'green', hex: '#A7F3D0', label: 'Verde', cost: 50 },
    { name: 'yellow', hex: '#FDE68A', label: 'Amarillo', cost: 75 },
    { name: 'purple', hex: '#DDD6FE', label: 'Morado', cost: 75 },
    { name: 'orange', hex: '#FED7AA', label: 'Naranja', cost: 100 },
  ];

  const accessories = [
    { name: 'none', label: 'Sin accesorio', icon: '✨', cost: 0 },
    { name: 'crown', label: 'Corona', icon: '👑', cost: 100 },
    { name: 'bow', label: 'Moño', icon: '🎀', cost: 75 },
    { name: 'hat', label: 'Sombrero Mágico', icon: '🎩', cost: 150 },
    { name: 'glasses', label: 'Lentes', icon: '🕶️', cost: 80 },
    { name: 'flower', label: 'Flor', icon: '🌸', cost: 60 },
    { name: 'headphones', label: 'Audífonos', icon: '🎧', cost: 120 },
    { name: 'party_hat', label: 'Gorro de Fiesta', icon: '🎉', cost: 90 },
    { name: 'scarf', label: 'Bufanda', icon: '🧣', cost: 70 },
  ];

  // Guardar personalización
  const handleSave = () => {
    if (!axolotlName.trim()) {
      toast({
        title: '¡Espera! 🤔',
        description: 'Por favor escribe un nombre para tu ajolote',
        variant: 'destructive',
      });
      return;
    }

    const selectedColorData = colors.find(c => c.name === selectedColor);
    const selectedAccessoryData = accessories.find(a => a.name === selectedAccessory);

    let totalCost = 0;
    if (user.avatar?.color !== selectedColor) totalCost += selectedColorData.cost;
    if (user.avatar?.accessory !== selectedAccessory) totalCost += selectedAccessoryData.cost;

    if (totalCost > (user.coins || 0)) {
      toast({
        title: '¡Monedas insuficientes! 😥',
        description: `Necesitas ${totalCost} monedas en total. Te faltan ${totalCost - (user.coins || 0)} monedas.`,
        variant: 'destructive',
      });
      return;
    }

    const updatedUser = { ...user };
    updatedUser.coins = (user.coins || 0) - totalCost;
    updatedUser.avatar = {
      color: selectedColor,
      accessory: selectedAccessory,
      name: axolotlName.trim(),
    };

    // 🔧 CORRECCIÓN: Guardar directamente en localStorage
    const users = JSON.parse(localStorage.getItem('educor4u_users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex > -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('educor4u_users', JSON.stringify(users));
    }
    localStorage.setItem('educor4u_user', JSON.stringify(updatedUser));
    // 🔧 FIN DE LA CORRECCIÓN


    onUpdateUser(updatedUser);

    toast({
      title: '¡Avatar actualizado! ✨',
      description:
        totalCost > 0
          ? `${axolotlName} tiene un nuevo look. Gastaste ${totalCost} monedas.`
          : `${axolotlName} está listo para la aventura.`,
    });
  };

  // Cambiar color o accesorio
  const handleSelectColor = color => setSelectedColor(color.name);
  const handleSelectAccessory = accessory => setSelectedAccessory(accessory.name);

  const getItemStatus = (item, type) => {
    const userItem = type === 'color' ? user.avatar?.color : user.avatar?.accessory;
    const isOwned = userItem === item.name;
    const isFree = item.cost === 0;
    const canAfford = (user.coins || 0) >= item.cost;
    return { isOwned, isFree, canAfford };
  };

  // Cambiar foto de perfil
  const handleChangeProfilePhoto = e => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedUser = { ...user, profilePhoto: reader.result };
        onUpdateUser(updatedUser);
        toast({
          title: '¡Foto actualizada! 📸',
          description: 'Tu nueva foto de perfil se guardó correctamente.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <Helmet>
        <title>Personalizar Avatar - EduCor4U</title>
      </Helmet>

      <div className="min-h-screen pb-20">
        <Navbar user={user} onLogout={() => {}} />

        <div className="container mx-auto px-4 pt-24 text-center space-y-6">
          {/* 🔹 Foto de perfil */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg mb-6 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-purple-800 flex items-center gap-2 justify-center">
              <User className="w-6 h-6" />
              Foto de Perfil
            </h2>

            <div className="flex flex-col items-center gap-4">
              <Avatar className="h-32 w-32">
                <AvatarImage
                  src={
                    user.profilePhoto ||
                    `https://api.dicebear.com/7.x/bottts/svg?seed=${user.username}`
                  }
                  className="object-cover"
                />
                <AvatarFallback>{user.name?.[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>

              {/* Botón para cambiar la foto */}
              <Button
                onClick={() => fileInputRef.current.click()}
                className="bg-purple-600 hover:bg-purple-700 rounded-full text-white px-6 py-2 shadow-md"
              >
                Cambiar foto de perfil
              </Button>

              {/* Input oculto */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleChangeProfilePhoto}
              />
            </div>
          </div>

          {/* 🎨 Personalización del Ajolote */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-purple-700 mb-2 flex items-center justify-center gap-3">
              <Paintbrush className="w-10 h-10" />
              Personaliza tu Ajolote
            </h1>
            <p className="text-lg text-gray-600 mb-8">¡Haz que tu ajolote sea único! 🎨</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
            {/* Vista previa */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-12 shadow-xl sticky top-24"
            >
              <div className="bg-white/50 backdrop-blur-sm rounded-full aspect-square flex items-center justify-center p-8 shadow-inner mb-6">
                <AxolotlMascot
                  color={selectedColor}
                  accessory={selectedAccessory}
                  mood="happy"
                  className="w-full h-full"
                />
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-purple-700">
                  {axolotlName || 'Tu Ajolote'}
                </p>
                <p className="text-lg text-gray-600">
                  {colors.find(c => c.name === selectedColor)?.label || 'Rosa'}
                </p>
                <p className="text-md text-gray-500">
                  {accessories.find(a => a.name === selectedAccessory)?.label || 'Sin accesorio'}
                </p>
              </div>
            </motion.div>

            {/* Configuración del ajolote */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Nombre */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-6 h-6 text-pink-600" />
                  <h2 className="text-2xl font-bold text-purple-800">Nombre de tu Ajolote</h2>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="axolotlName" className="text-left block text-gray-700">
                    ¿Cómo se va a llamar tu compañero?
                  </Label>
                  <Input
                    id="axolotlName"
                    type="text"
                    value={axolotlName}
                    onChange={e => setAxolotlName(e.target.value)}
                    placeholder="Ejemplo: Rosita, Pinky, Coral, Océano..."
                    className="text-xl p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                    maxLength={20}
                  />
                  <p className="text-sm text-gray-500 text-left">
                    Este nombre aparecerá en toda la app 💕 (máximo 20 caracteres)
                  </p>
                </div>
              </div>

              {/* Colores y accesorios (igual que antes) */}
              {/* --- Colores --- */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Paintbrush className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-purple-800">Colores</h2>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {colors.map(color => {
                    const { isOwned, isFree, canAfford } = getItemStatus(color, 'color');
                    return (
                      <button
                        key={color.name}
                        onClick={() => handleSelectColor(color)}
                        disabled={!isFree && !isOwned && !canAfford}
                        className={`relative group transition-all duration-300 ${
                          selectedColor === color.name ? 'scale-110' : 'hover:scale-105'
                        } ${!isFree && !isOwned && !canAfford ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <div
                          className={`w-full aspect-square rounded-2xl border-4 transition-all ${
                            selectedColor === color.name
                              ? 'border-purple-500 shadow-lg'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        >
                          {selectedColor === color.name && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute inset-0 flex items-center justify-center"
                            >
                              <span className="text-4xl">✓</span>
                            </motion.div>
                          )}
{isOwned && selectedColor !== color.name && (
                          <div className="absolute top-1 right-1 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                            ✓
                          </div>
                        )}
                      </div>
                        <p className="mt-2 font-semibold text-sm text-gray-700">{color.label}</p>
                      {color.cost > 0 && !isOwned && (
                        <div className={`flex items-center justify-center gap-1 mt-1 ${
                          canAfford ? 'text-gray-600' : 'text-red-500'
                        }`}>
                          <span className="text-xs font-bold">{color.cost}</span>
                          <span className="text-xs">🪙</span>
                        </div>
                      )}
                      {isFree && (
                        <p className="text-xs text-green-600 font-semibold mt-1">¡Gratis!</p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

              {/* --- Accesorios --- */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold text-purple-800">Accesorios</h2>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {accessories.map(accessory => {
                    const { isOwned, isFree, canAfford } = getItemStatus(accessory, 'accessory');
                    return (
                      <button
                        key={accessory.name}
                        onClick={() => handleSelectAccessory(accessory)}
                        disabled={!isFree && !isOwned && !canAfford}
                        className={`relative p-4 rounded-2xl border-2 transition-all duration-300 ${
                          selectedAccessory === accessory.name
                            ? 'border-purple-500 bg-purple-50 scale-105 shadow-lg'
                            : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                            } ${!isFree && !isOwned && !canAfford ? 'opacity-50 cursor-not-allowed' : ''}`}

                      >
                        <div className="text-4xl mb-2">{accessory.icon}</div>
                        <p className="text-xs font-semibold text-gray-700">{accessory.label}</p>
                          {accessory.cost > 0 && !isOwned && (
                        <div className={`flex items-center justify-center gap-1 mt-1 ${
                          canAfford ? 'text-gray-600' : 'text-red-500'
                        }`}>
                          <span className="text-xs font-bold">{accessory.cost}</span>
                          <span className="text-xs">🪙</span>
                        </div>
                      )}
                      {isFree && (
                        <p className="text-xs text-green-600 font-semibold mt-1">¡Gratis!</p>
                      )}
                      {isOwned && selectedAccessory !== accessory.name && (
                        <div className="absolute top-1 right-1 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                          ✓
                        </div>
                      )}
                      {selectedAccessory === accessory.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center"
                        >
                          ✓
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

              {/* Saldo y guardar */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg space-y-4">
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl">
                  <span className="text-lg font-semibold text-gray-700">Tu saldo:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl">🪙</span>
                    <span className="text-2xl font-bold text-yellow-600">{user.coins || 0}</span>
                  </div>
                </div>

                <Button
                  onClick={handleSave}
                  size="lg"
                  className="w-full text-xl p-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 shadow-lg"
                >
                  💾 Guardar Cambios
                </Button>
                <p className="text-sm text-gray-500 text-center">
                Solo pagas por los items nuevos que no tengas
              </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AvatarCustomization;
