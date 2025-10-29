"use client";
import { useState } from "react";

export default function ModalBimbingan({ onClose, onAddBimbingan }) {
  const [formData, setFormData] = useState({
    tanggal: "",
    dosen: "",
    peranDosen: "",
    keterangan: ""
  });
  
  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
    // Reset file input
    const fileInput = document.getElementById('file-upload');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert('Silakan unggah file bimbingan terlebih dahulu');
      return;
    }
    
    // Add new bimbingan data with file info
    const newBimbingan = {
      no: Date.now(),
      nama: "Nama Mahasiswa",
      tanggal: formData.tanggal,
      dosen: formData.dosen,
      keterangan: formData.keterangan,
      file: file.name
    };
    
    onAddBimbingan(newBimbingan);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Tambah Bimbingan</h2>
          <button
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={onClose}
          >
            <span className="material-icons">close</span>
          </button>
        </div>
        
        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
            <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6 ">
            <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Tanggal Bimbingan <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="tanggal"
                value={formData.tanggal}
                onChange={handleChange}
                className="w-[200px] border rounded-md px-3 py-2 text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Dosen yang Dituju <span className="text-red-500">*</span>
              </label>
              <select
                name="dosen"
                value={formData.dosen}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm"
                required
              >
                <option value="" disabled>Pilih Dosen</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Peran Dosen <span className="text-red-500">*</span>
              </label>
              <select
                name="peranDosen"
                value={formData.peranDosen || ''}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm"
                required
              >
                <option value="" disabled>Pilih Peran Dosen</option>
                <option value="Dosen Pembimbing 1">Dosen Pembimbing 1</option>
                <option value="Dosen Pembimbing 2">Dosen Pembimbing 2</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Keterangan <span className="text-red-500">*</span>
              </label>
              <textarea
                name="keterangan"
                value={formData.keterangan}
                onChange={handleChange}
                rows={4}
                className="w-full border rounded-md px-3 py-2 text-sm"
                placeholder="Masukkan keterangan bimbingan"
                required
              />
            </div>
            </form>
            </div>

            {/* Upload File Section */}
            <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6 ">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unggah Dokumen Bimbingan <span className="text-red-500">*</span>
                </label>
                <div className="text-xs text-gray-600 mb-2">
                    Upload dokumen dengan format .PDF maksimal 10 MB
                </div>
                <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50"
                    onClick={() => document.getElementById('file-upload').click()}
                >
                    <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf"
                    onChange={handleFileChange}
                    />
                    <span className="material-icons text-4xl mb-2 block text-gray-400">upload_file</span>
                    <p>Klik untuk memilih atau seret file ke sini</p>
                </div>
            </div>
              
              {/* Tampilkan file yang diupload */}
              {file && (
                <div className="mt-3 flex items-center justify-between bg-gray-50 p-3 rounded">
                  <div className="flex items-center">
                    <span className="material-icons text-gray-500 mr-2">description</span>
                    <span className="text-sm text-gray-700">{file.name}</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile();
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3">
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
        </div>
      </div>
    </div>
  );
}
