"use client";
import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/layout/dosen-pembimbing/SidebarDosenPembimbing";
import Header from "@/components/layout/dosen-pembimbing/HeaderDosenPembimbing";

export default function DashboardDosenPembimbing() {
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
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div
        className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}
      >
        <Header 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
        />

        {/* Content */}
        <main className="flex-1 px-8 ">
          <h1 className="text-xl font-bold mt-6 mb-6 font-poppins">Dashboard</h1>

          {/* Card Dosen */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10">
            <div className="flex items-center">
              <div className="w-25 h-25 flex items-center justify-center mr-6">
                <img src="/avatar.png" alt="Avatar" />
              </div>
              <div>
                <div className="font-bold text-lg mb-2">Ferry Irwandi, S.E., M.M., M.B.A., Ph.D.</div>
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
