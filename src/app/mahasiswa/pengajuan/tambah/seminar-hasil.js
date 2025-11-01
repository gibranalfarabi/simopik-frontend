'use client';

import { useState, useEffect } from 'react';

export function FormSeminarHasil({ onClose, initialData = {}, onSave, isEditMode = false }) {
  const initialFormData = {
    judul: '',
    pembimbing1: '',
    pembimbing2: '',
    penguji1: '',
    penguji2: '',
    pembahas: '',
    tanggal: '',
    tanggal_seminar: '',
    waktu: '',
    ruangan: '',
    status: 'Diajukan',
    jenis: 'Seminar Hasil Penelitian'
  };

  const [formData, setFormData] = useState(initialFormData);
  
  const [isVerified, setIsVerified] = useState(false);
  const [file, setFile] = useState(null);

  // Fungsi untuk memformat tanggal ke format YYYY-MM-DD
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    // Jika sudah dalam format YYYY-MM-DD, langsung kembalikan
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return dateString;
    
    // Coba parsing tanggal dari format Indonesia (DD/MM/YYYY)
    const parts = dateString.split('/');
    if (parts.length === 3) {
      const [dd, mm, yyyy] = parts;
      return `${yyyy}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`;
    }
    
    // Coba parsing dari objek Date
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      return date.toISOString().split('T')[0];
    }
    
    return ''; // Kembalikan string kosong jika tidak bisa diparsing
  };

  // Initialize form with initialData when in edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      // Pastikan semua field yang diperlukan ada di initialData
      const updatedFormData = {
        ...initialFormData, // Gunakan nilai default terlebih dahulu
        ...initialData,    // Timpa dengan data dari initialData
        // Pastikan format tanggal benar
        tanggal: formatDateForInput(initialData.tanggal || ''),
        tanggal_seminar: formatDateForInput(initialData.tanggal_seminar || '')
      };
      
      setFormData(updatedFormData);
      setIsVerified(true);
    } else if (!isEditMode) {
      // For new forms, reset to default values
      setFormData(initialFormData);
    }
  }, [isEditMode, initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Pastikan value tidak pernah undefined
    setFormData(prev => ({
      ...prev,
      [name]: value || ''
    }));
  };

  const handleVerificationChange = (e) => {
    setIsVerified(e.target.checked);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    const fileInput = document.getElementById('file-upload');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isVerified) return;
    
    const submissionData = {
      ...formData,
      file: file || initialData.file,
      status: isEditMode ? formData.status : 'Diajukan',
      id: isEditMode ? initialData.id : Date.now()
    };
    
    onSave(submissionData, isEditMode ? initialData.id : null);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Syarat & Dokumen */}
      <div className="grid grid-cols-2 gap-6 bg-[#E5FBFD] rounded-lg border border-blue-200 p-6 pl-5">
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm pl-1">🗎 Syarat:</h3>
          <ul className="list-disc pl-5 text-sm space-y-1 text-blue-700">
            <li>Mahasiswa aktif</li>
            <li>Transkrip nilai resmi dengan jumlah &gt; 139 SKS</li>
            <li>Nilai D maksimal 4 buah dan tanpa nilai E (MK Wajib)</li>
            <li>IPK &gt; 2.00</li>
          </ul>
        </div>
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm">🗐 Dokumen yang Diperlukan:</h3>
          <ol className="list-decimal pl-5 text-sm space-y-1 text-blue-700">
            <li>Transkrip Nilai terbaru</li>
            <li>Salinan UKT terakhir yang dilegalisir</li>
            <li>Kartu Kendali hasil skripsi</li>
            <li>Kartu Seminar (mengikuti 15 seminar di jurusan dan 5 seminar jurusan lain)</li>
            <li>Formulir persetujuan seminar hasil oleh dosen pembimbing dan pembahas</li>
            <li>Ringkasan seminar hasil skripsi (empat rangkap) tertanda Pembimbing Utama</li>
            <li>Surat Keterangan Bebas Pemakaian Laboratorium</li>
            <li>Undangan kepada dosen dan rekan</li>
            <li>Formulir Penilaian dan Berita Acara</li>
          </ol>
        </div>
      </div>

      {/* Form Input Mahasiswa */}
      <div className="bg-white p-6 pb-8 rounded-lg border border-gray-200">
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Tanggal Pendaftaran <span className="text-red-500">*</span></label>
              <input 
                type="date" 
                name="tanggal"
                value={formData.tanggal || ''}
                readOnly={isEditMode}
                onChange={handleInputChange}
                className={`w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1 ${
                  isEditMode ? 'bg-gray-100 cursor-not-allowed' : ''
                }`}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Tanggal Seminar Hasil <span className="text-red-500">*</span></label>
              <input 
                type="date" 
                id="tanggal_seminar"
                name="tanggal_seminar"
                value={formData.tanggal_seminar || ''}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                min={formData.tanggal || new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Waktu Pelaksanaan <span className="text-red-500">*</span></label>
              <input 
                type="time" 
                id="waktu"
                name="waktu"
                value={formData.waktu}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                required
              />
            </div>
          </div>

            {/* Ruangan Seminar */}
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Tempat Pelaksanaan Seminar Hasil: <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-3 gap-4 text-sm mt-3">
                <label className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="ruangan" 
                    value="Zoom Meeting" 
                    checked={formData.ruangan === 'Zoom Meeting'}
                    onChange={handleInputChange}
                  /> Zoom Meeting
                </label>
                <label className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="ruangan" 
                    value="Ruang Seminar K" 
                    checked={formData.ruangan === 'Ruang Seminar K'}
                    onChange={handleInputChange}
                  /> Ruang Seminar K
                </label>
                <label className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="ruangan" 
                    value="Ruang Seminar M2" 
                    checked={formData.ruangan === 'Ruang Seminar M2'}
                    onChange={handleInputChange}
                  /> Ruang Seminar M2
                </label>
              </div>
            </div>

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

            {/* Dosen-dosen */}
            <div className="space-y-1 -mt-2">
              <label className="text-sm text-gray-700">
                Nama Dosen Pembimbing 1 <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="pembimbing1"
                name="pembimbing1"
                value={formData.pembimbing1}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan nama dosen" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm  text-gray-700">
                Nama Dosen Pembimbing 2 <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="pembimbing2"
                name="pembimbing2"
                value={formData.pembimbing2}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan nama dosen" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-gray-700">
                Nama Dosen Pembahas <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="pembahas"
                name="pembahas"
                value={formData.pembahas}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan nama dosen" 
              />
            </div>
          </div>
        </div>

        {/* Upload File */}
        <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200">
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-700">Berkas Persyaratan Seminar Hasil No 1-9 <span className="text-red-500">*</span></label><br></br>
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
                    className="text-red-500 hover:text-red-700"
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

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button 
            type="button" 
            onClick={onClose}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-100"
          >
            Batal
          </button>
          <button 
            type="submit" 
            className="bg-[#3F87F5] text-white px-4 py-2 rounded text-sm hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!isVerified}
          >
            {isEditMode ? 'Simpan Perubahan' : 'Submit'}
          </button>
        </div>
    </form>
  );
}
