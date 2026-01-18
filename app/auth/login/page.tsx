'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
export default function LoginPage() {
  const router = useRouter();
  useEffect(() => {
    localStorage.setItem('uzlingo-logged-in', 'true');
    router.push('/lessons');
  }, [router]);
  return (<div className="flex items-center justify-center min-h-screen"><p>Kirish amalga oshirilmoqda...</p></div>);
}
