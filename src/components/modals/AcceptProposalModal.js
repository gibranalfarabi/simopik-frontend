import { useState } from 'react';

export default function AcceptProposalModal({ 
  isOpen, 
  onClose, 
  proposal, 
  onSubmit, 
  dosenList = [] // Assuming we'll pass a list of available lecturers
}) {
  const [formData, setFormData] = useState({
    dosenPembimbing1: '',
    dosenPembimbing2: '',
    dosenPembahas: '',
    keterangan: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call the parent's onSubmit handler with the form data
    onSubmit({
      ...formData,
      status: 'Diterima',
      tanggalVerifikasi: new Date().toISOString()
    });
    onClose();
  };

  if (!isOpen || !proposal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Validasi Usul Judul</h2>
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
                  Judul Penelitian
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50 min-h-[60px]">
                  {proposal.judul}
                </div>
              </div>
            </div>
          </div>

          {/* Dosen Selection Section */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Dosen Pembimbing 1 <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="dosenPembimbing1"
                      value={formData.dosenPembimbing1}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 text-gray-500 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Pilih Dosen</option>
                      {dosenList.map((dosen) => (
                        <option key={dosen.id} value={dosen.id}>
                          {dosen.nama} - {dosen.nidn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Dosen Pembimbing 2 <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="dosenPembimbing2"
                      value={formData.dosenPembimbing2}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 text-gray-500 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Pilih Dosen</option>
                      {dosenList.map((dosen) => (
                        <option key={dosen.id} value={dosen.id}>
                          {dosen.nama} - {dosen.nidn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Dosen Pembahas <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="dosenPembahas"
                      value={formData.dosenPembahas}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 text-gray-500 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Pilih Dosen</option>
                      {dosenList.map((dosen) => (
                        <option key={dosen.id} value={dosen.id}>
                          {dosen.nama} - {dosen.nidn}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
            
                {/* Keterangan */}
                <div className="space-y-2 mt-4">
                    <label className="block text-sm font-medium text-gray-700">
                    Keterangan
                    </label>
                    <textarea
                    name="keterangan"
                    value={formData.keterangan}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Tambahkan keterangan..."
                    ></textarea>
                </div>
              </div>
                        {/* Action Buttons */}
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
              onClick={handleSubmit}
              className="px-5 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 cursor-pointer"
              disabled={!formData.dosenPembimbing1 || !formData.dosenPembimbing2 || !formData.dosenPembahas}
            >
              Terima
            </button>
          </div>
          </div>
        </div>
      </div>
  );
};
