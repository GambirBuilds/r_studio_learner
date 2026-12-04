import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { progressService } from '../services/progressService';

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [theme, setTheme] = useState(() => progressService.loadTheme());
  const [state, setState] = useState(() => progressService.loadState());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    progressService.saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    progressService.saveState(state);
  }, [state]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const markLessonVisited = useCallback((lessonId, title) => {
    setState((prev) => {
      const nextDays = progressService.touchStreak(prev.activeDays);
      const activityEntry = {
        id: `${Date.now()}-${lessonId}`,
        type: 'lesson_view',
        label: title || lessonId,
        target: `/lesson/${lessonId}`,
        timestamp: new Date().toISOString(),
      };
      const filtered = prev.recentActivity.filter((item) => item.target !== activityEntry.target);
      return {
        ...prev,
        lastLessonId: lessonId,
        activeDays: nextDays,
        recentActivity: [activityEntry, ...filtered].slice(0, 10),
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId, title) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      const nextDays = progressService.touchStreak(prev.activeDays);
      const recentActivity = exists
        ? prev.recentActivity
        : [
            {
              id: `${Date.now()}-complete-${lessonId}`,
              type: 'lesson_complete',
              label: `Completed: ${title || lessonId}`,
              target: `/lesson/${lessonId}`,
              timestamp: new Date().toISOString(),
            },
            ...prev.recentActivity,
          ].slice(0, 10);

      return {
        ...prev,
        completedLessons,
        activeDays: nextDays,
        recentActivity,
      };
    });
  }, []);

  const toggleLessonBookmark = useCallback((lessonId) => {
    setState((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      const bookmarkedLessons = exists
        ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessons, lessonId];
      return { ...prev, bookmarkedLessons };
    });
  }, []);

  const toggleTermBookmark = useCallback((termId) => {
    setState((prev) => {
      const exists = prev.bookmarkedTerms.includes(termId);
      const bookmarkedTerms = exists
        ? prev.bookmarkedTerms.filter((id) => id !== termId)
        : [...prev.bookmarkedTerms, termId];
      return { ...prev, bookmarkedTerms };
    });
  }, []);

  const saveLessonNote = useCallback((lessonId, noteText) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: noteText,
      },
    }));
  }, []);

  const recordQuizResult = useCallback((quizId, title, score, total) => {
    const percentage = Math.round((score / Math.max(total, 1)) * 100);
    setState((prev) => {
      const existing = prev.quizScores[quizId];
      const bestPercentage = existing ? Math.max(existing.percentage, percentage) : percentage;
      const nextDays = progressService.touchStreak(prev.activeDays);
      return {
        ...prev,
        activeDays: nextDays,
        quizScores: {
          ...prev.quizScores,
          [quizId]: {
            title,
            score,
            total,
            percentage: bestPercentage,
            lastPercentage: percentage,
            attempts: (existing?.attempts || 0) + 1,
            updatedAt: new Date().toISOString(),
          },
        },
        recentActivity: [
          {
            id: `${Date.now()}-quiz-${quizId}`,
            type: 'quiz',
            label: `${title}: ${score}/${total} (${percentage}%)`,
            target: '/practice',
            timestamp: new Date().toISOString(),
          },
          ...prev.recentActivity,
        ].slice(0, 10),
      };
    });
  }, []);

  const saveSnippet = useCallback((title, code) => {
    setState((prev) => ({
      ...prev,
      savedSnippets: [
        {
          id: `snippet-${Date.now()}`,
          title: title.trim() || 'Untitled R Script',
          code,
          updatedAt: new Date().toISOString(),
        },
        ...prev.savedSnippets,
      ],
    }));
  }, []);

  const deleteSnippet = useCallback((snippetId) => {
    setState((prev) => ({
      ...prev,
      savedSnippets: prev.savedSnippets.filter((s) => s.id !== snippetId),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const cleared = progressService.clearState();
    setState(cleared);
  }, []);

  const stats = useMemo(() => {
    const allLessonIds = CURRICULUM_MODULES.flatMap((m) => m.lessonIds);
    const totalLessons = allLessonIds.length;
    const completedCount = state.completedLessons.filter((id) => allLessonIds.includes(id)).length;
    const overallPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    const completedModules = CURRICULUM_MODULES.filter((m) =>
      m.lessonIds.every((id) => state.completedLessons.includes(id))
    ).length;
    const streak = progressService.calculateStreak(state.activeDays);
    const achievements = progressService.computeAchievements(state, CURRICULUM_MODULES);
    const nextLessonId = allLessonIds.find((id) => !state.completedLessons.includes(id)) || allLessonIds[0];

    const quizEntries = Object.values(state.quizScores);
    const avgQuizScore =
      quizEntries.length > 0
        ? Math.round(quizEntries.reduce((sum, q) => sum + q.percentage, 0) / quizEntries.length)
        : 0;

    return {
      totalLessons,
      completedCount,
      overallPercentage,
      completedModules,
      totalModules: CURRICULUM_MODULES.length,
      streak,
      achievements,
      nextLessonId,
      avgQuizScore,
      quizzesTaken: quizEntries.length,
    };
  }, [state]);

  const value = {
    theme,
    toggleTheme,
    state,
    stats,
    sidebarCollapsed,
    setSidebarCollapsed,
    markLessonVisited,
    toggleLessonComplete,
    toggleLessonBookmark,
    toggleTermBookmark,
    saveLessonNote,
    recordQuizResult,
    saveSnippet,
    deleteSnippet,
    resetProgress,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
