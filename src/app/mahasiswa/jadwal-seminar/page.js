"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import ModalJadwal from "./components/modal-jadwal";

export default function JadwalSeminar() {
  const [showModal, setShowModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editingJadwal, setEditingJadwal] = useState(null);
  const profileRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [query, setQuery] = useState("");

  // Current logged in user (in a real app, this would come from auth context)
  const currentUser = {
    id: 1, // This would come from your auth system
    name: "Gibran Alfarabi",
    npm: "2115061034"
  };

  // Sample data for jadwal seminar with user ownership
  const [jadwalData, setJadwalData] = useState([

  ]);

  const handleSaveJadwal = (formData) => {
    setIsAdding(true);
    try {
      const jadwalToSave = {
        ...formData,
        // Map dosen field to pembimbing for consistency in the data
        pembimbing: formData.dosen,
        userId: currentUser.id,
        nama: currentUser.name,
        npm: currentUser.npm,
        // Ensure we have a default value if dosen is not provided
        dosen: formData.dosen || "Dr. Ahmad S.T., M.T."
      };

      if (editingJadwal) {
        // Update existing jadwal
        setJadwalData(prev => 
          prev.map(item => 
            item.id === editingJadwal.id 
              ? { 
                  ...item, // Keep existing data
                  ...jadwalToSave, // Apply updates
                  id: editingJadwal.id, // Preserve the ID
                  userId: currentUser.id // Ensure user ownership is maintained
                } 
              : item
          )
        );
      } else {
        // Add new jadwal
        setJadwalData(prev => [{
          ...jadwalToSave,
          id: Math.max(0, ...prev.map(j => j.id)) + 1, // Generate new ID
        }, ...prev]);
      }
    } finally {
      setIsAdding(false);
      setEditingJadwal(null);
    }
  };
  
  const handleEdit = (jadwal) => {
    setEditingJadwal(jadwal);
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

  const handleDelete = (id, userId, e) => {
    e.stopPropagation();
    // Check if the schedule belongs to the current user
    if (userId !== currentUser.id) {
      alert('Anda tidak memiliki izin untuk menghapus jadwal ini');
      return;
    }
    
    if (window.confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
      setJadwalData(prev => prev.filter(item => item.id !== id));
    }
  };

  // Check if a schedule can be edited by current user
  const canEdit = (userId) => {
    return userId === currentUser.id;
  };

  // Filter data by search query
  const q = query.trim().toLowerCase();
  const filteredData = q
    ? jadwalData.filter((item) =>
        [item.nama, item.pembimbing, item.keterangan, item.hari, item.tanggal, item.jam, item.ruangan]
          .map((v) => String(v).toLowerCase())
          .some((text) => text.includes(q))
      )
    : jadwalData;

  // Pagination logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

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
            <li><Link href="/mahasiswa/bimbingan" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">groups</span>{sidebarOpen && "Bimbingan"}</Link></li>
            <li><Link href="/mahasiswa/riwayat-bimbingan" className="flex items-center px-4 py-3 rounded-lg text-white hover:bg-[#0026A0]"><span className="material-icons mr-3 text-2xl">menu_book</span>{sidebarOpen && "Riwayat Bimbingan"}</Link></li>
            <li><Link href="/mahasiswa/jadwal-seminar" className="flex items-center px-4 py-3 rounded-lg text-white bg-[#0026A0] font-semibold"><span className="material-icons mr-3 text-2xl">event_note</span>{sidebarOpen && "Jadwal Seminar"}</Link></li>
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
          <h1 className="text-xl font-bold mt-6 font-poppins">Jadwal Seminar</h1>
          
          {/* Action Bar */}
          <div className="flex justify-end mb-3">
            <button 
              onClick={() => {
                // Check if user already has a schedule when adding new
                if (!editingJadwal) {
                  const hasExistingSchedule = jadwalData.some(
                    item => item.userId === currentUser.id
                  );
                  
                  if (hasExistingSchedule) {
                    alert('Anda sudah memiliki jadwal. Setiap mahasiswa hanya dapat membuat satu jadwal.');
                    return;
                  }
                }
                setShowModal(true);
              }}
              className="bg-[#3F87F5] text-white px-2 py-1.5 rounded text-sm font-medium hover:bg-blue-700 hover:cursor-pointer"
              disabled={isAdding}
            >
              {isAdding ? 'Menyimpan...' : editingJadwal ? 'Edit Jadwal' : '+ Tambah'}
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold">Daftar Jadwal Seminar</h2>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Cari jadwal..."
                className="border border-gray-300 rounded px-3 py-1.5 text-sm w-64"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Pencarian jadwal seminar"
              />
            </div>
          </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 w-[130px]">Nama</th>
                    <th className="px-4 py-3 w-[160px]">Pembimbing</th>
                    <th className="px-4 py-3">Keterangan</th>
                    <th className="px-4 py-3">Hari/Tanggal</th>
                    <th className="px-4 py-3">Jam</th>
                    <th className="px-4 py-3 w-[130px]">Ruangan</th>
                    <th className="px-4 py-3 pl-6">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item, index) => (
                      <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3">{startIndex + index + 1}</td>
                        <td className="px-4 py-3">{item.nama}</td>
                        <td className="px-4 py-3">{item.pembimbing}</td>
                        <td className="px-4 py-3">{item.keterangan}</td>
                        <td className="px-4 py-3">
                          <div>{item.hari}</div>
                          <div className="text-sm">
                            {new Date(item.tanggal).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric'
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3">{item.jam}</td>
                        <td className="px-4 py-3">{item.ruangan}</td>
                        <td className="px-4 py-3">
                          <div className="flex space-x-2">
                            {canEdit(item.userId) && (
                              <>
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
                                  onClick={(e) => handleDelete(item.id, item.userId, e)}
                                >
                                  <span className="material-icons text-lg">delete</span>
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-4 py-6 text-center text-gray-500">
                        Tidak ada data jadwal seminar
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} jadwal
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
      
      {/* Modal Tambah Jadwal */}
      {showModal && (
        <ModalJadwal 
          onClose={() => {
            setShowModal(false);
            setEditingJadwal(null);
          }} 
          onSave={handleSaveJadwal}
          initialData={editingJadwal}
        />
      )}
    </div>
  );
}
