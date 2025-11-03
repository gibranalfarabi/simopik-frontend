"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Link from "next/link";
import ModalPengajuan from "./components/modal-pengajuan";
import SidebarMahasiswa from '@/components/layout/mahasiswa/SidebarMahasiswa';
import HeaderMahasiswa from '@/components/layout/mahasiswa/HeaderMahasiswa';

function PengajuanContent({ user, onLogout }) {
  // All state and hooks at the top
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [pengajuanData, setPengajuanData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingPengajuan, setEditingPengajuan] = useState(null);
  const router = useRouter();

  // Effect for query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  const statusToColor = {
    Disetujui: "bg-green-500",
    Diperiksa: "bg-yellow-400",
    Diajukan: "bg-gray-400",
    Ditolak: "bg-red-500",
  };

  // Format date to YYYY-MM-DD for input type="date"
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // Return as is if invalid date
    return date.toISOString().split('T')[0];
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // Return as is if invalid date
    return date.toLocaleDateString('id-ID');
  };

  // Handle save pengajuan (both add and edit)
  const handleSavePengajuan = (data) => {
    if (editingPengajuan) {
      // Update existing pengajuan
      setPengajuanData(prev => 
        prev.map(item => 
          item.id === editingPengajuan.id
            ? { 
                ...data,
                id: editingPengajuan.id, // Preserve the original ID
                status: item.status, // Preserve the original status
                tanggal: item.tanggal, // Preserve the original date
                no: item.no // Preserve the original number
              } 
            : item
        )
      );
    } else {
      // Add new pengajuan
      const newPengajuan = {
        ...data,
        id: Date.now(),
        no: pengajuanData.length > 0 ? Math.max(...pengajuanData.map(p => p.no || 0)) + 1 : 1,
        status: 'Diajukan',
        tanggal: new Date().toISOString().split('T')[0] // Store in YYYY-MM-DD format
      };
      
      setPengajuanData(prev => [newPengajuan, ...prev]);
    }
    setShowModal(false);
    setEditingPengajuan(null);
  };

  // Handle edit pengajuan
  const handleEdit = (pengajuan) => {
    // Create a copy of the pengajuan data to avoid reference issues
    const pengajuanData = { 
      ...pengajuan,
      // Convert display date back to YYYY-MM-DD format for the input
      tanggal: formatDateForInput(pengajuan.tanggal)
    };
    console.log('Editing pengajuan data:', pengajuanData); // Debug log
    setEditingPengajuan(pengajuanData);
    setShowModal(true);
  };

  // Handle add new button click
  const handleAddNew = () => {
    setEditingPengajuan(null);
    setShowModal(true);
  };

  // Handle delete pengajuan
  const handleDelete = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pengajuan ini?')) {
      setPengajuanData(prev => prev.filter(item => item.id !== id));
    }
  };

  // Filter data by search query (case-insensitive) across several columns
  const q = query.trim().toLowerCase();
  const filteredData = q
    ? pengajuanData.filter((item) =>
        [item.no, item.nama, item.npm, item.prodi, item.jenis, item.status]
          .map((v) => String(v).toLowerCase())
          .some((text) => text.includes(q))
      )
    : pengajuanData;

  // Reset to first page when query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <SidebarMahasiswa isOpen={sidebarOpen} onToggle={toggleSidebar} activeLink="/mahasiswa/pengajuan" />
      
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-100`}>
        <HeaderMahasiswa onToggleSidebar={toggleSidebar} />
        
        <main className="flex-1 px-8 py-6">
          <h1 className="text-xl font-semibold text-gray-900">Pengajuan Mahasiswa</h1>
          {/* Action Bar */}
          <div className="flex justify-end mb-3">
            <button 
              className="bg-[#3F87F5] text-white px-2 py-1.5 rounded text-sm font-medium hover:bg-blue-700 hover:cursor-pointer" 
              onClick={handleAddNew}
            >
              + Tambah
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Pengajuan</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian pengajuan"
                />
              </div>
            </div>

            {/* Tabel Pengajuan */}
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  <th className="px-3 py-2">No</th>
                  <th className="px-3 py-2">Nama</th>
                  <th className="px-3 py-2">NPM</th>
                  <th className="px-3 py-2">Program Studi</th>
                  <th className="px-3 py-2">Jenis Pengajuan</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2 pl-6">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {visibleData.length > 0 ? (
                  visibleData.map((item, index) => (
                    <tr key={`${item.id || index}-${item.no}`} className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0">
                      <td className="px-3 py-2 text-center">{item.no}</td>
                      <td className="px-3 py-2">{item.nama}</td>
                      <td className="px-3 py-2">{item.npm}</td>
                      <td className="px-3 py-2">{item.prodi}</td>
                      <td className="px-3 py-2">{item.jenis}</td>
                      <td className="px-3 py-2 flex items-center space-x-2">
                        <span className={`w-3 h-3 rounded-full ${statusToColor[item.status] || "bg-gray-400"}`}></span>
                        <span>{item.status}</span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center space-x-2">
                          <button 
                            key={`edit-${item.id || index}`}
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
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(item.id);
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
                      Tidak ada data pengajuan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} pengajuan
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
          Copyright 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>

      {/* Modal */}
      {showModal && (
        <ModalPengajuan 
          onClose={() => {
            setShowModal(false);
            setEditingPengajuan(null);
          }} 
          initialData={editingPengajuan}
          isEditMode={!!editingPengajuan}
          onSave={handleSavePengajuan}
        />
      )}
    </div>
  );
}

function PengajuanMahasiswa() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Check if user is logged in
  useEffect(() => {
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push('/login');
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (isLoading || !user) {
    return <div className="flex justify-center items-center min-h-screen">Memuat...</div>;
  }

  return <PengajuanContent user={user} onLogout={handleLogout} />;
}

export default PengajuanMahasiswa;
