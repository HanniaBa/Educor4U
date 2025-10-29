export const AchievementsUtils = {
  // Definir logros disponibles
  ACHIEVEMENTS: {
    FIRST_LEVEL: {
      id: 'first_level',
      name: 'Primer Paso',
      description: 'Completa tu primer nivel',
      icon: '🎯',
      condition: (user) => {
        const totalLevels = Object.values(user.progress || {}).reduce(
          (acc, subject) => acc + Object.keys(subject).length, 0
        );
        return totalLevels >= 1;
      }
    },
    FIVE_LEVELS: {
      id: 'five_levels',
      name: 'En Marcha',
      description: 'Completa 5 niveles',
      icon: '🚀',
      condition: (user) => {
        const totalLevels = Object.values(user.progress || {}).reduce(
          (acc, subject) => acc + Object.keys(subject).length, 0
        );
        return totalLevels >= 5;
      }
    },
    TEN_LEVELS: {
      id: 'ten_levels',
      name: 'Imparable',
      description: 'Completa 10 niveles',
      icon: '⭐',
      condition: (user) => {
        const totalLevels = Object.values(user.progress || {}).reduce(
          (acc, subject) => acc + Object.keys(subject).length, 0
        );
        return totalLevels >= 10;
      }
    },
    STREAK_3: {
      id: 'streak_3',
      name: 'Racha de Fuego',
      description: '3 días consecutivos',
      icon: '🔥',
      condition: (user) => (user.streak || 0) >= 3
    },
    STREAK_7: {
      id: 'streak_7',
      name: 'Una Semana',
      description: '7 días consecutivos',
      icon: '📅',
      condition: (user) => (user.streak || 0) >= 7
    },
    STREAK_30: {
      id: 'streak_30',
      name: 'Mes Completo',
      description: '30 días consecutivos',
      icon: '🏆',
      condition: (user) => (user.streak || 0) >= 30
    },
    HUNDRED_COINS: {
      id: 'hundred_coins',
      name: 'Rico en Monedas',
      description: 'Acumula 100 monedas',
      icon: '💰',
      condition: (user) => (user.coins || 0) >= 100
    },
    PERFECT_SCORE: {
      id: 'perfect_score',
      name: 'Perfección',
      description: 'Obtén 100 puntos en un nivel',
      icon: '💯',
      condition: (user) => {
        return Object.values(user.progress || {}).some(subject =>
          Object.values(subject).some(level => level.score === 100)
        );
      }
    },
    ALL_SUBJECTS: {
      id: 'all_subjects',
      name: 'Explorador Total',
      description: 'Completa al menos un nivel de cada materia',
      icon: '🌟',
      condition: (user) => {
        const subjects = Object.keys(user.progress || {});
        return subjects.length >= 6 && subjects.every(subj => Object.keys(user.progress[subj]).length > 0);
      }
    },
    DAILY_CHALLENGE: {
      id: 'daily_challenge',
      name: 'Retador Diario',
      description: 'Completa 5 retos diarios',
      icon: '🎯',
      condition: (user) => {
        const completedChallenges = parseInt(localStorage.getItem(`daily_challenges_completed_${user.id}`) || '0');
        return completedChallenges >= 5;
      }
    }
  },

  // Verificar y desbloquear logros
  checkAchievements: (user) => {
    const currentAchievements = user.achievements || [];
    const newAchievements = [];

    Object.values(AchievementsUtils.ACHIEVEMENTS).forEach(achievement => {
      // Si no tiene el logro y cumple la condición
      if (!currentAchievements.includes(achievement.id) && achievement.condition(user)) {
        newAchievements.push(achievement.id);
      }
    });

    return newAchievements;
  },

  // Obtener logros desbloqueados
  getUnlockedAchievements: (user) => {
    const achievementIds = user.achievements || [];
    return achievementIds.map(id => 
      Object.values(AchievementsUtils.ACHIEVEMENTS).find(a => a.id === id)
    ).filter(Boolean);
  }
};