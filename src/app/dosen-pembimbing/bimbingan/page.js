"use client";

import { useState, useMemo, useRef } from "react";
import Sidebar from "@/components/layout/dosen-pembimbing/SidebarDosenPembimbing";
import Header from "@/components/layout/dosen-pembimbing/HeaderDosenPembimbing";
import CommentModal from "@/components/modals/CommentModal";

export default function BimbinganDosenPembimbing() {
    const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalState, setModalState] = useState({
    isOpen: false,
    selectedBimbingan: null,
    comment: "",
    selectedFile: null
  });
  
  const fileInputRef = useRef(null);
  const itemsPerPage = 5;

  // Sample data - in a real app, this would come from an API
  const [bimbinganData, setBimbinganData] = useState([
    {
      id: 1,
      nama: "Ahmad Fauzi",
      npm: "2015061012",
      prodi: "Teknik Informatika",
      tujuanBimbingan: "Seminar Proposal",
      tanggal: "2025-10-28",
      peranDosen: "Pembimbing 1",
      status: "Disetujui"
    },
    {
      id: 2,
      nama: "Dewi Lestari",
      npm: "2015061013",
      prodi: "Sistem Informasi",
      tujuanBimbingan: "Seminar Hasil",
      tanggal: "2025-10-25",
      peranDosen: "Pembimbing 1",
      status: "Menunggu"
    },
    {
      id: 3,
      nama: "Budi Santoso",
      npm: "2015061014",
      prodi: "Teknik Informatika",
      tujuanBimbingan: "Seminar Hasil",
      tanggal: "2025-10-20",
      peranDosen: "Pembimbing 2",
      status: "Ditolak"
    },
    {
      id: 4,
      nama: "Citra Ayu",
      npm: "2015061015",
      prodi: "Sistem Informasi",
      tujuanBimbingan: "Ujian Komprehensif",
      tanggal: "2025-10-18",
      peranDosen: "Pembimbing 1",
      status: "Disetujui"
    },
    {
      id: 5,
      nama: "Eko Prasetyo",
      npm: "2015061016",
      prodi: "Teknik Informatika",
      tujuanBimbingan: "Ujian Komprehensif",
      tanggal: "2025-10-15",
      peranDosen: "Pembimbing 2",
      status: "Disetujui"
    }
  ]);

  // Filter data based on search query
  const filteredData = useMemo(() => {
    return bimbinganData.filter(item => 
      item.nama.toLowerCase().includes(query.toLowerCase()) ||
      item.npm.toLowerCase().includes(query.toLowerCase()) ||
      item.prodi.toLowerCase().includes(query.toLowerCase()) ||
      item.tujuanBimbingan.toLowerCase().includes(query.toLowerCase()) ||
      item.peranDosen.toLowerCase().includes(query.toLowerCase()) ||
      item.tanggal.toLowerCase().includes(query.toLowerCase())
    );
  }, [bimbinganData, query]);

  // Pagination logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredData.slice(startIndex, endIndex);

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Disetujui':
        return <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Disetujui</span>;
      case 'Menunggu':
        return <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">Menunggu</span>;
      case 'Ditolak':
        return <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">Ditolak</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">{status}</span>;
    }
  };

  const handleEditClick = (bimbingan) => {
    setModalState({
      ...modalState,
      isOpen: true,
      selectedBimbingan: bimbingan,
      comment: "",
      selectedFile: null
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setModalState(prev => ({
        ...prev,
        selectedFile: file
      }));
    }
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    // Here you would typically make an API call to submit the comment and file
    console.log('Submitting comment:', { 
      bimbinganId: modalState.selectedBimbingan.id, 
      comment: modalState.comment,
      file: modalState.selectedFile ? modalState.selectedFile.name : null
    });
    
    // Close modal
    setModalState({
      ...modalState,
      isOpen: false,
      comment: "",
      selectedFile: null
    });
  };

  const handleCloseModal = () => {
    setModalState({
      ...modalState,
      isOpen: false,
      comment: "",
      selectedFile: null
    });
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
                    profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
        />

        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-6 font-poppins">Bimbingan</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Bimbingan</h2>
              <div className="flex items-center">
                <div>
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
            </div>

            {/* Tabel Bimbingan */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[150px]">Nama</th>
                    <th className="px-4 py-3">NPM</th>
                    <th className="px-4 py-3">Program Studi</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3">Peran Dosen</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentItems.length > 0 ? (
                    currentItems.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{startIndex + index + 1}</td>
                        <td className="px-4 py-3 font-medium">{item.nama}</td>
                        <td className="px-4 py-3">{item.npm}</td>
                        <td className="px-4 py-3">{item.prodi}</td>
                        <td className="px-4 py-3">
                            {new Date(item.tanggal).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </td>
                        <td className="px-4 py-3">{item.peranDosen}</td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center space-x-2">
                            <button 
                              className="text-blue-600 hover:text-blue-800 cursor-pointer"
                              title="Beri Komentar"
                              onClick={() => handleEditClick(item)}
                            >
                              <span className="material-icons text-lg">edit</span>
                            </button>
                            <button 
                              className="text-blue-600 hover:text-blue-800 cursor-pointer"
                              title="Unduh"
                            >
                              <span className="material-icons text-lg">download</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="px-4 py-4 text-center text-gray-500">
                        Tidak ada data bimbingan
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Info */}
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
          Copyright © 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>

      {/* Comment Modal */}
      <CommentModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        bimbingan={modalState.selectedBimbingan}
        comment={modalState.comment}
        setComment={(value) => setModalState({...modalState, comment: value})}
        onFileChange={handleFileChange}
        onSubmit={handleSubmitComment}
        selectedFileName={modalState.selectedFile?.name}
        file={modalState.selectedFile}
        removeFile={() => setModalState({...modalState, selectedFile: null})}
      />
    </div>
  );
}