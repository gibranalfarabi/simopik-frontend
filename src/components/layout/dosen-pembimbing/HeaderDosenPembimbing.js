"use client";

import { useRef, useEffect } from 'react';
import Link from 'next/link';

export default function HeaderDosenPembimbing({ 
  onToggleSidebar, 
  userRole = 'Dosen Pembimbing',
  profileMenuOpen,
  setProfileMenuOpen
}) {
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    }

    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuOpen, setProfileMenuOpen]);

  return (
    <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4.5 shadow sticky top-0 z-10">
      <button
        className="material-icons text-gray-700 cursor-pointer"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        menu
      </button>
      <div className="flex items-center space-x-3 relative min-w-[190px]" ref={profileRef}>
        <span className="font-medium">{userRole}</span>
        <button
          className="material-icons cursor-pointer select-none text-gray-700"
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          aria-label="Profile menu"
          aria-expanded={profileMenuOpen}
        >
          account_circle
        </button>
        {profileMenuOpen && (
          <div className="absolute right-0 top-10 w-46 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-2">
            <Link
              href="/dosen-pembimbing/profil"
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
              onClick={() => setProfileMenuOpen(false)}
            >
              <span className="material-icons text-lg text-gray-400">person</span>
              Profil
            </Link>
            <hr className="my-2 border-gray-200" />
            <Link
              href="/login"
              className="flex items-center gap-3 w-full text-left px-5 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
            >
              <span className="material-icons text-lg text-gray-400">logout</span>
              Keluar
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
