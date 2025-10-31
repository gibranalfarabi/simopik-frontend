"use client";
import { useState } from "react";

export default function ModalJadwal({ onClose, onSave, initialData }) {
  const [formData, setFormData] = useState(initialData || {
    keterangan: "",
    dosen: "",
    tanggal: "",
    jam: "",
    ruangan: ""
  });
  
  const isEditMode = !!initialData;
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format the date to get the day name
    const date = new Date(formData.tanggal);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const dayName = days[date.getDay()];
    
    const jadwalData = {
      ...formData,
      hari: dayName
    };
    
    onSave(jadwalData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">{isEditMode ? 'Edit' : 'Tambah'} Jadwal Seminar</h2>
          <button
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={onClose}
          >
            <span className="material-icons">close</span>
          </button>
        </div>
        
        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                {/* Tanggal */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tanggal Acara <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="tanggal"
                    value={formData.tanggal}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    required
                  />
                </div>

                {/* Jam */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Waktu Pelaksanaan <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    name="jam"
                    value={formData.jam}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Dosen */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Dosen Pembimbing Utama <span className="text-red-500">*</span>
                </label>
                <select
                  name="dosen"
                  value={formData.dosen}
                  onChange={handleChange}
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                  required
                >
                  <option value="" disabled>Pilih Dosen</option>
                  <option value="Dr. Ahmad S.T., M.T.">Dr. Ahmad S.T., M.T.</option>
                  <option value="Dr. Siti M.Kom.">Dr. Siti M.Kom.</option>
                  <option value="Dr. Budi Santoso, M.T.">Dr. Budi Santoso, M.T.</option>
                </select>
              </div>

              {/* Keterangan */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Jenis Acara <span className="text-red-500">*</span>
                </label>
                <select
                  name="keterangan"
                  value={formData.keterangan}
                  onChange={handleChange}
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                  required
                >
                  <option value="" disabled>Pilih Jenis Acara</option>
                  <option value="Seminar Proposal">Seminar Proposal</option>
                  <option value="Seminar Hasil">Seminar Hasil</option>
                  <option value="Ujian Skripsi">Ujian Skripsi</option>
                </select>
              </div>

              {/* Ruangan */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Ruangan <span className="text-red-500">*</span>
                </label>
                <select
                  name="ruangan"
                  value={formData.ruangan}
                  onChange={handleChange}
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                  required
                >
                  <option value="" disabled>Pilih Ruangan</option>
                  <option value="R. Seminar K">Ruang Seminar K</option>
                  <option value="R. Seminar M2">Ruang Seminar M2</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-800 cursor-pointer"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
