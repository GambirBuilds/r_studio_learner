const STORAGE_KEY = 'rsl_learning_state_v1';
const THEME_KEY = 'rsl_theme';

const DEFAULT_STATE = {
  completedLessons: [],
  bookmarkedLessons: [],
  bookmarkedTerms: [],
  notes: {},
  quizScores: {},
  savedSnippets: [
    {
      id: 'starter-vector',
      title: 'My First Vector Summary',
      code: '# Calculate average and range of weekly study hours\nhours <- c(2.5, 3.0, 1.5, 4.0, 2.0, 3.5, 5.0)\nmean(hours)\nsum(hours)\nrange(hours)',
      updatedAt: '2026-12-01T10:00:00.000Z',
    },
  ],
  recentActivity: [],
  activeDays: [],
  lastLessonId: 'm01-l01',
};

function getTodayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export const progressService = {
  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
        bookmarkedTerms: Array.isArray(parsed.bookmarkedTerms) ? parsed.bookmarkedTerms : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
        savedSnippets: Array.isArray(parsed.savedSnippets) ? parsed.savedSnippets : DEFAULT_STATE.savedSnippets,
        recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
        activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  },

  clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    return { ...DEFAULT_STATE };
  },

  loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignore
    }
    return 'dark';
  },

  saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  },

  touchStreak(activeDays) {
    const today = getTodayIsoDate();
    if (activeDays.includes(today)) return activeDays;
    return [...activeDays, today].sort();
  },

  calculateStreak(activeDays) {
    if (!activeDays || activeDays.length === 0) return 0;
    const uniqueSorted = [...new Set(activeDays)].sort().reverse();
    const today = getTodayIsoDate();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().slice(0, 10);

    if (uniqueSorted[0] !== today && uniqueSorted[0] !== yesterday) {
      return 0;
    }

    let streak = 1;
    for (let i = 0; i < uniqueSorted.length - 1; i += 1) {
      const current = new Date(uniqueSorted[i]);
      const next = new Date(uniqueSorted[i + 1]);
      const diffDays = Math.round((current - next) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak += 1;
      } else {
        break;
      }
    }
    return streak;
  },

  computeAchievements(state, modules) {
    const completedCount = state.completedLessons.length;
    const quizCount = Object.keys(state.quizScores).length;
    const perfectQuiz = Object.values(state.quizScores).some((q) => q.percentage === 100);
    const notesCount = Object.values(state.notes).filter((n) => n && n.trim().length > 0).length;
    const completedModulesCount = modules.filter((mod) =>
      mod.lessonIds.every((id) => state.completedLessons.includes(id))
    ).length;

    return [
      {
        id: 'first-step',
        title: 'First Console Line',
        description: 'Complete your very first R programming lesson.',
        unlocked: completedCount >= 1,
        progressText: `${Math.min(completedCount, 1)} / 1 lesson`,
      },
      {
        id: 'foundation-builder',
        title: 'Foundation Builder',
        description: 'Complete 5 lessons across core R fundamentals.',
        unlocked: completedCount >= 5,
        progressText: `${Math.min(completedCount, 5)} / 5 lessons`,
      },
      {
        id: 'module-finisher',
        title: 'Module Mastery',
        description: 'Finish every lesson in any full curriculum module.',
        unlocked: completedModulesCount >= 1,
        progressText: `${Math.min(completedModulesCount, 1)} / 1 module`,
      },
      {
        id: 'quiz-challenger',
        title: 'Assessment Ready',
        description: 'Complete at least 3 topic quizzes or module assessments.',
        unlocked: quizCount >= 3,
        progressText: `${Math.min(quizCount, 3)} / 3 quizzes`,
      },
      {
        id: 'perfect-score',
        title: 'Statistical Precision',
        description: 'Achieve 100% on any assessment in the Practice Lab.',
        unlocked: perfectQuiz,
        progressText: perfectQuiz ? 'Achieved' : 'Not yet earned',
      },
      {
        id: 'note-taker',
        title: 'Research Notebook',
        description: 'Write personal study notes on at least 2 lessons.',
        unlocked: notesCount >= 2,
        progressText: `${Math.min(notesCount, 2)} / 2 notes`,
      },
    ];
  },
};
