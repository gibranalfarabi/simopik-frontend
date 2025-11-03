import React, { useRef, useState, useEffect } from 'react';

const Header = ({ onToggleSidebar = () => {} }) => {
  const [openProfile, setOpenProfile] = useState(false);
  const profileRef = useRef(null);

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
    <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-3.5 shadow sticky top-0 z-10">
      <button
        onClick={onToggleSidebar}
        className="material-icons text-gray-700 cursor-pointer hover:bg-gray-200 p-1 rounded-full"
        aria-label="Toggle sidebar"
      >
        menu
      </button>
      <div className="flex items-center space-x-3 relative min-w-[240px]" ref={profileRef}>
        <span className="font-medium">Koordinator Program Studi</span>
        <span
          className="material-icons cursor-pointer select-none"
          onClick={() => setOpenProfile(!openProfile)}
        >
          account_circle
        </span>
        {openProfile && (
          <div className="absolute right-0 top-10 w-46 bg-white border border-gray-200 rounded-xl shadow-lg z-30 py-2">
            <a
              href="/kps/profil"
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
            >
              <span className="material-icons text-lg text-gray-400 mr-1">person</span>
              Profil
            </a>
            <hr className="my-2 border-gray-200" />
            <a
              href="/login"
              className="flex items-center gap-3 w-full text-left px-5 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
            >
              <span className="material-icons text-lg text-gray-400">logout</span>
              Keluar
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
