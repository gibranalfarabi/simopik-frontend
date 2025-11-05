"use client";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import SidebarMahasiswa from '@/components/layout/mahasiswa/SidebarMahasiswa';
import HeaderMahasiswa from '@/components/layout/mahasiswa/HeaderMahasiswa';

export default function DashboardMahasiswa() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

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

  // Function to fetch latest profile data
  const fetchProfile = async () => {
    try {
      const response = await fetch('https://api.simopik.biz.id/api/mahasiswa/profile/5', {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data) {
        setUser(data);
        // Update localStorage with fresh data
        localStorage.setItem('user', JSON.stringify(data));
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      // Fallback to localStorage if API fails
      const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }
  };

  // Single useEffect for all side effects
  useEffect(() => {
    // Check if user is logged in
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userData) {
      setUser(JSON.parse(userData));
      // Fetch fresh data
      fetchProfile();
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!user) {
    return <div className="flex justify-center items-center min-h-screen">Memuat...</div>;
  }

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SidebarMahasiswa isOpen={sidebarOpen} onToggle={toggleSidebar} />
      
      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-100`}>
        <HeaderMahasiswa onToggleSidebar={toggleSidebar} />

        {/* Content */}
        <main className="flex-1 px-8 ">
          <h1 className="text-xl font-bold mt-6 mb-6 font-poppins">Dashboard</h1>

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
                  NPM. {user.npm || 'NPM Mahasiswa'}
                </div>
                <div className="text-sm text-gray-700 mb-1">
                  {(user.prodi && user.prodi.nama) || user.nama_prodi || 'Program Studi'}
                </div>
                <div className="text-sm text-gray-700 mb-1">
                  Semester {user.semester || '0'}
                </div>
              </div>
              <div className="text-sm mt-9 ml-30 space-y-1">
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Pembimbing 1 </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Pembimbing 2 </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700"></span>
                </div>
                <div className="flex">
                  <span className="font-semibold min-w-[100px]">Penguji </span>
                  <span className="text-center min-w-[20px]">:</span>
                  <span className="text-gray-700"></span>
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
