import React, { useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, BarChart3, Star, User, LogOut, Settings, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Navbar = ({ user, onLogout, onUpdateUser }) => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleProfilePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedUser = { ...user, profilePhoto: reader.result };
        onUpdateUser(updatedUser);
      };
      reader.readAsDataURL(file);
    }
  };

  const navItems = [
    { to: '/home', icon: Home, label: 'Inicio' },
    { to: '/progress', icon: BarChart3, label: 'Progreso' },
    { to: '/daily-challenge', icon: Star, label: 'Reto Diario' },
    { to: '/parent-mode', icon: Shield, label: 'Padres' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* 🔹 Logo personalizado */}
          <NavLink to="/home" className="flex items-center gap-2">
            <img 
              src="/logo-educor4u.png" 
              alt="Logo EduCor4U" 
              className="w-12 h-12 object-contain rounded-full"
            />
            <span className="text-2xl font-bold text-purple-700">EduCor4U</span>
          </NavLink>

          {/* 🔹 Navegación desktop */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-colors ${
                    isActive
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>

          {/* 🔹 Menú de usuario */}
          <div className="flex items-center gap-4">
            {/* Monedas */}
            <div className="flex items-center gap-2">
              <div className="text-2xl">🪙</div>
              <span className="font-bold text-lg text-yellow-600">{user.coins || 0}</span>
            </div>
            
            {/* Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-12 w-12 rounded-full p-0">
                  <Avatar className="h-12 w-12">
                    {user.profilePhoto ? (
                      <AvatarImage src={user.profilePhoto} alt="Foto de perfil" className="object-cover scale-1100" />
                    ) : (
                      <>
                        <AvatarFallback className="bg-purple-500 text-white text-lg font-bold">
                          <User className="w-6 h-6" />
                        </AvatarFallback>
                      </>
                    )}
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-60 mr-4" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1 text-left">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">@{user.username}</p>
                    {user.avatar?.name && (
                      <p className="text-xs leading-none text-purple-600 font-semibold mt-1">
                        🦎 {user.avatar.name}
                      </p>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={() => navigate('/avatar')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Personalizar Avatar</span>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => navigate('/progress')}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  <span>Mi Progreso</span>
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => {
                  window.dispatchEvent(new CustomEvent('openAccessibilityPanel'));
                }}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Accesibilidad</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-500 focus:text-red-500 focus:bg-red-50"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar Sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Input oculto para subir foto */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleProfilePhotoChange}
            />
          </div>
        </div>
      </div>

      {/* 🔹 Navegación móvil */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                  isActive ? 'text-purple-700' : 'text-gray-500'
                }`
              }
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
