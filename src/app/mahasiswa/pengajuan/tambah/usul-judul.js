'use client';

import { useState, useEffect } from 'react';

export function FormUsulJudul({ onClose, initialData = {}, onSave, isEditMode = false }) {
  const [formData, setFormData] = useState({
    ipk: '',
    sks: '',
    judul: '',
    dosenKonsultasi: '',
    kategori: '',
    instansi: '',
    pembimbing1: '',
    pembimbing2: '',
    status: 'Diajukan',
    tanggal: new Date().toLocaleDateString('id-ID'),
    jenis: 'Usul Judul Penelitian'
  });
  
  const [isVerified, setIsVerified] = useState(false);
  const [file, setFile] = useState(null);

  // Initialize form with initialData when in edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData(prev => ({
        ...prev,
        ...initialData,
        // Ensure these fields have default values if not provided
        status: initialData.status || 'Diajukan',
        tanggal: initialData.tanggal || new Date().toLocaleDateString('id-ID'),
        jenis: initialData.jenis || 'Usul Judul Penelitian'
      }));
      setIsVerified(true); // Assume verified for edits
    }
  }, [isEditMode, initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
      status: isEditMode ? initialData.status : 'Diajukan',
      id: isEditMode ? initialData.id : Date.now(),
      tanggal: isEditMode ? initialData.tanggal : new Date().toLocaleDateString('id-ID')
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
            <li>Transkrip nilai resmi dengan jumlah &gt; 110 SKS</li>
            <li>Nilai D maksimal 4 buah dan tanpa nilai E (MK Wajib)</li>
            <li>IPK &gt; 2.00</li>
          </ul>
        </div>
        <div>
          <h3 className="text-blue-700 font-semibold mb-2 text-sm">🗐 Dokumen yang Diperlukan:</h3>
          <ol className="list-decimal pl-5 text-sm space-y-1 text-blue-700">
            <li>Transkrip Nilai terbaru</li>
            <li>Salinan UKT terakhir yang dilegalisir</li>
            <li>Formulir rekomendasi Dosen Pembimbing Akademik</li>
            <li>Formulir rekomendasi Ketua Program Studi</li>
            <li>Sinopsis penelitian</li>
            <li>Formulir permohonan Dosen Pembimbing dan Dosen Pembahas</li>
          </ol>
        </div>
      </div>

      {/* Form Input Mahasiswa */}
      <div className="bg-white p-6 pb-8 rounded-lg border border-gray-200">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm text-gray-700">IPK (Contoh: 3,50) <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                name="ipk"
                step="0.01" 
                min="0"
                max="4"
                value={formData.ipk}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan IPK" 
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Jumlah SKS yang sudah diambil <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                name="sks"
                min="0"
                value={formData.sks}
                onChange={handleInputChange}
                className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan jumlah SKS" 
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">Judul Skripsi yang Diajukan <span className="text-red-500">*</span></label>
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

          <div className="space-y-1 -mt-2">
            <label className="text-sm text-gray-700">
              Apakah sudah berkonsultasi dengan dosen terkait penelitian? Jika sudah, tuliskan nama dosen tersebut <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="dosenKonsultasi"
              value={formData.dosenKonsultasi}
              onChange={handleInputChange}
              className="w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
              required
            />
          </div>

          {/* Jenis penelitian */}
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Penelitian yang akan dilakukan termasuk kategori berikut: <span className="text-red-500">*</span></label>
            <div className="grid grid-cols-3 gap-4 text-sm mt-3">
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Proyek Dosen"
                  checked={formData.kategori === 'Proyek Dosen'}
                  onChange={handleInputChange}
                  required
                /> 
                Proyek Dosen
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Mandiri"
                  checked={formData.kategori === 'Mandiri'}
                  onChange={handleInputChange}
                /> 
                Mandiri
              </label>
              <label className="flex items-center gap-2">
                <input 
                  type="radio" 
                  name="kategori" 
                  value="Kerjasama"
                  checked={formData.kategori === 'Kerjasama'}
                  onChange={handleInputChange}
                /> 
                Kerjasama
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">
              Jika penelitian yang akan dilakukan masuk dalam Kategori kerjasama dengan instansi lain, 
              tuliskan nama instansi yang terkait: <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="instansi"
              value={formData.instansi || ''}
              onChange={handleInputChange}
              disabled={formData.kategori !== 'Kerjasama'}
              className={`w-full border border-gray-400 rounded px-3 py-2 text-sm mt-1 ${
                formData.kategori !== 'Kerjasama' ? 'bg-gray-100' : ''
              }`}
              placeholder={
                formData.kategori === 'Kerjasama' 
                  ? 'Masukkan nama instansi' 
                  : 'Hanya untuk kategori Kerjasama'
              }
              required={formData.kategori === 'Kerjasama'}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">
              Usulan Komisi Pembimbing 1 
              (usulan ini bisa menjadi pertimbangan dalam penentuan komisi pembimbing, 
              tetapi keputusan akhirnya tetap berdasarkan bidang keahlian dan kuota setiap dosen) <span className="text-red-500">*</span>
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
              Usulan Komisi Pembimbing 2 
              (usulan ini bisa menjadi pertimbangan dalam penentuan komisi pembimbing, 
              tetapi keputusan akhirnya tetap berdasarkan bidang keahlian dan kuota setiap dosen) <span className="text-red-500">*</span>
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
        </div>
      </div>

      {/* Upload File */}
      <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200">
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-700">Berkas Persyaratan Usul Judul No 1-6 <span className="text-red-500">*</span></label><br></br>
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
      <div className="flex justify-end gap-3">
        <button 
        type="button" 
        onClick={onClose} 
        className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-sm 
        hover:bg-gray-100 transition-colors hover:cursor-pointer"
        >
          Batal
        </button>
        <button 
          type="submit" 
          className={`px-6 py-2 rounded text-sm transition-colors font-medium ${
            isVerified 
              ? 'bg-[#3F87F5] text-white hover:bg-blue-600 cursor-pointer' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!isVerified}
        >
          {isEditMode ? 'Update' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
