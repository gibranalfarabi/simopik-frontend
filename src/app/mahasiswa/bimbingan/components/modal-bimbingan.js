"use client";
import { useState, useEffect } from "react";

export default function ModalBimbingan({ onClose, onSave, initialData, isEditMode = false }) {
  const [formData, setFormData] = useState({
    tanggal: "",
    tujuanBimbingan: "",
    dosen: "",
    peranDosen: "",
    keterangan: ""
  });
  
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  // Initialize form with initialData when in edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData({
        tanggal: initialData.tanggal || "",
        tujuanBimbingan: initialData.tujuanBimbingan || "",
        dosen: initialData.dosen || "",
        peranDosen: initialData.peranDosen || "",
        keterangan: initialData.keterangan || ""
      });
      if (initialData.file) {
        setFilePreview(initialData.file);
      }
    }
  }, [isEditMode, initialData]);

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
    
    // Validate form
    if (!formData.tanggal || !formData.tujuanBimbingan || !formData.dosen || !formData.peranDosen || !formData.keterangan) {
      alert('Harap lengkapi semua field yang wajib diisi');
      return;
    }

    if (!file && !filePreview) {
      alert('Silakan unggah file bimbingan terlebih dahulu');
      return;
    }
    
    // Prepare bimbingan data
    const bimbinganData = {
      ...formData,
      file: file ? file.name : filePreview,
      status: isEditMode ? initialData.status : 'Menunggu' // Keep existing status when editing
    };
    
    // Call parent's save handler with the data
    onSave(bimbinganData, isEditMode ? initialData.id : null);
    
    // Reset form and close modal
    if (!isEditMode) {
      setFormData({
        tanggal: "",
        tujuanBimbingan: "",
        dosen: "",
        peranDosen: "",
        keterangan: ""
      });
      setFile(null);
      setFilePreview(null);
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">
            {isEditMode ? 'Edit Bimbingan' : 'Tambah Bimbingan'}
          </h2>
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
              <div className="flex gap-6">
                <div className="flex-1 space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tanggal Bimbingan <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="tanggal"
                    value={formData.tanggal}
                    onChange={handleChange}
                    className="w-[250px] border border-gray-400 rounded-md px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div className="flex-2 space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tujuan Bimbingan <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="tujuanBimbingan"
                    value={formData.tujuanBimbingan || ''}
                    onChange={handleChange}
                    className="w-[300px] border border-gray-400 rounded-md px-3 py-2 text-sm"
                    required
                  >
                    <option value="" disabled>Pilih Tujuan Bimbingan</option>
                    <option value="Seminar Proposal">Seminar Proposal</option>
                    <option value="Seminar Hasil">Seminar Hasil</option>
                    <option value="Ujian Skripsi">Ujian Skripsi</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Dosen yang Dituju <span className="text-red-500">*</span>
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

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Peran Dosen <span className="text-red-500">*</span>
                </label>
                <select
                  name="peranDosen"
                  value={formData.peranDosen || ''}
                  onChange={handleChange}
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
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
                  className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                  placeholder="Masukkan keterangan..."
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Upload Dokumen Bimbingan <span className="text-red-500">*</span>
                </label>
                <div className="text-xs text-gray-600 mb-2">
                  {isEditMode && filePreview ? (
                    <span className="text-blue-600">File saat ini: {filePreview}</span>
                  ) : (
                    'Upload dokumen dengan format .PDF maksimal 10 MB'
                  )}
                </div>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50"
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf"
                    onChange={handleFileChange}
                  />
                  <span className="material-icons text-4xl mb-2 block text-gray-400">upload_file</span>
                  <p>Klik untuk memilih atau seret file ke sini</p>
                </div>
                
                {(file || filePreview) && (
                  <div className="mt-3 flex items-center justify-between bg-gray-50 p-3 rounded">
                    <div className="flex items-center">
                      <span className="material-icons text-gray-500 mr-2">description</span>
                      <span className="text-sm text-gray-700">
                        {file ? file.name : filePreview}
                      </span>
                    </div>
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile();
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <span className="material-icons">delete</span>
                    </button>
                  </div>
                )}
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
