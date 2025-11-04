"use client";
import { useState } from 'react';
// Icons will be used with Material Icons class names
import Sidebar from '@/components/layout/kps/Sidebar';
import Header from '@/components/layout/kps/Header';

export default function KuotaPembimbing() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [editedKuota, setEditedKuota] = useState("");
  const itemsPerPage = 10;

    const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  // Sample data - replace with actual API call
  const [dosenList, setDosenList] = useState([
    { id: 1, nama: "Dr. Ahmad Fauzi, M.Kom.", programStudi: "Teknik Informatika", kuotaMaksimal: 5, mahasiswaAktif: 2 },
    { id: 2, nama: "Dr. Budi Santoso, M.T.", programStudi: "Sistem Informasi", kuotaMaksimal: 4, mahasiswaAktif: 1 },
    { id: 3, nama: "Dr. Citra Dewi, M.Kom.", programStudi: "Teknik Komputer", kuotaMaksimal: 5, mahasiswaAktif: 3 },
    { id: 4, nama: "Dr. Dedi Kurniawan, M.T.", programStudi: "Sistem Informasi", kuotaMaksimal: 3, mahasiswaAktif: 2 },
    { id: 5, nama: "Dr. Eka Putri, M.Kom.", programStudi: "Teknik Informatika", kuotaMaksimal: 6, mahasiswaAktif: 4 },
  ]);

  // Filter data based on search query
  const filteredData = dosenList.filter(dosen => 
    dosen.nama.toLowerCase().includes(query.toLowerCase()) ||
    dosen.programStudi.toLowerCase().includes(query.toLowerCase())
  );

  // Pagination logic
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleEdit = (dosen) => {
    setEditingId(dosen.id);
    setEditedKuota(dosen.kuotaMaksimal);
  };

  const handleSave = (id) => {
    // In a real app, you would make an API call here to update the data
    setDosenList(dosenList.map(dosen => 
      dosen.id === id ? { ...dosen, kuotaMaksimal: parseInt(editedKuota) } : dosen
    ));
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header onToggleSidebar={toggleSidebar} />

        {/* Main Content */}
        <main className="flex-1 px-8">
          <h1 className="text-xl font-bold mt-6 mb-8 font-poppins">Penetapan Kuota Pembimbing</h1>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-semibold">Daftar Dosen Pembimbing</h2>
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

            {/* Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      <th scope="col" className="px-4 py-3">No</th>
                      <th scope="col" className="px-4 py-3">Nama Dosen</th>
                      <th scope="col" className="px-4 py-3">Program Studi</th>
                      <th scope="col" className="px-4 py-3">Mahasiswa Aktif</th>
                      <th scope="col" className="px-4 py-3">Kuota Maksimal</th>
                      <th scope="col" className="px-4 py-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200 px-6 py-4 whitespace-nowrap">
                    {visibleData.length > 0 ? (
                      visibleData.map((dosen, index) => (
                        <tr key={dosen.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">{startIndex + index + 1}</td>
                          <td className="px-4 py-3"><div className="text-sm font-medium">{dosen.nama}</div></td>
                          <td className="px-4 py-3"><div className="text-sm">{dosen.programStudi}</div></td>
                          <td className="px-4 py-3"><div className="text-sm">{dosen.mahasiswaAktif} Mahasiswa</div></td>
                          <td className="px-4 py-3">
                            {editingId === dosen.id ? (
                              <input
                                type="number"
                                min="1"
                                className="w-20 px-2 py-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                value={editedKuota}
                                onChange={(e) => setEditedKuota(e.target.value)}
                              />
                            ) : (
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                {dosen.kuotaMaksimal} Mahasiswa
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium">
                            {editingId === dosen.id ? (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleSave(dosen.id)}
                                  className="text-green-600 hover:text-green-900 cursor-pointer"
                                >
                                  <span className="material-icons">save</span>
                                </button>
                                <button
                                  onClick={handleCancel}
                                  className="text-red-600 hover:text-red-900 cursor-pointer"
                                >
                                  <span className="material-icons">close</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleEdit(dosen)}
                                className="text-blue-600 hover:text-blue-900 cursor-pointer"
                              >
                                <span className="material-icons">edit</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-4 py-3 text-center text-sm text-gray-500">
                          Tidak ada data yang ditemukan
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            <p className="text-xs text-gray-600 mt-3">
              Menampilkan {totalItems === 0 ? 0 : startIndex + 1} – {totalItems === 0 ? 0 : endIndex} dari {totalItems} dosen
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
    </div>
  );
}
