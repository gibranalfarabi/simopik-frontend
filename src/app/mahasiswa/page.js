"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Link from "next/link";

export default function DashboardMahasiswa() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);
  const [user, setUser] = useState(null);
  const router = useRouter();

  const handleLogout = () => {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
    } catch (error) {
      console.error('Error saat logout:', error);
    }
  };

  // UI berbasis data untuk mengurangi duplikasi
  const navItems = [
    { href: "/mahasiswa", icon: "dashboard", label: "Dashboard", active: true },
    { href: "/mahasiswa/pengajuan", icon: "assignment", label: "Pengajuan" },
    { href: "/mahasiswa/bimbingan", icon: "groups", label: "Bimbingan" },
    { href: "/mahasiswa/riwayat-bimbingan", icon: "menu_book", label: "Riwayat Bimbingan" },
    { href: "/mahasiswa/jadwal-seminar", icon: "event_note", label: "Jadwal Seminar" },
  ];

  const statCards = [
    { icon: "assignment", value: "0", title: "Pengajuan", desc: "Total pengajuan Mahasiswa", iconClass: "" },
    { icon: "groups", value: "0", title: "Bimbingan", desc: "Jumlah bimbingan mahasiswa", iconClass: "text-3xl" },
    { icon: "event_note", value: "0", title: "Jadwal Seminar", desc: "Jumlah jadwal seminar mahasiswa", iconClass: "text-3xl" },
    { icon: "bar_chart", value: "0%", title: "Status Skripsi", desc: "Progress skripsi mahasiswa", iconClass: "text-3xl" },
  ];

  const announcements = [
    {
      href: "https://pik.fp.unila.ac.id/2025/02/25/pengumuman-penetapan-dosen-pembimbing-mbkm-jpik-genap-2024-2025/",
      title: "Pengumuman Penetapan Dosen Pembimbing MBKM JPIK Genap 2024-2025",
      desc: "Sehubungan dengan pelaksanaan program Merdeka Belajar Kampus Merdeka (MBKM) di Jurusan Perikanan dan Kelautan (JPIK)...",
    },
    {
      href: "https://pik.fp.unila.ac.id/2025/02/19/pengumuman-mahasiswa-berprestasi-jurusan-perikanan-dan-kelautan/",
      title: "Pengumuman Mahasiswa Berprestasi Jurusan Perikanan dan Kelautan Tahun 2025",
      desc: "Sehubungan dengan telah berakhirnya masa seleksi tahap 2 mahasiswa berprestasi Jurusan Perikanan dan Kelautan, berikut kami...",
    },
    {
      href: "https://pik.fp.unila.ac.id/2025/07/16/informasi-banding-peserta-pkkmb-2024/",
      title: "Informasi Banding Peserta PKKMB 2024",
      desc: "diberitahukan kepada mahasiswa peserta PKKMB Tahun 2024 yang akan mengajukan banding kelulusan dapat mengajukan banding...",
    },
  ];

  useEffect(() => {
    // Ambil data user dari localStorage
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userData) {
      setUser(JSON.parse(userData));
    }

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

  if (!user) {
    return <div>Loading...</div>;
  }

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
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center ${
                    sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                  } rounded-lg text-white ${item.active ? "bg-[#0026A0] font-semibold" : "hover:bg-[#0026A0]"}`}
                >
                  <span className="material-icons mr-3 text-2xl">{item.icon}</span>
                  {sidebarOpen && item.label}
                </Link>
              </li>
            ))}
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
          <div className="flex items-center space-x-3 relative min-w-[130px]" ref={profileRef}>
            <span className="font-medium">Mahasiswa</span>
            <span
              className="material-icons cursor-pointer select-none"
              onClick={() => setOpenProfile(!openProfile)}
            >
              account_circle
            </span>
            {openProfile && (
              <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
                <Link
                  href="/mahasiswa/profil"
                  className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
                >
                  <span className="material-icons text-lg text-gray-400 mr-1">person</span>
                  Profil
                </Link>
                <hr className="my-2 border-gray-200" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full text-left px-5 py-2 text-gray-700 hover:bg-gray-100 transition rounded-none"
                >
                  <span className="material-icons text-lg text-gray-400">logout</span>
                  Keluar
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 px-8 ">
          <h1 className="text-2xl font-bold mt-6 mb-6 font-poppins">Dashboard</h1>

          {/* Card Mahasiswa */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10">
            <div className="flex items-center">
              <div className="w-25 h-25 flex items-center justify-center mr-6">
                <img src="/avatar.png" alt="Avatar" />
              </div>
              <div>
                <div className="font-bold text-lg mb-2">
                  {user.name || 'Nama Mahasiswa'}
                </div>
                <div className="text-sm text-gray-700 mb-1">
                  NPM. {user.npm || 'NPM Mahasiswa'} (Aktif)
                </div>
                <div className="text-sm text-gray-700 mb-1">
                  {user.program_studi || 'Program Studi'}
                </div>
                <div className="text-sm text-gray-700 mb-1">
                  Semester {user.semester || '0'}
                </div>
              </div>
              <div className="text-sm mt-9 ml-30 space-y-1">
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Pembimbing 1 </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700">Wahyu Eko Sulistiono, S.T., M.Sc.</span>
                </div>
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Pembimbing 2 </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700">Ir. Titin Yulianti, S.T., M.Eng.</span>
                </div>
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Penguji </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700">Mona Arif Muda, S.T., M.T.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {statCards.map((card, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="bg-[#E3F0FF] rounded-lg p-2">
                    <span className={`material-icons text-[#3B82F6] ${card.iconClass}`}>{card.icon}</span>
                  </div>
                  <span className="font-bold text-2xl text-gray-900 mt-1">{card.value}</span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-700 mt-4">{card.title}</div>
                  <div className="text-sm text-gray-500">{card.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Berita & Informasi Akademik */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="font-bold text-lg mb-2 flex items-center">
              <span className="material-icons text-[#3F87F5] mr-2">info</span>
              Pengumuman & Informasi Akademik
            </div>
            <hr className="w-full border-gray-100 mb-4" />

            {announcements.map((a) => (
              <div key={a.href} className="mb-8">
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-blue-500"
                >
                  {a.title}
                </a>
                <div className="text-sm text-gray-700 mt-2">
                  {a.desc}
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          Copyright 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
