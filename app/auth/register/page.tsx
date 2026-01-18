'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
export default function RegisterPage() {
  const router = useRouter();
  useEffect(() => {
    localStorage.removeItem('uzlingo-progress');
    localStorage.setItem('uzlingo-logged-in', 'true');
    router.push('/lessons');
  }, [router]);
  return (<div className="flex items-center justify-center min-h-screen"><p>Ro‘yxatdan o‘tilmoqda...</p></div>);
}
