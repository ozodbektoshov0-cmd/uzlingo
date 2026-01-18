export type Course = {
  id: string;
  title: string;
  sourceLang: string;
  targetLang: string;
};
export type Unit = {
  id: string;
  courseId: string;
  title: string;
  order: number;
};
export type Lesson = {
  id: string;
  unitId: string;
  title: string;
  order: number;
};
export type Exercise = {
  id: string;
  lessonId: string;
  type: 'multiple_choice' | 'word_order' | 'true_false' | 'image_match';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  imageUrl?: string;
};
export type UserProgress = {
  completedLessons: string[];
  xp: number;
  streak: number;
  hearts: number;
  lastActive: string;
  dailyGoal: number;
};
