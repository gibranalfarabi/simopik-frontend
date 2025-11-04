"use client";
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header({ onToggleSidebar, profileMenuOpen, setProfileMenuOpen }) {
  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef(null);
  const pathname = usePathname();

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

  return (
    <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4.5 shadow sticky top-0 z-10">
      <button
        className="material-icons text-gray-700 cursor-pointer"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        menu
      </button>
      <div className="flex items-center space-x-3 relative min-w-[160px]" ref={profileRef}>
        <span className="font-medium">Ketua Jurusan</span>
        <span
          className="material-icons cursor-pointer select-none"
          onClick={() => setOpenProfile(!openProfile)}
          aria-haspopup="true"
          aria-expanded={openProfile}
          aria-label="Profile menu"
        >
          account_circle
        </span>
        {openProfile && (
          <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
            <Link
              href="/ketua-jurusan/profil"
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
              onClick={() => setOpenProfile(false)}
            >
              <span className="material-icons text-lg text-gray-400 mr-1">person</span>
              Profil
            </Link>
            <hr className="my-2 border-gray-200" />
            <Link
              href="/login"
              className="flex items-center gap-3 w-full text-left px-5 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
              onClick={() => setOpenProfile(false)}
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
