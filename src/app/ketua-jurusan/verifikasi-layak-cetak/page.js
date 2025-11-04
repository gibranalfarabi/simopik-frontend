"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Sidebar from '@/components/layout/ketua-jurusan/Sidebar';
import Header from '@/components/layout/ketua-jurusan/Header';
import DetailUsulanModal from '@/components/modals/DetailUsulanModal';
import AcceptProposalModal from '@/components/modals/AcceptProposalModal';
import RejectProposalModal from '@/components/modals/RejectProposalModal';

export default function VerifikasiLayakCetak() {
  // State declarations
    const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  
  // Sample dosen list - replace with actual API call
  const [dosenList, setDosenList] = useState([
    { id: 1, nama: 'Prof. Dr. Anwar Kasim, M.Sc', nidn: '0011123456' },
    { id: 2, nama: 'Dr. Rina Mulyani, S.Pi, M.Si', nidn: '0022123456' },
    { id: 3, nama: 'Dr. Fauzi Rahman, S.Pi, M.Si', nidn: '0033123456' },
    { id: 4, nama: 'Dr. Yuli Andriani, S.Pi, M.Si', nidn: '0044123456' },
    { id: 5, nama: 'Dr. Ir. Agus Sudaryanto, M.Si', nidn: '0055123456' },
    { id: 6, nama: 'Dr. Maya Sari, S.TP, M.Si', nidn: '0066123456' },
  ]);
  
  // Sample data - replace with actual API call
  const [proposalData, setProposalData] = useState([
    {
      id: 1,
      nama: "Ridho Ahmad",
      npm: "2115061032",
      programStudi: "Ilmu Kelautan",
      judul: "Analisis Kualitas Air Laut di Pesisir Padang Menggunakan Metode Spektrofotometri",
      tanggal: "04/11/2025",
      status: "Menunggu Verifikasi",
      ipk: "3.75",
      sks: "120",
      dosenKonsultasi: "Dr. Budi Santoso, S.Pi, M.Si",
      instansi: "-",
      pembimbing1: "Prof. Dr. Anwar Kasim, M.Sc",
      pembimbing2: "Dr. Rina Mulyani, S.Pi, M.Si"
    },
    {
      id: 2,
      nama: "Siti Dewi",
      npm: "2115061033",
      programStudi: "Budidaya Perairan",
      judul: "Pengaruh Pemberian Pakan Alami Terhadap Pertumbuhan Ikan Nila",
      tanggal: "05/11/2025",
      status: "Menunggu Verifikasi",
      ipk: "3.50",
      sks: "118",
      dosenKonsultasi: "Dr. Ani Lestari, S.Pi, M.Si",
      instansi: "-",
      pembimbing1: "Dr. Fauzi Rahman, S.Pi, M.Si",
      pembimbing2: "Dr. Yuli Andriani, S.Pi, M.Si"
    },
    {
      id: 3,
      nama: "Budi Santoso",
      npm: "2115061034",
      programStudi: "Teknologi Hasil Perikanan",
      judul: "Pemanfaatan Limbah Ikan Sebagai Bahan Baku Pembuatan Kerupuk",
      tanggal: "06/11/2025",
      status: "Menunggu Verifikasi",
      ipk: "3.25",
      sks: "115",
      dosenKonsultasi: "Dr. Eko Prasetyo, S.TP, M.Si",
      instansi: "PT. Sumber Laut Sejahtera",
      pembimbing1: "Dr. Ir. Agus Sudaryanto, M.Si",
      pembimbing2: "Dr. Maya Sari, S.TP, M.Si"
    },
    {
      id: 4,
      nama: "Siti Rahayu",
      npm: "2115061035",
      programStudi: "Ilmu Kelautan",
      judul: "Pemetaan Sebaran Terumbu Karang di Kepulauan Mentawai",
      tanggal: "07/11/2025",
      status: "Menunggu Verifikasi",
      ipk: "3.60",
      sks: "122",
      dosenKonsultasi: "Dr. Rudi Setiawan, S.Pi, M.Si",
      instansi: "-",
      pembimbing1: "Dr. Ir. Bambang Susanto, M.Si",
      pembimbing2: "Dr. Siti Aminah, S.Pi, M.Si"
    },
    {
      id: 5,
      nama: "Rudi Hermawan",
      npm: "2115061036",
      programStudi: "Budidaya Perairan",
      judul: "Analisis Kualitas Air Tambak Udang Vaname dengan Sistem Intensif",
      tanggal: "08/11/2025",
      status: "Menunggu Verifikasi",
      ipk: "3.80",
      sks: "125",
      dosenKonsultasi: "Dr. Ahmad Yani, S.Pi, M.Si",
      instansi: "-",
      pembimbing1: "Dr. Ir. Joko Santoso, M.Si",
      pembimbing2: "Dr. Ratna Sari, S.Pi, M.Si"
    }
  ]);

  const itemsPerPage = 5;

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
  const filteredData = proposalData.filter(
    (item) =>
      item.nama.toLowerCase().includes(query.toLowerCase()) ||
      item.judul.toLowerCase().includes(query.toLowerCase()) ||
      item.programStudi.toLowerCase().includes(query.toLowerCase()) ||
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

  // Handle reject action
  const handleReject = (id, data) => {
    // Update the status in the UI
    setProposalData(prev => 
      prev.map(item => 
        item.id === id 
          ? { 
              ...item, 
              status: 'Ditolak', 
              keterangan: data.keterangan || 'Ditolak oleh Ketua Jurusan',
              updatedAt: new Date().toISOString()
            } 
          : item
      )
    );
    // Close the modal
    setIsRejectModalOpen(false);
    setSelectedProposal(null);
  };

  // Handle view details
  const handleDetailClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsDetailModalOpen(true);
  };

  // Handle accept button click
  const handleAcceptClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsAcceptModalOpen(true);
  };

  // Handle reject button click
  const handleRejectClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsRejectModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedProposal(null);
  };

  const handleCloseAcceptModal = () => {
    setIsAcceptModalOpen(false);
  };

  const handleAcceptProposal = (formData) => {
    // Here you would typically make an API call to update the proposal status
    console.log('Accepting proposal:', selectedProposal.id, 'with data:', formData);
    
    // Update the local state for demonstration
    setProposalData(prev => 
      prev.map(item => 
        item.id === selectedProposal.id 
          ? { 
              ...item, 
              status: 'Diterima',
              dosenPembimbing1: formData.dosenPembimbing1,
              dosenPembimbing2: formData.dosenPembimbing2,
              dosenPembahas: formData.dosenPembahas,
              keterangan: formData.keterangan,
              tanggalVerifikasi: formData.tanggalVerifikasi
            } 
          : item
      )
    );
    
    // Close the modal
    setIsAcceptModalOpen(false);
    setSelectedProposal(null);
    
    // Show success message
    alert('Layak Cetak berhasil disetujui');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
        />
        
        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-8 font-poppins">Verifikasi Layak Cetak Skripsi</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Skripsi</h2>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Cari..."
                  className="border border-gray-400 rounded px-3 py-1.5 text-sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Pencarian usulan judul"
                />
              </div>
            </div>

            {/* Tabel Usulan Judul */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[150px]">Nama</th>
                    <th className="px-4 py-3">NPM</th>
                    <th className="px-4 py-3 min-w-[150px]">Program studi</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3 min-w-[220px]">Judul Penelitian</th>
                    <th className="px-4 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.length > 0 ? (
                    visibleData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-200 last:border-b-0">
                        <td className="px-4 py-3 text-center">{startIndex + index + 1}</td>
                        <td className="px-4 py-3">{item.nama}</td>
                        <td className="px-4 py-3">{item.npm}</td>
                        <td className="px-4 py-3">{item.programStudi}</td>
                        <td className="px-4 py-3">{item.tanggal}</td>
                        <td className="px-4 py-3">{item.judul}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer"
                              onClick={() => handleDetailClick(item)}
                              aria-label={`Lihat detail usulan ${item.id}`}
                            >
                              <span className="material-icons text-base">visibility</span>
                            </button>
                            {item.status === 'Menunggu Verifikasi' && (
                              <>
                                <button
                                  className="text-green-500 hover:text-green-700 cursor-pointer"
                                  onClick={() => handleAcceptClick(item)}
                                  aria-label={`Terima usulan ${item.id}`}
                                >
                                  <span className="material-icons text-base">check_circle</span>
                                </button>
                                <button
                                  className="text-red-500 hover:text-red-700 cursor-pointer"
                                  onClick={() => handleRejectClick(item)}
                                  aria-label={`Tolak usulan ${item.id}`}
                                >
                                  <span className="material-icons text-base">cancel</span>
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
                        Tidak ada data usulan judul
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} usulan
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
          Copyright  2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>

      {isDetailModalOpen && selectedProposal && (
        <DetailUsulanModal 
          isOpen={isDetailModalOpen} 
          onClose={handleCloseDetailModal} 
          proposal={selectedProposal} 
        />
      )}
      
      {isAcceptModalOpen && selectedProposal && (
        <AcceptProposalModal
          isOpen={isAcceptModalOpen}
          onClose={() => {
            setIsAcceptModalOpen(false);
            setSelectedProposal(null);
          }}
          proposal={selectedProposal}
          onSubmit={handleAcceptProposal}
          dosenList={dosenList}
        />
      )}

      {isRejectModalOpen && selectedProposal && (
        <RejectProposalModal
          isOpen={isRejectModalOpen}
          onClose={() => {
            setIsRejectModalOpen(false);
            setSelectedProposal(null);
          }}
          proposal={selectedProposal}
          onSubmit={(data) => handleReject(selectedProposal.id, data)}
        />
      )}
    </div>
  );
}
