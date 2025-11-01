'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HeaderMahasiswa({ onToggleSidebar }) {
  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef(null);
  const router = useRouter();

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    // Add your logout logic here
    console.log('Logging out...');
    // Example: Clear auth token and redirect
    // localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-3.5 shadow sticky top-0 z-10">
      <button
        className="material-icons text-gray-700 cursor-pointer hover:bg-gray-200 p-1 rounded-full"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        menu
      </button>
      
      <div className="flex items-center space-x-3 relative min-w-[140px]" ref={profileRef}>
        <span className="font-medium">Mahasiswa</span>
        <button
          className="material-icons cursor-pointer select-none hover:bg-gray-200 p-1 rounded-full"
          onClick={() => setOpenProfile(!openProfile)}
          aria-label="Profile menu"
          aria-expanded={openProfile}
        >
          account_circle
        </button>
        
        {openProfile && (
          <div className="absolute right-0 top-10 w-46 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-2">
            <Link
              href="/mahasiswa/profil"
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
              onClick={() => setOpenProfile(false)}
            >
              <span className="material-icons text-lg text-gray-400">person</span>
              Profil
            </Link>
            <hr className="my-2 border-gray-200" />
            <button
              onClick={() => {
                handleLogout();
                setOpenProfile(false);
              }}
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
            >
              <span className="material-icons text-lg text-gray-400">logout</span>
              Keluar
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
