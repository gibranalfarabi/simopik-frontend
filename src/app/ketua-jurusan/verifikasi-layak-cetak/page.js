"use client";
import { useState, useEffect } from "react";
import Sidebar from '@/components/layout/ketua-jurusan/Sidebar';
import Header from '@/components/layout/ketua-jurusan/Header';
import DetailLayakCetakModal from '@/components/modals/DetailLayakCetakModal';
import ValidasiLayakCetakModal from '@/components/modals/ValidasiLayakCetakModal';

export default function VerifikasiLayakCetak() {
  // State declarations
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [isLayakCetakModalOpen, setIsLayakCetakModalOpen] = useState(false);
  const [isValidasiModalOpen, setIsValidasiModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Sample data - replace with actual API call
  const [proposalData, setProposalData] = useState([
    {
      id: 1,
      nama: "Ridho Ahmad",
      npm: "2115061032",
      programStudi: "Ilmu Kelautan",
      tahunAngkatan: "2021",
      judul: "Analisis Kualitas Air Laut di Pesisir Padang Menggunakan Metode Spektrofotometri",
      status: "Menunggu Verifikasi",
    },
    {
      id: 2,
      nama: "Siti Dewi",
      npm: "2115061033",
      programStudi: "Budidaya Perairan",
      tahunAngkatan: "2021",
      judul: "Pengaruh Pemberian Pakan Alami Terhadap Pertumbuhan Ikan Nila",
      status: "Menunggu Verifikasi",
    },
    {
      id: 3,
      nama: "Budi Santoso",
      npm: "2115061034",
      programStudi: "Teknologi Hasil Perikanan",
      tahunAngkatan: "2021",
      judul: "Pemanfaatan Limbah Ikan Sebagai Bahan Baku Pembuatan Kerupuk",
      status: "Menunggu Verifikasi",
    },
    {
      id: 4,
      nama: "Siti Rahayu",
      npm: "2115061035",
      programStudi: "Ilmu Kelautan",
      tahunAngkatan: "2021",
      judul: "Pemetaan Sebaran Terumbu Karang di Kepulauan Mentawai",
      status: "Menunggu Verifikasi",
    }
  ]);

  const itemsPerPage = 5;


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
      item.tahunAngkatan.toLowerCase().includes(query.toLowerCase())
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
    setIsLayakCetakModalOpen(false);
    setSelectedProposal(null);
  };

  // Handle view details
  const handleDetailClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsLayakCetakModalOpen(true);
  };

  // Handle accept button click
  const handleAcceptClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsLayakCetakModalOpen(true);
  };

  // Handle reject button click
  const handleRejectClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsLayakCetakModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsLayakCetakModalOpen(false);
    setSelectedProposal(null);
  };

  const handleSubmitLayakCetak = async (id, formData) => {
    try {
      // Here you would typically make an API call to submit the layak cetak data
      console.log('Submitting layak cetak for proposal:', id, formData);
      
      // Update the local state for demonstration
      setProposalData(prev => 
        prev.map(item => 
          item.id === id 
            ? { 
                ...item, 
                status: 'Layak Cetak',
                keterangan: formData.get('keterangan'),
                updatedAt: new Date().toISOString()
              } 
            : item
        )
      );
      
      // Show success message
      alert('Status layak cetak berhasil disimpan');
    } catch (error) {
      console.error('Error submitting layak cetak:', error);
      alert('Terjadi kesalahan saat menyimpan data');
    }
  };

  const handleLayakCetakClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsLayakCetakModalOpen(true);
  };

  const handleValidasiClick = (proposal) => {
    setSelectedProposal(proposal);
    setIsValidasiModalOpen(true);
  };

  const handleCloseValidasiModal = () => {
    setIsValidasiModalOpen(false);
    setSelectedProposal(null);
  };

  const handleApproveLayakCetak = async (id, formData) => {
    try {
      setIsSubmitting(true);
      // Here you would typically make an API call to approve
      console.log('Approving layak cetak:', id, formData);
      
      // Update the local state for demonstration
      setProposalData(prev => 
        prev.map(item => 
          item.id === id 
            ? { 
                ...item, 
                status: 'Layak Cetak',
                keterangan: formData.get('keterangan'),
                updatedAt: new Date().toISOString()
              } 
            : item
        )
      );
      
      // Show success message
      alert('Status layak cetak berhasil disetujui');
    } catch (error) {
      console.error('Error approving layak cetak:', error);
      alert('Terjadi kesalahan saat menyetujui layak cetak');
    } finally {
      setIsSubmitting(false);
      setIsValidasiModalOpen(false);
    }
  };

  const handleRejectLayakCetak = async (id, formData) => {
    try {
      setIsSubmitting(true);
      // Here you would typically make an API call to reject
      console.log('Rejecting layak cetak:', id, formData);
      
      // Update the local state for demonstration
      setProposalData(prev => 
        prev.map(item => 
          item.id === id 
            ? { 
                ...item, 
                status: 'Ditolak',
                keterangan: formData.get('keterangan'),
                updatedAt: new Date().toISOString()
              } 
            : item
        )
      );
      
      // Show success message
      alert('Status layak cetak berhasil ditolak');
    } catch (error) {
      console.error('Error rejecting layak cetak:', error);
      alert('Terjadi kesalahan saat menolak layak cetak');
    } finally {
      setIsSubmitting(false);
      setIsValidasiModalOpen(false);
    }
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
                  aria-label="Pencarian layak cetak"
                />
              </div>
            </div>

            {/* Tabel Layak Cetak */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[150px]">Nama</th>
                    <th className="px-4 py-3">NPM</th>
                    <th className="px-4 py-3 min-w-[150px]">Program studi</th>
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
                        <td className="px-4 py-3">{item.judul}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer mr-2"
                              onClick={() => handleDetailClick(item)}
                              aria-label={`Lihat detail layak cetak ${item.id}`}
                              title="Lihat Detail"
                            >
                              <span className="material-icons text-base">visibility</span>
                            </button>
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer"
                              onClick={() => handleValidasiClick(item)}
                              aria-label={`Validasi layak cetak ${item.id}`}
                              title="Validasi"
                            >
                              <span className="material-icons text-base">edit</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-4 py-6 text-center text-gray-500">
                        Tidak ada data
                      </td>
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

    {selectedProposal && (
      <>
        <DetailLayakCetakModal
          isOpen={isLayakCetakModalOpen}
          onClose={handleCloseDetailModal}
          proposal={selectedProposal}
        />
        <ValidasiLayakCetakModal
          isOpen={isValidasiModalOpen}
          onClose={handleCloseValidasiModal}
          proposal={selectedProposal}
          onApprove={handleApproveLayakCetak}
          onReject={handleRejectLayakCetak}
          isSubmitting={isSubmitting}
        />
      </>
    )}
  </div>
);
}