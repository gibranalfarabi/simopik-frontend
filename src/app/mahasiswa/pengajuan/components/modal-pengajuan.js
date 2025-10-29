"use client";
import { useState } from "react";
import FormPengajuan from "../tambah";

export default function ModalPengajuan({ onClose }) {
  const [jenisPengajuan, setJenisPengajuan] = useState("");
  const jenisOptions = [
    "Usul Judul Penelitian",
    "Seminar Proposal Penelitian (Kolokium)",
    "Seminar Hasil Penelitian",
    "Ujian Skripsi",
    "Layak Cetak Skripsi",
  ];

  return (
    <div className="fixed inset-0 bg-white/75 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[1000px] max-h-[90vh] overflow-y-auto shadow-lg p-6 relative border border-gray-200 rounded-xl">
        {/* Tombol Close */}
        <div className="-mx-6 px-6 py-3 mb-6 -mt-6 bg-[#EEEEEE] flex items-center justify-between rounded-t-xl border-b">
          <h2 className="text-lg font-bold text-gray-800 m-0">Tambah Pengajuan</h2>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Container Dropdown Jenis Pengajuan */}
        <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6 ">
          <label className="block text-sm font-semibold mb-2">
            Jenis Pengajuan <span className="text-red-500">*</span>
          </label>
          <select
            value={jenisPengajuan}
            onChange={(e) => setJenisPengajuan(e.target.value)}
            className={`border rounded px-3 py-2 w-full cursor-pointer ${!jenisPengajuan ? 'text-gray-400' : 'text-gray-800'}`}
          >
            <option value="" disabled hidden>Pilih jenis pengajuan...</option>
            {jenisOptions.map((opt) => (
              <option key={opt} value={opt} className="text-gray-800">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Menampilkan Form berdasarkan jenis pengajuan */}
        {jenisPengajuan && <FormPengajuan jenis={jenisPengajuan} onClose={onClose} />}
      </div>
    </div>
  );
}
