'use client';

import { useState } from 'react';

export function FormUsulJudul({onClose}) {
  const [isVerified, setIsVerified] = useState(false);
  const [file, setFile] = useState(null);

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
    document.getElementById('file-upload').value = '';
  };

  return (
    <div className="space-y-6">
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
              <label className="text-sm text-gray-700">IPK <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                step="0.01" 
                className="w-full border rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan IPK" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-gray-700">Jumlah SKS yang sudah diambil <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                className="w-full border rounded px-3 py-2 text-sm mt-1" 
                placeholder="Masukkan jumlah SKS" 
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">Judul Skripsi yang Diajukan <span className="text-red-500">*</span></label>
            <textarea 
              className="w-full border rounded px-3 py-2 text-sm mt-1" 
              rows={3} 
              placeholder="Masukkan judul skripsi..." 
            />
          </div>

          <div className="space-y-1 -mt-2">
            <label className="text-sm text-gray-700">
              Apakah sudah berkonsultasi dengan dosen terkait penelitian? Jika sudah, tuliskan nama dosen tersebut <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              className="w-full border rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
            />
          </div>

          {/* Jenis penelitian */}
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Penelitian yang akan dilakukan termasuk kategori berikut: <span className="text-red-500">*</span></label>
            <div className="grid grid-cols-3 gap-4 text-sm mt-3">
              <label className="flex items-center gap-2"><input type="radio" name="kategori" /> Proyek Dosen</label>
              <label className="flex items-center gap-2"><input type="radio" name="kategori" /> Mandiri</label>
              <label className="flex items-center gap-2"><input type="radio" name="kategori" /> Kerjasama</label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm text-gray-700">
              Jika penelitian yang akan dilakukan masuk dalam Kategori kerjasama dengan instansi lain, 
              tuliskan nama instansi yang terkait: <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              className="w-full border rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama instansi" 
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
              className="w-full border rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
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
              className="w-full border rounded px-3 py-2 text-sm mt-1" 
              placeholder="Masukkan nama dosen" 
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
          Submit
        </button>
      </div>
    </div>
  );
}
