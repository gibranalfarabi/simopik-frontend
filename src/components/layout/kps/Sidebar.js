import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/kps', icon: 'dashboard', label: 'Dashboard' },
    { href: '/kps/verifikasi-usul-judul', icon: 'check_box', label: 'Verifikasi Usul Judul' },
    { href: '/kps/kuota-pembimbing', icon: 'group_add', label: 'Kuota Pembimbing' },
    { href: '/kps/progres-mahasiswa', icon: 'donut_large', label: 'Progres Mahasiswa' },
  ];
  return (
    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } bg-[#050C9C] flex flex-col justify-between py-4 px-4 fixed top-0 left-0 bottom-0 z-20`}
    >
      <div>
        <div
          className={`flex items-center cursor-pointer ${
            sidebarOpen ? "mb-3" : "mb-6 justify-center"
          }`}
        >
          <img src="/logo.png" alt="Logo" className="h-10 mr-3" />
          {sidebarOpen && (
            <div>
              <span
                className="block text-white font-bold leading-tight font-poppins"
                style={{ fontSize: "12px", lineHeight: "1.3" }}
              >
                Sistem Monitoring Skripsi Jurusan Perikanan dan Kelautan
              </span>
            </div>
          )}
        </div>
        <hr className="w-full border-t-2 border-white mb-6" />
        <ul className={`space-y-2 ${sidebarOpen ? "" : "flex flex-col items-center"}`}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center ${
                    sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                  } rounded-lg text-white ${
                    isActive ? "bg-[#0026A0] font-semibold" : "hover:bg-[#0026A0]"
                  }`}
                >
                  <span className="material-icons mr-3 text-2xl">{item.icon}</span>
                  {sidebarOpen && item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <a
          href="/login"
          className={`flex items-center ${
            sidebarOpen ? "px-4 py-3" : "justify-center py-3"
          } rounded-lg text-white hover:bg-[#0026A0]`}
        >
          <span className="material-icons mr-3 text-2xl">logout</span>
          {sidebarOpen && "Keluar"}
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
