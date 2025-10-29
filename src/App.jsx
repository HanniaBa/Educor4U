import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { StreakUtils } from '@/utils/streakUtils';
import AccessibilityControls from '@/components/AccessibilityControls';
import FloatingAIChat from '@/components/FloatingAIChat';
import Welcome from '@/pages/Welcome';
import Auth from '@/pages/Auth';
import Questionnaire from '@/pages/Questionnaire';
import Home from '@/pages/Home';
import SubjectLevels from '@/pages/SubjectLevels';
import LevelActivity from '@/pages/LevelActivity';
import Progress from '@/pages/Progress';
import ParentMode from '@/pages/ParentMode';
import DailyChallenge from '@/pages/DailyChallenge';
import AvatarCustomization from '@/pages/AvatarCustomization';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('educor4u_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Tracking de tiempo de uso
  useEffect(() => {
    if (!user) return;

    const today = new Date().toDateString();
    const startTime = Date.now();

    const updateTimeSpent = () => {
      const dailyDataKey = `daily_activity_${user.id}_${today}`;
      const dailyData = JSON.parse(localStorage.getItem(dailyDataKey) || '{}');
      
      const timeSpentNow = Math.floor((Date.now() - startTime) / 1000 / 60);
      dailyData.timeSpent = (dailyData.timeSpent || 0) + timeSpentNow;
      
      localStorage.setItem(dailyDataKey, JSON.stringify(dailyData));
    };

    const interval = setInterval(updateTimeSpent, 60000);

    return () => {
      clearInterval(interval);
      updateTimeSpent();
    };
  }, [user]);

  // Actualizar racha al cargar la app
  useEffect(() => {
    if (user) {
      const currentStreak = StreakUtils.updateStreak(user.id);
      const bestStreak = StreakUtils.getBestStreak(user.id);
      
      const updatedUser = { 
        ...user, 
        streak: currentStreak,
        bestStreak: bestStreak
      };
      
      // Solo actualizar si cambió algo
      if (updatedUser.streak !== user.streak || updatedUser.bestStreak !== user.bestStreak) {
        handleLogin(updatedUser);
      }
    }
  }, [user?.id]);

  const handleLogin = (userData) => {
    const users = JSON.parse(localStorage.getItem('educor4u_users') || '[]');
    const userIndex = users.findIndex(u => u.id === userData.id);
    if (userIndex > -1) {
      users[userIndex] = userData;
    }
    localStorage.setItem('educor4u_users', JSON.stringify(users));
    
    setUser(userData);
    localStorage.setItem('educor4u_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('educor4u_user');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-pink-500"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>EduCor4U - Aprende Jugando 🎓</title>
        <meta name="description" content="Plataforma educativa interactiva para niños. Aprende matemáticas, español, geografía y más de forma divertida y accesible." />
      </Helmet>
      
      <Routes>
        <Route path="/" element={user ? <Navigate to="/home" /> : <Welcome />} />
        <Route path="/auth" element={user ? <Navigate to="/home" /> : <Auth onLogin={handleLogin} />} />
        <Route path="/questionnaire" element={user && !user.questionnaireCompleted ? <Questionnaire user={user} onComplete={handleLogin} /> : <Navigate to="/home" />} />
        <Route path="/home" element={user ? <Home user={user} onLogout={handleLogout} /> : <Navigate to="/" />} />
        <Route path="/subject/:subjectId" element={user ? <SubjectLevels user={user} onUpdateUser={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/activity/:subjectId/:levelId" element={user ? <LevelActivity user={user} onUpdateUser={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/progress" element={user ? <Progress user={user} onLogout={handleLogout} onUpdateUser={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/parent-mode" element={user ? <ParentMode user={user} onLogout={handleLogout} /> : <Navigate to="/" />} />
        <Route path="/daily-challenge" element={user ? <DailyChallenge user={user} onUpdateUser={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/avatar" element={user ? <AvatarCustomization user={user} onUpdateUser={handleLogin} /> : <Navigate to="/" />} />
      </Routes>
      
      {user && <AccessibilityControls user={user} onUpdateUser={handleLogin} />}
      {user && <FloatingAIChat user={user} onUpdateUser={handleLogin} />}
    </>
  );
}

export default App;