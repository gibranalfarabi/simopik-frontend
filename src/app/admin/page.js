"use client";
import { useState, useRef, useEffect } from "react";

export default function DashboardAdmin() {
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
                href="/admin"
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
                href="/admin/verifikasi-seminar"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">check_box</span>
                {sidebarOpen && "Verifikasi Seminar dan Ujian Skripsi"}
              </a>
            </li>
            <li>
              <a
                href="/admin/data-dosen"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">groups</span>
                {sidebarOpen && "Data Dosen"}
              </a>
            </li>
            <li>
              <a
                href="/admin/data-mahasiswa"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">group</span>
                {sidebarOpen && "Data Mahasiswa"}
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

          {/* Card Admin */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10">
            <div className="flex items-center">
              <div className="w-25 h-25 flex items-center justify-center mr-6">
                <img src="/avatar.png" alt="Avatar" />
              </div>
              <div>
                <div className="font-bold text-lg mb-2">Michael Jackson, B.Eng., M.Eng., Ph.D.</div>
                <div className="text-sm text-gray-700 mb-1">NIK. 199912122009022001</div>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {/* Jumlah Mahasiswa */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-45">
              <div className="flex justify-between items-start">
                <div className="bg-[#E3F0FF] rounded-lg p-2">
                  <span className="material-icons text-[#3B82F6]">school</span>
                </div>
                <span className="font-bold text-2xl text-gray-900 mt-1">0</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-700">Mahasiswa</div>
                <div className="text-sm text-gray-500">Jumlah mahasiswa terdaftar</div>
              </div>
            </div>
            {/* Jumlah Dosen */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-45">
              <div className="flex justify-between items-start">
                <div className="bg-[#E3F0FF] rounded-lg p-2">
                  <span className="material-icons text-3xl text-[#3B82F6]">groups</span>
                </div>
                <span className="font-bold text-2xl text-gray-900 mt-1">0</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-700">Dosen</div>
                <div className="text-sm text-gray-500">Jumlah dosen terdaftar</div>
              </div>
            </div>
            {/* Jumlah Pengajuan */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-45">
              <div className="flex justify-between items-start">
                <div className="bg-[#E3F0FF] rounded-lg p-2">
                  <span className="material-icons text-3xl text-[#3B82F6]">assignment</span>
                </div>
                <span className="font-bold text-2xl text-gray-900 mt-1">0</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-700">Pengajuan</div>
                <div className="text-sm text-gray-500">Total pengajuan mahasiswa</div>
              </div>
            </div>
            {/* Jumlah Pengumuman */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between h-45">
              <div className="flex justify-between items-start">
                <div className="bg-[#E3F0FF] rounded-lg p-2">
                  <span className="material-icons text-3xl text-[#3B82F6]">campaign</span>
                </div>
                <span className="font-bold text-2xl text-gray-900 mt-1">0</span>
              </div>
              <div>
                <div className="text-lg font-semibold text-gray-700">Pengumuman</div>
                <div className="text-sm text-gray-500">Jumlah pengumuman aktif</div>
              </div>
            </div>
          </div>

          {/* Berita & Informasi Akademik */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="font-bold text-lg mb-2 flex items-center">
              <span className="material-icons text-[#3F87F5] mr-2">info</span>
              Pengumuman & Informasi Akademik
            </div>
            <hr className="w-full border-gray-100 mb-4" />

            <div className="mb-8">
              <a
                href="https://pik.fp.unila.ac.id/2025/02/25/pengumuman-penetapan-dosen-pembimbing-mbkm-jpik-genap-2024-2025/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-black-100 hover:text-blue-500"
              >
                Pengumuman Penetapan Dosen Pembimbing MBKM JPIK Genap 2024-2025
              </a>
              <div className="text-sm text-gray-700 mt-2">
                Sehubungan dengan pelaksanaan program Merdeka Belajar Kampus Merdeka (MBKM) di Jurusan Perikanan dan Kelautan (JPIK)...
              </div>
            </div>

            <div className="mb-8">
              <a
                href="https://pik.fp.unila.ac.id/2025/02/19/pengumuman-mahasiswa-berprestasi-jurusan-perikanan-dan-kelautan/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-black-700 hover:text-blue-500"
              >
                Pengumuman Mahasiswa Berprestasi Jurusan Perikanan dan Kelautan Tahun 2025
              </a>
              <div className="text-sm text-gray-700 mt-2">
                Sehubungan dengan telah berakhirnya masa seleksi tahap 2 mahasiswa berprestasi Jurusan Perikanan dan Kelautan, berikut kami...
              </div>
            </div>

            <div className="mb-8">
              <a
                href="https://pik.fp.unila.ac.id/2025/07/16/informasi-banding-peserta-pkkmb-2024/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-black-700 hover:text-blue-500"
              >
                Informasi Banding Peserta PKKMB 2024
              </a>
              <div className="text-sm text-gray-700 mt-2">
                diberitahukan kepada mahasiswa peserta PKKMB Tahun 2024 yang akan mengajukan banding kelulusan dapat mengajukan banding...
              </div>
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
