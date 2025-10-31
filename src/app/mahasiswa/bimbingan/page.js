"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import ModalBimbingan from "./components/modal-bimbingan";

export default function Bimbingan() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);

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

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    if (openProfile) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openProfile]);

  // Filter data by search query
  const q = query.trim().toLowerCase();
  const filteredData = q
    ? bimbinganData.filter((item) =>
        [item.nama, item.dosen, item.peranDosen, item.keterangan, item.file]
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
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-20"} bg-[#050C9C] flex flex-col justify-between py-4 px-4 fixed top-0 left-0 bottom-0 z-20`}>
        <div>
          <div className={`flex items-center cursor-pointer ${sidebarOpen ? "mb-3" : "mb-6 justify-center"}`}>
            <img src="/logo.png" alt="Logo" className="h-10 mr-3" />
            {sidebarOpen && (
              <div>
                <span className="block text-white font-bold leading-tight font-poppins text-[12px]">
                  Sistem Monitoring Skripsi Jurusan Perikanan dan Kelautan
                </span>
              </div>
            )}
          </div>
          <hr className="w-full border-t-2 border-white mb-6" />
          <ul className={`space-y-2 ${sidebarOpen ? "" : "flex flex-col items-center"}`}>
            <li><Link href="/mahasiswa" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">dashboard</span>{sidebarOpen && "Dashboard"}</Link></li>
            <li><Link href="/mahasiswa/pengajuan" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">assignment</span>{sidebarOpen && "Pengajuan"}</Link></li>
            <li><Link href="/mahasiswa/bimbingan" className="flex items-center px-4 py-3 rounded-lg text-white bg-[#0026A0] font-semibold"><span className="material-icons mr-3 text-2xl">groups</span>{sidebarOpen && "Bimbingan"}</Link></li>
            <li><Link href="/mahasiswa/riwayat-bimbingan" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">menu_book</span>{sidebarOpen && "Riwayat Bimbingan"}</Link></li>
            <li><Link href="/mahasiswa/jadwal-seminar" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">event_note</span>{sidebarOpen && "Jadwal Seminar"}</Link></li>
          </ul>
        </div>

        <div>
          <Link href="/login" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]">
            <span className="material-icons mr-3 text-2xl">logout</span>
            {sidebarOpen && "Keluar"}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        {/* Header */}
        <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4.5 shadow">
          <button className="material-icons text-gray-700 cursor-pointer" onClick={() => setSidebarOpen(!sidebarOpen)}>menu</button>
          <div className="flex items-center space-x-3 relative min-w-[130px]" ref={profileRef}>
            <span className="font-medium">Mahasiswa</span>
            <span className="material-icons cursor-pointer select-none" onClick={() => setOpenProfile(!openProfile)}>account_circle</span>
            {openProfile && (
              <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
                <Link href="/mahasiswa/profil" className="flex items-center gap-3 w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition"><span className="material-icons text-lg text-gray-400 mr-1">person</span>Profil</Link>
                <hr className="my-2 border-gray-200" />
                <Link href="/login" className="flex items-center gap-3 w-full px-5 py-2 text-gray-700 hover:bg-gray-100 transition"><span className="material-icons text-lg text-gray-400">logout</span>Keluar</Link>
              </div>
            )}
          </div>
        </header>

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
                  className="border rounded px-3 py-1.5 text-sm"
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
                  <tr className="bg-gray-100 text-left">
                    <th className="px-4 py-3 w-[40px]">No</th>
                    <th className="px-4 py-3 w-[130px]">Nama</th>
                    <th className="px-4 py-3 w-[100px]">Tanggal</th>
                    <th className="px-4 py-3 w-[190px]">Dosen yang Dituju</th>
                    <th className="px-4 py-3 w-[130px]">Peran Dosen</th>
                    <th className="px-4 py-3 w-[230px]">Keterangan</th>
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
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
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
