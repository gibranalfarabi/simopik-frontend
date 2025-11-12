'use client';

import { useState, useEffect } from 'react';

export function FormLayakCetak({ onClose, onSave, isEditMode = false, initialData = {} }) {
  const [formData, setFormData] = useState({
    angkatan: '',
    judul: '',
    pembimbing1: '',
    pembimbing2: '',
    tanggal: '',
    status: 'Diajukan',
    jenis: 'Layak Cetak Skripsi'
  });
  
  const [isVerified, setIsVerified] = useState(false);
  const [file, setFile] = useState(null);
  const [file2, setFile2] = useState(null);

  // Initialize form with initialData when in edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData(prev => ({
        ...prev,
        ...initialData
      }));
      setIsVerified(true);
    }
  }, [isEditMode, initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isVerified) return;
    
    const submissionData = {
      ...formData,
      file: file || initialData.file,
      file2: file2 || initialData.file2,
      status: isEditMode ? formData.status : 'Diajukan',
      id: isEditMode ? initialData.id : Date.now()
    };
    
    onSave(submissionData, isEditMode ? initialData.id : null);
    onClose();
  };

  const handleVerificationChange = (e) => {
    setIsVerified(e.target.checked);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleFileChange2 = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile2(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    document.getElementById('file-upload').value = '';
  };

  const removeFile2 = () => {
    setFile2(null);
    document.getElementById('file-upload-2').value = '';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Syarat & Dokumen */}
      <div className="grid grid-cols-2 gap-6 bg-[#E5FBFD] rounded-lg border border-blue-200 p-6 pl-5">
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm pl-1">🗎 Syarat:</h3>
          <ul className="list-disc pl-5 text-sm space-y-1 text-blue-700">
            <li>Skripsi yang dikumpulkan adalah skripsi yang sudah dilengkapi tanda tangan pada lembar pengesahannya</li>
            <li>File diunggah dengan format PDF. Ukuran file maksimal 10MB jika ukuran 
                file terlalu besar boleh dicompress terlebih dahulu</li>
            <li>Nama file mengikuti ketentuan berikut: PS_NPM_Nama (Contoh: BDI_NPM_Aliando Syarief)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm">🗐 Dokumen yang Diperlukan:</h3>
          <ol className="list-decimal pl-5 text-sm space-y-1 text-blue-700">
            <li>Formulir masukan penguji</li>
            <li>Formulir bukti penerimaan/kelengkapan skripsi</li>
            <li>Draft Skripsi (mengikuti panduan)</li>
          </ol>
        </div>
      </div>

      {/* Form Input Mahasiswa */}
      <div className="bg-white p-6 pb-8 rounded-lg border border-gray-200">
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Judul Skripsi <span className="text-red-500">*</span></label>
            <textarea 
              id="judul"
              name="judul"
              value={formData.judul}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              rows={3} 
              placeholder="Masukkan judul skripsi..." 
            />
          </div>
      </div>

      {/* Upload File */}
      <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-700">Berkas Persyaratan Layak Cetak Skripsi No 1 & 2 <span className="text-red-500">*</span></label><br></br>
            <label className="text-xs text-gray-600">Scan dokumen secara jelas dan berurut, konversi menjadi file .PDF dengan ukuran maksimal 10 MB</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50 mt-2" onClick={() => document.getElementById('file-upload').click()}>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={handleFileChange}
              />
              <span className="material-icons text-4xl mb-2 block text-gray-400">upload_file</span>
              <p>Click to browse or drag files</p>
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
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  <span className="material-icons">delete</span>
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="text-sm text-gray-700">Unggah Draft Skripsi <span className="text-red-500">*</span></label><br></br>
            <label className="text-xs text-gray-600">Upload dokumen dengan format .PDF maksimal 10 MB</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50 mt-2" onClick={() => document.getElementById('file-upload-2').click()}>
              <input
                id="file-upload-2"
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={handleFileChange2}
              />
              <span className="material-icons text-4xl mb-2 block text-gray-400">upload_file</span>
              <p>Click to browse or drag files</p>
            </div>
            
            {/* Tampilkan file yang diupload */}
            {file2 && (
              <div className="mt-3 flex items-center justify-between bg-gray-50 p-3 rounded">
                <div className="flex items-center">
                  <span className="material-icons text-gray-500 mr-2">description</span>
                  <span className="text-sm text-gray-700">{file2.name}</span>
                </div>
                <button 
                  type="button" 
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile2();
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

      {/* Verification Checkbox */}
      <div className="flex items-start gap-3 ml-4 mr-24 -mt-2">
        <input 
          type="checkbox" 
          id="verification" 
          className="mt-1"
          required
          checked={isVerified}
          onChange={handleVerificationChange}
        />
        <label htmlFor="verification" className="text-xs text-gray-700">
          Dengan ini saya menyatakan dengan sesungguhnya bahwa semua informasi yang disampaikan dalam seluruh dokumen serta lampirannya 
          ini adalah Benar dan kesatuan yang tidak dapat dipisahkan. Apabila diketemukan dan/atau dibuktikan adanya penipuan/pemalsuan atas 
          informasi yang saya sampaikan, maka saya bersedia dikenakan dan menerima Sanksi yang berlaku.
          <br></br>
          <br></br>
          * Wajib ceklis Pernyataan Kebenaran Data agar tombol Submit bisa Aktif
        </label>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-3 mt-8">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100 cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={!isVerified}
          className={`px-4 py-2 rounded text-sm text-white cursor-pointer ${
            isVerified ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          {isEditMode ? 'Simpan' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
