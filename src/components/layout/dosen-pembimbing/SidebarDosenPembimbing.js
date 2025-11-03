"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SidebarDosenPembimbing({ isOpen }) {
  const pathname = usePathname();

  // Navigation items
  const navItems = [
    { 
      href: '/dosen-pembimbing', 
      icon: 'dashboard', 
      label: 'Dashboard' 
    },
    { 
      href: '/dosen-pembimbing/mahasiswa-bimbingan', 
      icon: 'groups', 
      label: 'Mahasiswa Bimbingan' 
    },
    { 
      href: '/dosen-pembimbing/bimbingan', 
      icon: 'menu_book', 
      label: 'Bimbingan' 
    },
    { 
      href: '/dosen-pembimbing/progres-mahasiswa', 
      icon: 'donut_large', 
      label: 'Progres Mahasiswa' 
    }
  ];

  // Function to check if a link is active
  const isActive = (path) => {
    return pathname === path ? 'bg-[#0026A0] font-semibold' : 'hover:bg-[#0026A0]';
  };

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-[#050C9C] flex flex-col justify-between py-4 px-4 fixed top-0 left-0 bottom-0 z-20`}
    >
      <div>
        {/* Logo */}
        <div className="flex items-center justify-center mb-3">
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-10"
            />
            {isOpen && (
              <div className="ml-3">
                <span
                  className="block text-white font-bold leading-tight font-poppins"
                  style={{ fontSize: "12px", lineHeight: "1.3" }}
                >
                  Sistem Monitoring Skripsi Jurusan Perikanan dan Kelautan
                </span>
              </div>
            )}
          </div>
        </div>

        <hr className="w-full border-t-2 border-white mb-6" />

        {/* Navigation */}
        <nav>
          <ul className={`space-y-2 ${isOpen ? "" : "flex flex-col items-center"}`}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center ${
                    isOpen ? "px-4 py-3" : "justify-center py-3 px-2"
                  } rounded-lg text-white font-medium transition-colors ${isActive(item.href)}`}
                >
                  <span className="material-icons mr-3 text-2xl">{item.icon}</span>
                  {isOpen && item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Logout */}
      <div className="">
        <Link
          href="/login"
          className={`flex items-center ${
            isOpen ? "px-4 py-3" : "justify-center py-3 px-2"
          } rounded-lg text-white hover:bg-[#0026A0] transition-colors`}
        >
          <span className="material-icons mr-3 text-2xl">logout</span>
          {isOpen && "Keluar"}
        </Link>
      </div>
    </aside>
  );
}
