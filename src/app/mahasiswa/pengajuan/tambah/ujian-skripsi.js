'use client';

import { useState, useEffect } from 'react';

export function FormUjianSkripsi({ onClose, onSave, isEditMode = false, initialData = {} }) {
  const initialFormData = {
    judul: '',
    pembimbing1: '',
    pembimbing2: '',
    penguji1: '',
    penguji2: '',
    pembahas: '',
    tanggal: '',
    tanggal_ujian: '',
    waktu: '',
    ruangan: '',
    kategori: '',
    status: 'Diajukan',
    jenis: 'Ujian Skripsi',
    file: null,
    file2: null,
    skor_toefl: ''
  };

  const [formData, setFormData] = useState(initialFormData);
  
  const [isVerified, setIsVerified] = useState(false);
  const [file, setFile] = useState(null);
  const [file2, setFile2] = useState(null);
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherValue, setOtherValue] = useState('');

  // Initialize form with initialData when in edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData({
        ...initialFormData,
        ...initialData,
        // Ensure no undefined values
        tanggal: initialData.tanggal || '',
        tanggal_ujian: initialData.tanggal_ujian || '',
        waktu: initialData.waktu || '',
        ruangan: initialData.ruangan || '',
        kategori: initialData.kategori || '',
        pembahas: initialData.pembahas || '',
        skor_toefl: initialData.skor_toefl || ''
      });
      
      if (initialData.file) setFile(initialData.file);
      if (initialData.file2) setFile2(initialData.file2);
      
      setIsVerified(true);
    } else if (!isEditMode) {
      // Reset form for new submission
      setFormData(initialFormData);
      setFile(null);
      setFile2(null);
      setShowOtherInput(false);
      setOtherValue('');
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
      file: file || (initialData ? initialData.file : null),
      file2: file2 || (initialData ? initialData.file2 : null),
      status: isEditMode ? formData.status : 'Diajukan',
      id: isEditMode ? (initialData ? initialData.id : null) : Date.now(),
      // Pastikan semua field memiliki nilai default
      kategori: formData.kategori || '',
      ruangan: formData.ruangan || ''
    };
    
    onSave(submissionData, isEditMode ? (initialData ? initialData.id : null) : null);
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

  const handleFileChange2 = (e) => { // 
    if (e.target.files && e.target.files[0]) {
      setFile2(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    document.getElementById('file-upload').value = '';
  };

  const removeFile2 = () => { //
    setFile2(null);
    document.getElementById('file-upload-2').value = '';
  };

  const handleOtherChange = (e) => {
    const value = e.target.value;
    setOtherValue(value);
    setShowOtherInput(value === 'Other');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Syarat & Dokumen */}
      <div className="grid grid-cols-2 gap-6 bg-[#E5FBFD] rounded-lg border border-blue-200 p-6 pl-5">
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm pl-1">🗎 Syarat:</h3>
          <ul className="list-disc pl-5 text-sm space-y-1 text-blue-700">
            <li>Mahasiswa aktif</li>
            <li>Transkrip nilai resmi dengan jumlah &gt; 140 SKS dan sudah tervalidasi KPS</li>
            <li>Nilai D maksimal 4 buah dan tanpa nilai E (MK Wajib)</li>
            <li>Nilai seminar proposal dan seminar hasil sudah tercantum dalam transkrip</li>
            <li>Nilai IPK &gt; 2.00</li>
          </ul>
        </div>
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm">🗐 Dokumen yang Diperlukan:</h3>
          <ol className="list-decimal pl-5 text-sm space-y-1 text-blue-700">
            <li>Transkrip Nilai terbaru</li>
            <li>Salinan UKT terakhir yang dilegalisir</li>
            <li>Kartu Kendali skripsi setelah seminar hasil</li>
            <li>Salinan hasil tes Bahasa Inggris dari Balai Bahasa Unila</li>
            <li>Formulir persetujuan ujian skripsi oleh dosen pembimbing dan pembahas</li>
            <li>Surat keterangan tentang publikasi (dari jurnal atau dosen pembimbing)</li>
            <li>Surat pemindahtanganan data skripsi</li>
            <li>Sertifikat PKKMB </li>
            <li>Undangan kepada dosen</li>
            <li>Formulir Penilaian dan Berita Acara</li>
            <li>Kritik saran</li>
            <li>Draft skripsi yang ditandatangani asli oleh pembimbing utama/ketua 
                dan pembimbing pembantu/sekretaris</li>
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
                value={formData.tanggal}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Tanggal Ujian Skripsi <span className="text-red-500">*</span></label>
              <input 
                type="date" 
                name="tanggal_ujian"
                value={formData.tanggal_ujian}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Waktu Pelaksanaan Ujian Skripsi <span className="text-red-500">*</span></label>
              <input 
                type="time" 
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
            <label className="text-sm text-gray-700">Tempat Pelaksanaan Ujian Skripsi: <span className="text-red-500">*</span></label>
            <div className="grid grid-cols-3 gap-4 text-sm mt-3">
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Zoom Meeting" 
                  checked={formData.kategori === 'Zoom Meeting'}
                  onChange={handleInputChange}
                /> Zoom Meeting
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Ruang Seminar K" 
                  checked={formData.kategori === 'Ruang Seminar K'}
                  onChange={handleInputChange}
                /> Ruang Seminar K
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Ruang Seminar M2" 
                  checked={formData.kategori === 'Ruang Seminar M2'}
                  onChange={handleInputChange}
                /> Ruang Seminar M2
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">Judul Skripsi <span className="text-red-500">*</span></label>
            <textarea 
              name="judul"
              value={formData.judul}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              rows={3} 
              placeholder="Masukkan judul skripsi..." 
              required
            />
          </div>

          {/* Dosen-dosen */}
          <div className="space-y-1 -mt-2">
            <label className="text-sm text-gray-700">
              Nama Dosen Pembimbing 1 <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="pembimbing1"
              value={formData.pembimbing1}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">
              Nama Dosen Pembimbing 2 <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="pembimbing2"
              value={formData.pembimbing2}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">
              Nama Dosen Pembahas <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="pembahas"
              value={formData.pembahas}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
              required
            />
          </div>

            {/*Skor TOEFL*/}
            <div className="space-y-1 -mt-2">
              <label className="text-sm text-gray-700">
                Skor TOEFL <span className="text-red-500">*</span>
              </label>
              <input 
                type="number" 
                name="skor_toefl"
                value={formData.skor_toefl || ''}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan skor TOEFL" 
                required
                min="0"
                max="677"
              />
            </div>
            
            {/*Publikasi Penelitian*/}
            <div className="space-y-1">
                <label className="text-sm text-gray-700">Luaran Skripsi:</label>
                <div className="grid grid-cols-3 gap-4 text-sm mt-3">
                    <label className="flex items-center gap-2">
                        <input type="radio" name="luaran" value="Seminar Lokal" /> Seminar Lokal
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="luaran" value="Seminar Nasional" /> Seminar Nasional
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="luaran" value="Seminar Internasional" /> Seminar Internasional
                    </label>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-sm text-gray-700">Artikel Ilmiah: <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-3 gap-4 text-sm mt-3">
                    <label className="flex items-center gap-2">
                        <input type="radio" name="artikel" value="Prosiding" /> Prosiding
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="artikel" value="Jurnal Tidak Terakreditasi" /> Jurnal Tidak Terakreditasi
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="artikel" value="Jurnal Terakreditasi Nasional" /> Jurnal Terakreditasi Nasional
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="artikel" value="Jurnal Terakreditasi Internasional" /> Jurnal Terakreditasi Internasional
                    </label>
                    <label className="flex items-center gap-2">
                        <input type="radio" name="artikel" value="Tidak ada" /> Tidak ada
                    </label>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-sm text-gray-700">Lain-lain:</label>
                <div className="grid grid-cols-3 gap-4 text-sm mt-3">
                    <label className="flex items-center gap-2">
                        <input 
                            type="radio" 
                            name="lainnya" 
                            value="Buku" 
                            onChange={() => setShowOtherInput(false)} 
                        /> 
                        Buku
                    </label>
                    <div className="flex items-center gap-2 col-span-2">
                        <label className="flex items-center gap-2">
                            <input 
                                type="radio" 
                                name="lainnya" 
                                value="Other"
                                onChange={() => setShowOtherInput(true)} 
                            />
                            Other:
                        </label>
                        {showOtherInput && (
                            <input
                                type="text"
                                value={otherValue}
                                onChange={(e) => setOtherValue(e.target.value)}
                                className="px-1 py-1 text-s"
                                placeholder="_______________________"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>



      {/* Upload File 1 */}
      <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-700">
              Berkas Persyaratan Seminar Proposal No 1-11 <span className="text-red-500">*</span>
            </label><br />
            <label className="text-xs text-gray-600">
              Scan dokumen secara jelas dan berurut, konversi menjadi file .PDF dengan ukuran maksimal 10 MB
            </label>
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50 mt-2"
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
              <p>Click to browse or drag files</p>
            </div>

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

          {/* Upload File 2 (Tambahan Baru) */}
          <div>
            <label className="text-sm text-gray-700">
              Draft Skripsi <span className="text-red-500">*</span>
            </label><br />
            <label className="text-xs text-gray-600">
              Upload dokumen dengan format .PDF maksimal 10 MB
            </label>
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 cursor-pointer hover:bg-gray-50 mt-2"
              onClick={() => document.getElementById('file-upload-2').click()}
            >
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

      {/* Submit Button */}
      <div className="flex justify-end space-x-3 mt-8">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 border border-gray-400 rounded text-sm hover:bg-gray-100"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={!isVerified}
          className={`px-4 py-2 rounded text-sm text-white ${
            isVerified ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          {isEditMode ? 'Simpan Perubahan' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
