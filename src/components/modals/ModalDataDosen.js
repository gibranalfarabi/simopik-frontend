"use client";
import { useState } from "react";

export default function ModalDataDosen({ isOpen, onClose, onSave }) {
  const [form, setForm] = useState({
    nama: "",
    nip: "",
    email: "",
    prodi: "",
    peran: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nama, nip, email, prodi, peran } = form;
    if (!nama || !nip || !email || !prodi || !peran) {
      alert("Harap lengkapi semua field");
      return;
    }
    onSave({ ...form });
    onClose();
    setForm({ nama: "", nip: "", email: "", prodi: "", peran: "" });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Tambah Data Dosen</h2>
          <button className="text-gray-500 hover:text-gray-700 cursor-pointer" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Nama Dosen <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    placeholder="Masukkan nama dosen"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">NIP <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="nip"
                    value={form.nip}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    placeholder="Masukkan NIP"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    placeholder="nama@unila.ac.id"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Program Studi <span className="text-red-500">*</span></label>
                  <select
                    name="prodi"
                    value={form.prodi}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                    required
                  >
                    <option value="" disabled>Pilih Program Studi</option>
                    <option value="Budidaya Perairan">Budidaya Perairan</option>
                    <option value="Ilmu Kelautan">Ilmu Kelautan</option>
                    <option value="Teknologi Hasil Perikanan">Teknologi Hasil Perikanan</option>
                    <option value="Sumberdaya Akuatik">Sumberdaya Akuatik</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Peran <span className="text-red-500">*</span></label>
                <select
                  name="peran"
                  value={form.peran}
                  onChange={handleChange}
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                  required
                >
                  <option value="" disabled>Pilih Peran</option>
                  <option value="Dosen Pembimbing">Dosen Pembimbing</option>
                  <option value="Ketua Jurusan">Ketua Jurusan</option>
                  <option value="Koordinator Program Studi">Koordinator Program Studi</option>
                  <option value="Dosen Penguji">Dosen Penguji</option>
                </select>
              </div>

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
                  className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-800 cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
