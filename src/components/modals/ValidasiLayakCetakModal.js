'use client';

import { useState } from 'react';

export default function ValidasiLayakCetakModal({ 
  isOpen, 
  onClose, 
  proposal, 
  onApprove,
  onReject,
  isSubmitting = false
}) {
  const [keterangan, setKeterangan] = useState('');
  const [dokumen, setDokumen] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setDokumen(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setDokumen(null);
    const fileInput = document.getElementById('validasi-layak-cetak-upload');
    if (fileInput) fileInput.value = '';
  };

  const handleApprove = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('keterangan', keterangan);
    if (dokumen) {
      formData.append('dokumen', dokumen);
    }
    onApprove(proposal.id, formData);
  };

  const handleReject = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('keterangan', keterangan);
    if (dokumen) {
      formData.append('dokumen', dokumen);
    }
    onReject(proposal.id, formData);
  };

  if (!isOpen || !proposal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Validasi Layak Cetak</h2>
          <button
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <span className="material-icons">close</span>
          </button>
        </div>
        
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          {/* Proposal Info Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Nama Mahasiswa
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {proposal.nama}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    NPM
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {proposal.npm}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Program Studi
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.programStudi}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Tahun Angkatan
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.tahunAngkatan}
                </div>
              </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Judul Penelitian
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50 min-h-[60px]">
                  {proposal.judul}
                </div>
              </div>
            </div>
          </div>

          {/* Keterangan */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Keterangan <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                  placeholder="Masukkan keterangan..."
                  required
                ></textarea>
              </div>

              {/* File Upload */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 -mb-0.5">
                  Unggah Dokumen
                </label>
                <label className="text-xs text-gray-600">Scan dokumen secara jelas, konversi menjadi file .PDF dengan ukuran maksimal 10 MB</label>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-5 text-center text-gray-500 cursor-pointer hover:bg-gray-50 mt-1"
                  onClick={() => document.getElementById('validasi-layak-cetak-upload').click()}
                >
                  <div className="flex flex-col items-center justify-center">
                    <span className="material-icons text-4xl mb-2 block text-gray-400">upload_file</span>
                    <p className="text-sm text-gray-600">
                      {dokumen ? dokumen.name : 'Click to browse or drag files'}
                    </p>
                  </div>
                  <input
                    id="validasi-layak-cetak-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                  />
                </div>
                
                {dokumen && (
                  <div className="mt-3 flex items-center justify-between bg-gray-50 p-3 rounded">
                    <div className="flex items-center">
                      <span className="material-icons text-gray-500 mr-2">description</span>
                      <span className="text-sm text-gray-700">{dokumen.name}</span>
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
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex justify-end mt-4">
            <div className="space-x-3">
              <button
                type="button"
                onClick={handleReject}
                className="px-5 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 cursor-pointer"
                disabled={!keterangan || isSubmitting}
              >
                {isSubmitting ? 'Memproses...' : 'Tolak'}
              </button>
              <button
                type="button"
                onClick={handleApprove}
                className="px-5 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 cursor-pointer"
                disabled={!keterangan || isSubmitting}
              >
                {isSubmitting ? 'Memproses...' : 'Setujui'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
