'use client';
import { useUser } from '@/context/UserContext';
import { lessons } from '@/data/mockData';
export default function ProfilePage() {
  const { progress } = useUser();
  const totalLessons = lessons.length;
  const completedCount = progress.completedLessons.length;
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-400">Profil</h1>
      <div className="space-y-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">⭐ Umumiy XP: <span className="font-bold text-green-600">{progress.xp}</span></p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">🔥 Streak: <span className="font-bold text-orange-500">{progress.streak} kun</span></p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">✅ Tugallangan: <span className="font-bold">{completedCount}/{totalLessons}</span></p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">❤️ Yuraklar: <span className="font-bold text-red-500">{progress.hearts}</span></p>
        </div>
      </div>
    </div>
  );
}
