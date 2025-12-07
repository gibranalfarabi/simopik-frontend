"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ sidebarOpen }) {
  const pathname = usePathname();
  const isActive = (path) => pathname === path;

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
          <li>
            <Link
              href="/admin"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg ${
                isActive("/admin") ? 'bg-[#0026A0] text-white font-semibold' : 'text-white hover:bg-[#0026A0]'
              }`}
            >
              <span className="material-icons mr-3 text-2xl">dashboard</span>
              {sidebarOpen && "Dashboard"}
            </Link>
          </li>
          <li>
            <Link
              href="/admin/verifikasi-seminar"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg ${
                isActive("/admin/verifikasi-seminar") ? 'bg-[#0026A0] text-white font-semibold' : 'text-white hover:bg-[#0026A0]'
              }`}
            >
              <span className="material-icons mr-3 text-2xl">check_box</span>
              {sidebarOpen && "Verifikasi Seminar dan Ujian Skripsi"}
            </Link>
          </li>
          <li>
            <Link
              href="/admin/data-dosen"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg ${
                isActive("/admin/data-dosen") ? 'bg-[#0026A0] text-white font-semibold' : 'text-white hover:bg-[#0026A0]'
              }`}
            >
              <span className="material-icons mr-3 text-2xl">groups</span>
              {sidebarOpen && "Data Dosen"}
            </Link>
          </li>
          <li>
            <Link
              href="/admin/data-mahasiswa"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg ${
                isActive("/admin/data-mahasiswa") ? 'bg-[#0026A0] text-white font-semibold' : 'text-white hover:bg-[#0026A0]'
              }`}
            >
              <span className="material-icons mr-3 text-2xl">group</span>
              {sidebarOpen && "Data Mahasiswa"}
            </Link>
          </li>
          <li>
            <Link
              href="/admin/progres-mahasiswa"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg ${
                isActive("/admin/progres-mahasiswa") ? 'bg-[#0026A0] text-white font-semibold' : 'text-white hover:bg-[#0026A0]'
              }`}
            >
              <span className="material-icons mr-3 text-2xl">donut_large</span>
              {sidebarOpen && "Progres Mahasiswa"}
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <Link
          href="/login"
          className={`flex items-center ${
            sidebarOpen ? "px-4 py-3" : "justify-center py-3"
          } rounded-lg text-white hover:bg-[#0026A0]`}
        >
          <span className="material-icons mr-3 text-2xl">logout</span>
          {sidebarOpen && "Keluar"}
        </Link>
      </div>
    </aside>
  );
}
