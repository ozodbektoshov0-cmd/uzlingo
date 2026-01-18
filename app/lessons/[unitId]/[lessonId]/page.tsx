'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { exercises, lessons } from '@/data/mockData';
export default function ExercisePage() {
  const params = useParams();
  const router = useRouter();
  const { unitId, lessonId } = params as { unitId: string; lessonId: string };
  const { progress, updateProgress, updateHearts } = useUser();
  const lesson = lessons.find((l) => l.id === lessonId);
  const lessonExercises = exercises.filter((ex) => ex.lessonId === lessonId);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | string[] | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [hearts, setHearts] = useState(progress.hearts);
  const currentExercise = lessonExercises[currentExerciseIndex];
  useEffect(() => { setHearts(progress.hearts); }, [progress.hearts]);
  const handleAnswer = () => {
    if (!selectedAnswer) return;
    const isCorrect = Array.isArray(currentExercise.correctAnswer)
      ? JSON.stringify(selectedAnswer) === JSON.stringify(currentExercise.correctAnswer)
      : selectedAnswer === currentExercise.correctAnswer;
    if (isCorrect) {
      setFeedback('correct');
      setTimeout(() => {
        if (currentExerciseIndex < lessonExercises.length - 1) {
          setCurrentExerciseIndex((prev) => prev + 1);
          setSelectedAnswer(null);
          setFeedback(null);
        } else {
          updateProgress(10 * lessonExercises.length, lessonId);          router.push('/profile');
        }
      }, 1000);
    } else {
      setFeedback('wrong');
      const newHearts = hearts - 1;
      setHearts(newHearts);
      updateHearts(newHearts);
      if (newHearts <= 0) { setTimeout(() => alert('Yuraklar tugadi! (MVP)'), 1000); }
      setTimeout(() => { setSelectedAnswer(null); setFeedback(null); }, 1500);
    }
  };
  if (!lesson || !currentExercise) {
    return (<div className="p-4 text-center"><p>Dars topilmadi.</p><button onClick={() => router.back()} className="mt-4 text-green-600 dark:text-green-400">Orqaga</button></div>);
  }
  return (
    <div className="p-4 max-w-2xl mx-auto min-h-screen">
      <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">{lesson.title}</h1>
      <div className="flex items-center mb-4 text-sm"><span className="mr-4">❤️ {hearts}</span><span>⭐ XP: {progress.xp}</span></div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mb-6 border border-gray-200 dark:border-gray-700">
        <p className="text-lg mb-4 text-gray-700 dark:text-gray-300">{currentExercise.question}</p>
        {currentExercise.type === 'multiple_choice' && (
          <div className="space-y-2">
            {currentExercise.options?.map((opt, i) => (
              <button key={i} onClick={() => setSelectedAnswer(opt)} disabled={!!feedback} className={`w-full p-3 rounded-lg text-left transition ${selectedAnswer === opt ? (feedback === 'correct' ? 'bg-green-200 text-green-800' : feedback === 'wrong' ? 'bg-red-200 text-red-800' : 'bg-blue-100 text-blue-800') : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>{opt}</button>
            ))}
          </div>
        )}
        {currentExercise.type === 'word_order' && (
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {currentExercise.options?.map((word, i) => (<span key={i} className="inline-block bg-gray-200 dark:bg-gray-700 rounded px-3 py-1 text-gray-800 dark:text-gray-200">{word}</span>))}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">(MVP: To‘g‘ri javobni tanlang)</p>
            <button onClick={() => setSelectedAnswer(currentExercise.correctAnswer)} disabled={!!feedback} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded text-gray-800 dark:text-gray-200">To‘g‘ri tartibni tanlang</button>
          </div>
        )}
        {currentExercise.type === 'true_false' && (
          <div className="flex gap-4">
            {['true', 'false'].map((opt) => (
              <button key={opt} onClick={() => setSelectedAnswer(opt)} disabled={!!feedback} className={`px-6 py-3 rounded-lg transition ${selectedAnswer === opt ? (feedback === 'correct' ? 'bg-green-200 text-green-800' : feedback === 'wrong' ? 'bg-red-200 text-red-800' : 'bg-blue-100 text-blue-800') : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>{opt === 'true' ? 'To‘g‘ri' : 'Noto‘g‘ri'}</button>
            ))}
          </div>
        )}
      </div>
      {selectedAnswer && !feedback && (
        <button onClick={handleAnswer} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold transition">{currentExerciseIndex === lessonExercises.length - 1 ? 'Tugatish' : 'Keyingisi'}</button>
      )}
      {feedback === 'correct' && (<div className="mt-4 text-green-600 font-bold text-center">✅ To‘g‘ri!</div>)}
      {feedback === 'wrong' && (<div className="mt-4 text-red-600 font-bold text-center">❌ Xato!</div>)}    </div>
  );
}
