"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/layout/admin/Sidebar";
import Header from "@/components/layout/admin/Header";
import ModalDataDosen from "@/components/modals/ModalDataDosen";

export default function DataDosen() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDeletingId, setIsDeletingId] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [dosenData, setDosenData] = useState([
    { id: 1, nama: "Dr. Agus Santoso", nip: "197812122005011001", prodi: "Budidaya Perairan",email: "gibranalfarabi21@students.unila.ac.id", peran: "Dosen Pembimbing" },
    { id: 2, nama: "Dr. Siti Aminah", nip: "197901012005012002", prodi: "Ilmu Kelautan",email: "siti@unila.ac.id", peran: "Ketua Jurusan" },
    { id: 3, nama: "Ir. Budi Hartono, M.Eng.", nip: "198002022008011003", prodi: "Teknologi Hasil Perikanan",email: "budi@unila.ac.id", peran: "Koordinator Program Studi" },
    { id: 4, nama: "Dr. Lina Marlina", nip: "198103032009012004", prodi: "Ilmu Kelautan",email: "lina@unila.ac.id", peran: "Dosen Pembimbing" },
    { id: 5, nama: "Dr. Michael Jackson", nip: "199912122009022005", prodi: "Ilmu Kelautan",email: "michael@unila.ac.id", peran: "Dosen Pembimbing" },
  ]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    if (openProfile) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openProfile]);

  const itemsPerPage = 5;
  const filteredData = dosenData.filter((d) =>
    [d.nama, d.nip, d.email, d.peran, d.prodi].join(" ").toLowerCase().includes(query.toLowerCase())
  );
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

  const handleDelete = async (id) => {
    const ok = confirm("Hapus data dosen ini?");
    if (!ok) return;
    try {
      setIsDeletingId(id);
      // TODO: panggil API delete jika tersedia
      setDosenData((prev) => prev.filter((x) => x.id !== id));
    } finally {
      setIsDeletingId(null);
    }
  };

  const handleAddDosen = (newData) => {
    setDosenData((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((x) => x.id)) + 1 : 1;
      return [...prev, { id: nextId, ...newData }];
    });
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        {/* Header */}
        <Header
          onToggle={() => setSidebarOpen((prev) => !prev)}
          openProfile={openProfile}
          setOpenProfile={setOpenProfile}
          profileRef={profileRef}
        />

        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-5 font-poppins">Data Dosen</h1>

          <div className="flex justify-end mb-3 mr-20">
            <button
              onClick={() => setIsAddOpen(true)}
              className="bg-[#3F87F5] text-white px-2 py-1.5 rounded text-sm font-medium hover:bg-blue-700 hover:cursor-pointer"
            >
              + Tambah
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Dosen</h2>
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian data dosen"
                />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[180px]">Nama</th>
                    <th className="px-4 py-3">NIP</th>
                    <th className="px-4 py-3 min-w-[150px]">Program Studi</th>
                    <th className="px-4 py-3 ">Email</th>
                    <th className="px-4 py-3">Peran</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0 overflow-x-auto">
                        <td className="px-4 py-3 text-center">{startIndex + index + 1}</td>
                        <td className="px-4 py-3">{item.nama}</td>
                        <td className="px-4 py-3 ">{item.nip}</td>
                        <td className="px-4 py-3 ">{item.prodi}</td>
                        <td className="px-4 py-3 min-w-[150px]">{item.email}</td>
                        <td className="px-4 py-3 ">{item.peran}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center">
                            <button
                              className="text-red-500 hover:text-red-700 cursor-pointer"
                              onClick={() => handleDelete(item.id)}
                              title="Hapus"
                              aria-label={`Hapus dosen ${item.id}`}
                              disabled={isDeletingId === item.id}
                            >
                              <span className="material-icons text-base">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-4 py-6 text-center text-gray-500">Tidak ada data</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} data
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
                      page === currentPage ? "bg-gray-200 text-gray-900" : "hover:bg-gray-100 text-gray-700"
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
      {isAddOpen && (
        <ModalDataDosen
          isOpen={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          onSave={(data) => {
            handleAddDosen(data);
            setIsAddOpen(false);
          }}
        />
      )}
    </div>
  );
}
