"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import ModalBimbingan from "./components/modal-bimbingan";
import SidebarMahasiswa from '@/components/layout/mahasiswa/SidebarMahasiswa';
import HeaderMahasiswa from '@/components/layout/mahasiswa/HeaderMahasiswa';

export default function Bimbingan() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // State for bimbingan data
  const [showModal, setShowModal] = useState(false);
  const [editingBimbingan, setEditingBimbingan] = useState(null);
  const [bimbinganData, setBimbinganData] = useState([]);

  // Current logged in user (in a real app, this would come from auth context)
  const currentUser = {
    id: 1,
    name: "Gibran Alfarabi",
    npm: "2115061034"
  };

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [query, setQuery] = useState("");

  const handleDelete = (id) => {
    setBimbinganData((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      const newTotalPages = Math.ceil(updated.length / itemsPerPage) || 1;
      setCurrentPage((p) => Math.min(p, newTotalPages));
      return updated;
    });
  };

  const handleSaveBimbingan = (bimbinganData, id) => {
    if (id) {
      // Update existing bimbingan
      setBimbinganData(prev => 
        prev.map(item => 
          item.id === id 
            ? { 
                ...item,
                ...bimbinganData,
                id: id,
                userId: currentUser.id,
                nama: currentUser.name,
                npm: currentUser.npm
              } 
            : item
        )
      );
    } else {
      // Add new bimbingan
      const bimbinganWithId = {
        ...bimbinganData,
        id: Date.now(),
        nama: currentUser.name,
        npm: currentUser.npm,
        status: 'Menunggu',
        peranDosen: bimbinganData.peranDosen || 'Dosen Pembimbing 1',
        file: bimbinganData.file || null
      };
      
      setBimbinganData(prev => [bimbinganWithId, ...prev]);
    }
    setShowModal(false);
    setEditingBimbingan(null);
  };

  const handleEdit = (bimbingan) => {
    setEditingBimbingan(bimbingan);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setEditingBimbingan(null);
    setShowModal(true);
  };

  // Filter data by search query
  const q = query.trim().toLowerCase();
  const filteredData = q
    ? bimbinganData.filter((item) =>
        [item.nama, item.dosen, item.peranDosen, item.keterangan, item.file, item.tanggal]
          .map((v) => String(v).toLowerCase())
          .some((text) => text.includes(q))
      )
    : bimbinganData;

  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  // Pagination logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData
    .slice(startIndex, endIndex)
    .map((item, index) => ({
      ...item,
      no: startIndex + index + 1 // Update the 'no' based on pagination
    }));

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SidebarMahasiswa isOpen={sidebarOpen} onToggle={toggleSidebar} activeLink="/mahasiswa/bimbingan" />
      
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <HeaderMahasiswa onToggleSidebar={toggleSidebar} />

        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 font-poppins">Bimbingan Mahasiswa</h1>
          {/* Action Bar */}
          <div className="flex justify-end mb-3">
            <button
              onClick={handleAddNew}
              className="bg-[#3F87F5] text-white px-2 py-1.5 rounded text-sm font-medium hover:bg-blue-700 hover:cursor-pointer"
            >
              + Tambah
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Bimbingan</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian bimbingan"
                />
              </div>
            </div>

            {/* Tabel Bimbingan */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3 w-[40px]">No</th>
                    <th className="px-4 py-3 w-[130px]">Nama</th>
                    <th className="px-4 py-3 w-[100px]">Tanggal</th>
                    <th className="px-4 py-3 w-[190px]">Dosen yang Dituju</th>
                    <th className="px-4 py-3 w-[150px]">Peran Dosen</th>
                    <th className="px-4 py-3 w-[210px]">Keterangan</th>
                    <th className="px-4 py-3 pl-6">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0">
                        <td className="px-4 py-3 text-center">{item.no}</td>
                        <td className="px-4 py-3">{item.nama}</td>
                        <td className="px-4 py-3">
                          {new Date(item.tanggal).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="px-4 py-3">{item.dosen}</td>
                        <td className="px-4 py-3">{item.peranDosen || '-'}</td>
                        <td className="px-4 py-3">{item.keterangan}</td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            <button 
                              className="text-blue-500 hover:text-blue-700 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(item);
                              }}
                            >
                              <span className="material-icons text-lg">edit</span>
                            </button>
                            <button 
                              className="text-red-500 hover:text-red-700 cursor-pointer"
                              onClick={() => {
                                if (window.confirm('Apakah Anda yakin ingin menghapus bimbingan ini?')) {
                                  setBimbinganData(prev => prev.filter(b => b.id !== item.id));
                                }
                              }}
                            >
                              <span className="material-icons text-lg">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-6 text-center text-gray-500">
                        Tidak ada data bimbingan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} bimbingan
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
        <footer className="bg-[#EEEEEE] py-5 mt-10 shadow text-center text-xs text-gray-800">
          Copyright 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>

      {showModal && (
        <ModalBimbingan 
          onClose={() => {
            setShowModal(false);
            setEditingBimbingan(null);
          }} 
          onSave={handleSaveBimbingan}
          initialData={editingBimbingan}
          isEditMode={!!editingBimbingan}
        />
      )}
    </div>
  );
}
