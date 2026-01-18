import Link from 'next/link';
import { units, lessons } from '@/data/mockData';
export default function LessonsPage() {
  const courseUnits = units.filter((u) => u.courseId === 'en-from-uz');
  return (
    <div className="p-4 max-w-2xl mx-auto">      <h1 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-400">Kurslar</h1>
      <div className="space-y-6">
        {courseUnits.map((unit) => (
          <div key={unit.id} className="border-b pb-4 border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{unit.title}</h2>
            <div className="mt-3 space-y-2">
              {lessons.filter((l) => l.unitId === unit.id).map((lesson) => (
                <Link key={lesson.id} href={`/lessons/${unit.id}/${lesson.id}`} className="block p-3 bg-white dark:bg-gray-800 rounded-lg shadow hover:bg-green-50 dark:hover:bg-gray-700 transition border border-gray-100 dark:border-gray-600">{lesson.title}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
