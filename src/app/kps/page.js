"use client";
import { useState, useRef, useEffect } from "react";

export default function DashboardKPS() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    if (openProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openProfile]);

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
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
              <a
                href="/kps"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg bg-[#0026A0] text-white font-semibold`}
              >
                <span className="material-icons mr-3 text-2xl">dashboard</span>
                {sidebarOpen && "Dashboard"}
              </a>
            </li>
            <li>
              <a
                href="/kps/verifikasi-usul-judul"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">check_box</span>
                {sidebarOpen && "Verifikasi Usul Judul"}
              </a>
            </li>
            <li>
              <a
                href="/kps/validasi-penelitian"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">assignment_turned_in</span>
                {sidebarOpen && "Validasi Pelaksanaan Penelitian"}
              </a>
            </li>
            <li>
              <a
                href="/kps/kuota-pembimbing"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">group_add</span>
                {sidebarOpen && "Kuota Pembimbing"}
              </a>
            </li>
            <li>
              <a
                href="/kps/progres-mahasiswa"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">donut_large</span>
                {sidebarOpen && "Progres Mahasiswa"}
              </a>
            </li>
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

      {/* Main Content */}
      <div
        className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}
      >
        {/* Header */}
        <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4.5 shadow">
          <button
            className="material-icons text-gray-700 cursor-pointer"
            onClick={() => setSidebarOpen((prev) => !prev)}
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
              <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
                <a
                  href="/profil"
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

        {/* Content */}
        <main className="flex-1 px-8 ">
          <h1 className="text-2xl font-bold mt-6 mb-6 font-poppins">Dashboard</h1>

          {/* Card KPS */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10">
            <div className="flex items-center">
              <div className="w-25 h-25 flex items-center justify-center mr-6">
                <img src="/avatar.png" alt="Avatar" />
              </div>
              <div>
                <div className="font-bold text-lg mb-2">Michael Jackson, B.Eng., M.Eng., Ph.D.</div>
                <div className="text-sm text-gray-700 mb-1">NIP. 199912122009022001</div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 font-poppins">Progres Skripsi Mahasiswa</h2>

          {/* Tabel Progres */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="font-semibold mb-4">Daftar Mahasiswa Batch Terbaru</div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left bg-gray-100 text-gray-700">
                    <th className="py-3 px-4 rounded-l-md">No</th>
                    <th className="py-3 px-4">Nama</th>
                    <th className="py-3 px-4">Program Studi</th>
                    <th className="py-3 px-4">Semester</th>
                    <th className="py-3 px-4">Dosen Pembimbing Utama</th>
                    <th className="py-3 px-4 rounded-r-md">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-3 px-4">1</td>
                    <td className="py-3 px-4">Budi Cahyono</td>
                    <td className="py-3 px-4">Teknik Informatika</td>
                    <td className="py-3 px-4">Semester 8</td>
                    <td className="py-3 px-4">Yessi Mulyani, S.T., M.T.</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500"></span>
                        Tepat waktu
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">2</td>
                    <td className="py-3 px-4">Gibran Alfarabi</td>
                    <td className="py-3 px-4">Teknik Informatika</td>
                    <td className="py-3 px-4">Semester 8</td>
                    <td className="py-3 px-4">Wahyu Eko Sulistiono, S.T., M.Sc.</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500"></span>
                        Terlambat
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">3</td>
                    <td className="py-3 px-4">Dimas Hidayanto</td>
                    <td className="py-3 px-4">Teknik Informatika</td>
                    <td className="py-3 px-4">Semester 8</td>
                    <td className="py-3 px-4">Wahyu Eko Sulistiono, S.T., M.Sc.</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                        Sedang proses
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">4</td>
                    <td className="py-3 px-4">Arnora Mardiansyah</td>
                    <td className="py-3 px-4">Teknik Informatika</td>
                    <td className="py-3 px-4">Semester 6</td>
                    <td className="py-3 px-4">Ir. Titin Yulianti, S.T., M.Eng.</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                        Sedang proses
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          Copyright © 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
