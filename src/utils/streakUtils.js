// Utilidades para el sistema de racha

export const StreakUtils = {
  // Calcular racha actual
  calculateStreak: (userId) => {
    const streakData = JSON.parse(localStorage.getItem(`streak_${userId}`) || '{}');
    
    if (!streakData.lastLoginDate) {
      return 0;
    }

    const today = new Date().toDateString();
    const lastLogin = new Date(streakData.lastLoginDate).toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString(); // 24h antes

    // Si el último login fue hoy, mantener racha actual
    if (lastLogin === today) {
      return streakData.currentStreak || 0;
    }

    // Si el último login fue ayer, la racha continúa
    if (lastLogin === yesterday) {
      return streakData.currentStreak || 0;
    }

    // Si pasó más de un día, la racha se rompe
    return 0;
  },

  // Actualizar racha al usar la app
  updateStreak: (userId) => {
    const today = new Date().toDateString();
    const streakData = JSON.parse(localStorage.getItem(`streak_${userId}`) || '{}');
    
    // Si ya se registró hoy, no hacer nada
    if (streakData.lastLoginDate === today) {
      return streakData.currentStreak || 0;
    }

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const lastLogin = streakData.lastLoginDate;

    let newStreak = 1;

    // Si el último login fue ayer, incrementar racha
    if (lastLogin === yesterday) {
      newStreak = (streakData.currentStreak || 0) + 1;
    }

    // Guardar nueva racha
    const updatedData = {
      currentStreak: newStreak,
      bestStreak: Math.max(newStreak, streakData.bestStreak || 0),
      lastLoginDate: today,
      totalDays: (streakData.totalDays || 0) + 1
    };

    localStorage.setItem(`streak_${userId}`, JSON.stringify(updatedData));
    
    return newStreak;
  },

  // Obtener mejor racha histórica
  getBestStreak: (userId) => {
    const streakData = JSON.parse(localStorage.getItem(`streak_${userId}`) || '{}');
    return streakData.bestStreak || 0;
  }
};