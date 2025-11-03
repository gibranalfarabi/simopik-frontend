'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SidebarMahasiswa = ({ isOpen, onToggle }) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/mahasiswa', label: 'Dashboard', icon: 'dashboard' },
    { href: '/mahasiswa/pengajuan', label: 'Pengajuan', icon: 'assignment' },
    { href: '/mahasiswa/bimbingan', label: 'Bimbingan', icon: 'supervisor_account' },
    { href: '/mahasiswa/riwayat-bimbingan', label: 'Riwayat Bimbingan', icon: 'history' },
    { href: '/mahasiswa/jadwal-seminar', label: 'Jadwal Seminar', icon: 'event' },
  ];

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-[#050C9C] flex flex-col justify-between py-4 px-4 fixed top-0 left-0 bottom-0 z-20`}
    >
      <div>
        <div
          className={`flex items-center cursor-pointer ${
            isOpen ? 'mb-3' : 'mb-3 justify-center'
          }`}
          // onClick={onToggle}
        >
          <img src="/logo.png" alt="Logo" className="h-10 mr-3" />
          {isOpen && (
            <div>
              <span
                className="block text-white font-bold leading-tight font-poppins"
                style={{ fontSize: '12px', lineHeight: '1.3' }}
              >
                Sistem Monitoring Skripsi Jurusan Perikanan dan Kelautan
              </span>
            </div>
          )}
        </div>
        <hr className="w-full border-t-2 border-white mb-6" />
        <ul className={`space-y-2 ${isOpen ? '' : 'flex flex-col items-center'}`}>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center ${
                    isOpen ? 'px-4 py-3' : 'justify-center py-3'
                  } rounded-lg text-white ${
                    isActive ? 'bg-[#0026A0] font-semibold' : 'hover:bg-[#0026A0]'
                  }`}
                >
                  <span className="material-icons mr-3 text-2xl">{item.icon}</span>
                  {isOpen && item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <Link
          href="/login"
          className={`flex items-center ${
            isOpen ? 'px-4 py-3' : 'justify-center py-3'
          } rounded-lg text-white hover:bg-[#0026A0]`}
        >
          <span className="material-icons mr-3 text-2xl">logout</span>
          {isOpen && 'Keluar'}
        </Link>
      </div>
    </aside>
  );
};

export default SidebarMahasiswa;
