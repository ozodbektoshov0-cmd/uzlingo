'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { UserProgress } from '@/types';
const defaultProgress: UserProgress = { xp: 0, streak: 0, hearts: 5, completedLessons: [], lastActive: new Date().toISOString().split('T')[0], dailyGoal: 20 };
type UserContextType = { progress: UserProgress; updateProgress: (xp: number, lessonId: string) => void; updateHearts: (newHearts: number) => void; resetHearts: () => void; };
const UserContext = createContext<UserContextType>({ progress: defaultProgress, updateProgress: () => {}, updateHearts: () => {}, resetHearts: () => {} });
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  useEffect(() => {
    const saved = localStorage.getItem('uzlingo-progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        let newStreak = parsed.streak;
        let newLastActive = parsed.lastActive;
        if (parsed.lastActive === yesterday) {} else if (parsed.lastActive !== today) { newStreak = 0; newLastActive = today; }
        setProgress({ ...parsed, streak: newStreak, lastActive: newLastActive });
      } catch (e) {
        localStorage.setItem('uzlingo-progress', JSON.stringify(defaultProgress));
        setProgress(defaultProgress);
      }
    } else {
      localStorage.setItem('uzlingo-progress', JSON.stringify(defaultProgress));
    }
  }, []);
  const updateProgress = (xp: number, lessonId: string) => {
    setProgress((prev) => {
      const today = new Date().toISOString().split('T')[0];
      let newStreak = prev.streak;
      if (prev.lastActive !== today) { newStreak += 1; }
      const alreadyCompleted = prev.completedLessons.includes(lessonId);
      const newCompleted = alreadyCompleted ? prev.completedLessons : [...prev.completedLessons, lessonId];
      const updated: UserProgress = { ...prev, xp: prev.xp + xp, streak: newStreak, completedLessons: newCompleted, lastActive: today, hearts: prev.hearts };
      localStorage.setItem('uzlingo-progress', JSON.stringify(updated));
      return updated;
    });
  };
  const updateHearts = (newHearts: number) => {
    setProgress((prev) => {
      const updated = { ...prev, hearts: newHearts };
      localStorage.setItem('uzlingo-progress', JSON.stringify(updated));      return updated;
    });
  };
  const resetHearts = () => {
    setProgress((prev) => {
      const updated = { ...prev, hearts: 5 };
      localStorage.setItem('uzlingo-progress', JSON.stringify(updated));
      return updated;
    });
  };
  return (
    <UserContext.Provider value={{ progress, updateProgress, updateHearts, resetHearts }}>
      {children}
    </UserContext.Provider>
  );
};
export const useUser = () => useContext(UserContext);
