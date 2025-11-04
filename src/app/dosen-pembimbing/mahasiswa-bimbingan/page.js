"use client";
import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/dosen-pembimbing/SidebarDosenPembimbing";
import Header from "@/components/layout/dosen-pembimbing/HeaderDosenPembimbing";

export default function MahasiswaBimbingan() {
    const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [mahasiswaData, setMahasiswaData] = useState([
    {
      id: 1,
      nama: "Gibran Alfarabi",
      npm: "2015061012",
      prodi: "Teknik Informatika",
      semester: "Semester 8",
      batch: "Batch 1",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 2,
      nama: "Budi Santoso",
      npm: "2015061013",
      prodi: "Sistem Informasi",
      semester: "Semester 8",
      batch: "Batch 2",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 3,
      nama: "Ani Lestari",
      npm: "2019061014",
      prodi: "Teknik Informatika",
      semester: "Semester 6",
      batch: "Batch 3",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 4,
      nama: "Citra Dewi",
      npm: "2019061015",
      prodi: "Sistem Informasi",
      semester: "Semester 6",
      batch: "Batch 4",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 5,
      nama: "Doni Pratama",
      npm: "2020061016",
      prodi: "Teknik Informatika",
      semester: "Semester 6",
      batch: "Batch 5",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 6,
      nama: "Eva Susanti",
      npm: "2020061017",
      prodi: "Sistem Informasi",
      semester: "Semester 8",
      batch: "Batch 6",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 7,
      nama: "Fajar Setiawan",
      npm: "2020061018",
      prodi: "Teknik Informatika",
      semester: "Semester 6",
      batch: "Batch 1",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 8,
      nama: "Gita Wulandari",
      npm: "2021061019",
      prodi: "Sistem Informasi",
      semester: "Semester 2",
      batch: "Batch 1",
      peranDosen: "Pembimbing 1"
    },
    {
      id: 9,
      nama: "Cahya Putri",
      npm: "2020061016",
      prodi: "Teknik Informatika",
      semester: "Semester 8",
      batch: "Batch 5",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 10,
      nama: "Eva",
      npm: "2020061016",
      prodi: "Teknik Informatika",
      semester: "Semester 8",
      batch: "Batch 5",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 11,
      nama: "Fajar Setiawan",
      npm: "2020061016",
      prodi: "Teknik Informatika",
      semester: "Semester 6",
      batch: "Batch 5",
      peranDosen: "Pembimbing 2"
    },
    {
      id: 12,
      nama: "Gita Wulandari",
      npm: "2020061016",
      prodi: "Teknik Informatika",
      semester: "Semester 6",
      batch: "Batch 5",
      peranDosen: "Pembimbing 2"
    }
  ]);

  const itemsPerPage = 10;

  // Filter data based on search query
  const filteredData = mahasiswaData.filter(
    (item) =>
      item.nama.toLowerCase().includes(query.toLowerCase()) ||
      item.npm.toLowerCase().includes(query.toLowerCase()) ||
      item.prodi.toLowerCase().includes(query.toLowerCase()) ||
      item.batch.toLowerCase().includes(query.toLowerCase()) ||
      item.peranDosen.toLowerCase().includes(query.toLowerCase()) ||
      item.semester.toLowerCase().includes(query.toLowerCase())  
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

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
                    profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
        />
        
        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-6 font-poppins">Mahasiswa Bimbingan</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Mahasiswa Bimbingan</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian mahasiswa bimbingan"
                />
              </div>
            </div>

            {/* Tabel Mahasiswa Bimbingan */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3 ">No</th>
                    <th className="px-4 py-3 min-w-[150px]">Nama</th>
                    <th className="px-4 py-3">NPM</th>
                    <th className="px-4 py-3">Program Studi</th>
                    <th className="px-4 py-3">Semester</th>
                    <th className="px-4 py-3">Batch</th>
                    <th className="px-4 py-3 ">Peran Dosen</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item, index) => (
                      <tr 
                        key={item.id} 
                        className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-center">{startIndex + index + 1}</td>
                        <td className="px-4 py-3 font-medium">{item.nama}</td>
                        <td className="px-4 py-3">{item.npm}</td>
                        <td className="px-4 py-3">{item.prodi}</td>
                        <td className="px-4 py-3"> {item.semester}</td>
                        <td className="px-4 py-3">{item.batch}</td>
                        <td className="px-4 py-3">{item.peranDosen}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                        Tidak ada data mahasiswa bimbingan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Info */}
            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} mahasiswa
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

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          Copyright © 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
