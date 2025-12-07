"use client";
export default function Header({ onToggle, openProfile, setOpenProfile, profileRef }) {
  return (
    <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4.5 shadow sticky top-0 z-10">
      <button
        className="material-icons text-gray-700 cursor-pointer"
        onClick={onToggle}
      >
        menu
      </button>
      <div className="flex items-center space-x-3 relative min-w-[100px]" ref={profileRef}>
        <span className="font-medium">Admin</span>
        <span
          className="material-icons cursor-pointer select-none"
          onClick={() => setOpenProfile(!openProfile)}
        >
          account_circle
        </span>
        {openProfile && (
          <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
            <a
              href="/admin/profil"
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
}
