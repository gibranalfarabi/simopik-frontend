"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/layout/admin/Sidebar";
import Header from "@/components/layout/admin/Header";
import DetailVerifikasiSeminar from "@/components/modals/DetailVerifikasiSeminar";
import ValidasiVerifikasiSeminar from "@/components/modals/ValidasiVerifikasiSeminar";

export default function VerifikasiSeminarAdmin() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isValidasiOpen, setIsValidasiOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [seminarData, setSeminarData] = useState([
    {
      id: 1,
      nama: "Ridho Ahmad",
      npm: "2115061032",
      programStudi: "Ilmu Kelautan",
      tahunAngkatan: "2021",
      jenisAjuan: "Seminar Proposal",
      tanggalAjuan: "2024-12-01",
      status: "Menunggu Verifikasi",
    },
    {
      id: 2,
      nama: "Siti Dewi",
      npm: "2115061033",
      programStudi: "Budidaya Perairan",
      tahunAngkatan: "2021",
      jenisAjuan: "Seminar Hasil",
      tanggalAjuan: "2025-12-01",
      status: "Menunggu Verifikasi",
    },
    {
      id: 3,
      nama: "Budi Santoso",
      npm: "2115061034",
      programStudi: "Teknologi Hasil Perikanan",
      tahunAngkatan: "2021",
      jenisAjuan: "Ujian Skripsi",
      tanggalAjuan: "2021-12-01",
      status: "Menunggu Verifikasi",
    },
  ]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    if (openProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openProfile]);

  const itemsPerPage = 5;
  const filteredData = seminarData.filter((item) =>
    [item.nama, item.jenisAjuan, item.tanggalAjuan, item.programStudi, item.tahunAngkatan]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase())
  );
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const visibleData = filteredData.slice(startIndex, endIndex);

  const openDetail = (item) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };
  const openValidasi = (item) => {
    setSelectedItem(item);
    setIsValidasiOpen(true);
  };
  const closeDetail = () => {
    setIsDetailOpen(false);
    setSelectedItem(null);
  };
  const closeValidasi = () => {
    setIsValidasiOpen(false);
    setSelectedItem(null);
  };

  const handleApprove = async (id, formData) => {
    try {
      setIsSubmitting(true);
      setSeminarData((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "Disetujui",
                keterangan: formData.get("keterangan"),
                updatedAt: new Date().toISOString(),
              }
            : item
        )
      );
      alert("Pengajuan seminar/ujian disetujui");
    } catch (e) {
      console.error(e);
      alert("Terjadi kesalahan saat menyetujui");
    } finally {
      setIsSubmitting(false);
      setIsValidasiOpen(false);
    }
  };

  const handleReject = async (id, formData) => {
    try {
      setIsSubmitting(true);
      setSeminarData((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "Ditolak",
                keterangan: formData.get("keterangan"),
                updatedAt: new Date().toISOString(),
              }
            : item
        )
      );
      alert("Pengajuan seminar/ujian ditolak");
    } catch (e) {
      console.error(e);
      alert("Terjadi kesalahan saat menolak");
    } finally {
      setIsSubmitting(false);
      setIsValidasiOpen(false);
    }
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
          <h1 className="text-xl font-bold mt-6 mb-8 font-poppins">Verifikasi Seminar dan Ujian Skripsi</h1>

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
                  aria-label="Pencarian verifikasi seminar"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3 min-w-[150px]">Nama</th>
                    <th className="px-4 py-3">NPM</th>
                    <th className="px-4 py-3 min-w-[150px]">Program studi</th>
                    <th className="px-4 py-3 ">Jenis Ajuan</th>
                    <th className="px-4 py-3 ">Tanggal Ajuan</th>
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
                        <td className="px-4 py-3">{item.jenisAjuan}</td>
                        <td className="px-4 py-3">{item.tanggalAjuan}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer mr-2"
                              onClick={() => openDetail(item)}
                              aria-label={`Lihat detail ${item.id}`}
                              title="Lihat Detail"
                            >
                              <span className="material-icons text-base">visibility</span>
                            </button>
                            <button
                              className="text-blue-500 hover:text-blue-700 cursor-pointer"
                              onClick={() => openValidasi(item)}
                              aria-label={`Validasi ${item.id}`}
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

      {selectedItem && (
        <>
          <DetailVerifikasiSeminar
            isOpen={isDetailOpen}
            onClose={closeDetail}
            item={selectedItem}
          />
          <ValidasiVerifikasiSeminar
            isOpen={isValidasiOpen}
            onClose={closeValidasi}
            item={selectedItem}
            onApprove={handleApprove}
            onReject={handleReject}
            isSubmitting={isSubmitting}
          />
        </>
      )}
    </div>
  );
}
