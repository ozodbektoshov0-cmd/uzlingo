import Link from 'next/link';
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-green-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-green-700 dark:text-green-400 mb-4">UzLingo</h1>
      <p className="text-lg text-center mb-8 max-w-md text-gray-700 dark:text-gray-300">O‘zbek tilida ingliz tilini o‘rganing — o‘yin tarzida!</p>
      <Link href="/lessons" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition shadow-md">Boshlash</Link>
      <div className="mt-8 text-sm text-gray-500 dark:text-gray-400"><p>MVP: 1 ta kurs, 3 ta dars</p></div>
    </div>
  );
}
