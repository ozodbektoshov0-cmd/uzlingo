import { Course, Unit, Lesson, Exercise } from '@/types';
export const courses: Course[] = [{ id: 'en-from-uz', title: 'Inglizcha (O‘zbekchadan)', sourceLang: 'uz', targetLang: 'en' }];
export const units: Unit[] = [
  { id: 'unit-1', courseId: 'en-from-uz', title: 'Salom berish', order: 1 },
  { id: 'unit-2', courseId: 'en-from-uz', title: 'Raqamlar', order: 2 }
];
export const lessons: Lesson[] = [
  { id: 'lesson-1-1', unitId: 'unit-1', title: 'Salom va xayrlashish', order: 1 },
  { id: 'lesson-1-2', unitId: 'unit-1', title: 'Ismingiz nima?', order: 2 },
  { id: 'lesson-2-1', unitId: 'unit-2', title: '1 dan 10 gacha', order: 1 }
];
export const exercises: Exercise[] = [  { id: 'ex-1', lessonId: 'lesson-1-1', type: 'multiple_choice', question: "'Salom' so‘zining inglizchasi?", options: ['Hello', 'Goodbye', 'Thank you'], correctAnswer: 'Hello' },
  { id: 'ex-2', lessonId: 'lesson-1-1', type: 'true_false', question: "'Goodbye' — bu 'xayr' degani.", correctAnswer: 'true' },
  { id: 'ex-3', lessonId: 'lesson-1-2', type: 'word_order', question: "Gapni to‘g‘ri tartibda yozing:", options: ['My', 'is', 'name', 'Ali'], correctAnswer: ['My', 'name', 'is', 'Ali'] },
  { id: 'ex-4', lessonId: 'lesson-2-1', type: 'multiple_choice', question: "'Besh' sonining inglizchasi?", options: ['Three', 'Five', 'Seven'], correctAnswer: 'Five' }
];
