"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import DetailRiwayatModal from "./components/detail-riwayat";
import SidebarMahasiswa from '@/components/layout/mahasiswa/SidebarMahasiswa';
import HeaderMahasiswa from '@/components/layout/mahasiswa/HeaderMahasiswa';

export default function RiwayatBimbingan() {
  // State declarations
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRiwayat, setSelectedRiwayat] = useState(null);
  const [riwayatData, setRiwayatData] = useState([
    {
      id: 1,
      nama: "Gibran Alfarabi",
      tanggal: "2025-10-30",
      dosen: "Dr. Ahmad S.T., M.T.",
      keterangan: "Bimbingan proposal sudah baik, lanjutkan ke tahap berikutnya.",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 2,
      nama: "Gibran Alfarabi",
      tanggal: "2025-10-25",
      dosen: "Dr. Siti M.Kom.",
      keterangan: "Perlu revisi pada bab 3, silakan perbaiki dan ajukan kembali.",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 3,
      nama: "Gibran Alfarabi",
      tanggal: "2025-10-20",
      dosen: "Dr. Ahmad S.T., M.T.",
      keterangan: "Pembahasan latar belakang sudah baik, lanjutkan ke pembahasan metode penelitian.",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 4,
      nama: "Gibran Alfarabi",
      tanggal: "2025-10-15",
      dosen: "Dr. Siti M.Kom.",
      keterangan: "Revisi bab 2 sudah sesuai, lanjutkan ke bab 3.",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 5,
      nama: "Gibran Alfarabi",
      tanggal: "2025-10-10",
      dosen: "Dr. Ahmad S.T., M.T.",
      keterangan: "Judul disetujui, silakan lanjutkan ke pembuatan proposal.",
      peranDosen: "Pembimbing 1"
    }
  ]);

  const itemsPerPage = 10;

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // Authentication check
  useEffect(() => {
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      window.location.href = '/login';
    }
    setIsLoading(false);
  }, []);

  if (isLoading || !user) {
    return <div className="flex justify-center items-center min-h-screen">Memuat...</div>;
  }

  // Filter data based on search query
  const filteredData = riwayatData.filter(
    (item) =>
      item.nama.toLowerCase().includes(query.toLowerCase()) ||
      item.dosen.toLowerCase().includes(query.toLowerCase()) ||
      item.peranDosen.toLowerCase().includes(query.toLowerCase()) ||
      item.keterangan.toLowerCase().includes(query.toLowerCase()) ||
      item.tanggal.toLowerCase().includes(query.toLowerCase())
  );

  // Pagination logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Profile dropdown is now handled by HeaderMahasiswa

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SidebarMahasiswa isOpen={sidebarOpen} onToggle={toggleSidebar} activeLink="/mahasiswa/riwayat-bimbingan" />
      
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <HeaderMahasiswa onToggleSidebar={toggleSidebar} />
        
        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-10 font-poppins">Riwayat Bimbingan</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Riwayat Bimbingan</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian riwayat bimbingan"
                />
              </div>
            </div>

            {/* Tabel Riwayat Bimbingan */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[130px]">Nama</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3 min-w-[170px]">Dosen Pemeriksa</th>
                    <th className="px-4 py-3 min-w-[130px]">Peran</th>
                    <th className="px-4 py-3">Keterangan</th>
                    <th className="px-4 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0">
                        <td className="px-4 py-3 text-center">{startIndex + index + 1}</td>
                        <td className="px-4 py-3">{item.nama}</td>
                        <td className="px-4 py-3">
                          {new Date(item.tanggal).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="px-4 py-3">{item.dosen}</td>
                        <td className="px-4 py-3">{item.peranDosen}</td>
                        <td className="px-4 py-3" title={item.keterangan}>
                          {item.keterangan}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer"
                              onClick={() => {
                                setSelectedRiwayat(item);
                                setIsModalOpen(true);
                              }}
                              aria-label={`Lihat detail bimbingan ${item.id}`}
                            >
                              <span className="material-icons text-base">visibility</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-4 py-6 text-center text-gray-500">
                        Tidak ada data riwayat bimbingan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} riwayat
            </p>

            {/* Pagination */}
            <div className="flex justify-end items-center gap-2 mt-3">
              <button
                className="flex items-center px-3 py-1 rounded text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
              >
                <span className="material-icons text-sm mr-1">arrow_back</span> Prev
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    className={`px-3 py-1 rounded text-sm select-none ${
                      page === currentPage
                        ? "bg-gray-200 text-gray-900"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                    onClick={() => setCurrentPage(page)}
                    aria-current={page === currentPage ? "page" : undefined}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                className="flex items-center px-3 py-1 rounded text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
              >
                Next <span className="material-icons text-sm ml-1">arrow_forward</span>
              </button>
            </div>
          </div>
        </main>

        {/* Detail Modal */}
        {selectedRiwayat && (
          <DetailRiwayatModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedRiwayat(null);
            }}
            riwayat={selectedRiwayat}
          />
        )}

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          © 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
