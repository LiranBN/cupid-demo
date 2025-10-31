'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // בדיקה אם המשתמש כבר מחובר
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      router.push('/search');
    } else {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-400 to-red-400 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="text-6xl mb-4">💕</div>
        <h1 className="text-4xl font-bold mb-2">ספיד דייט</h1>
        <p className="text-xl">טוען...</p>
      </div>
    </div>
  );
}
