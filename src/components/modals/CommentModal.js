import { useRef, useState } from 'react';

export default function CommentModal({ 
  isOpen, 
  onClose, 
  bimbingan, 
  comment, 
  setComment, 
  onFileChange, 
  onSubmit, 
  selectedFileName,
  file,
  removeFile
}) {
  const [filePreview, setFilePreview] = useState(selectedFileName);
  const isEditMode = !!selectedFileName;
  const fileInputRef = useRef(null);

  if (!isOpen || !bimbingan) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Beri Komentar</h2>
          <button
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <span className="material-icons">close</span>
          </button>
          </div>
          
        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          <div className="bg-white p-6 pt-4 rounded-lg border border-gray-200 mb-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Nama
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {bimbingan.nama}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    NPM
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {bimbingan.npm}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Program Studi
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {bimbingan.prodi}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Peran Dosen
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {bimbingan.peranDosen}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Tujuan Bimbingan
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {bimbingan.tujuanBimbingan}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Keterangan Mahasiswa
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50 min-h-[100px]">
                  Keterangan dari mahasiswa akan muncul di sini...
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Beri Komentar <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Tulis komentar Anda di sini..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Upload Dokumen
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
                    onChange={(e) => {
                      const selectedFile = e.target.files[0];
                      if (selectedFile) {
                        setFilePreview(selectedFile.name);
                        onFileChange(e);
                      }
                    }}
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
                        setFilePreview(null);
                        if (removeFile) removeFile();
                        // Reset file input
                        const fileInput = document.getElementById('file-upload');
                        if (fileInput) fileInput.value = '';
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
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onSubmit}
              className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
