'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function MahasiswaLayout({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    const parsedUser = userData ? JSON.parse(userData) : null;

    if (!parsedUser) {
      router.push('/login');
    } else {
      setUser(parsedUser);
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}