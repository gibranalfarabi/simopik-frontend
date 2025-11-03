'use client';

import React from 'react';

const DetailUsulanModal = ({ isOpen, onClose, proposal, onAction }) => {
  if (!isOpen || !proposal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-7 z-50">
      <div className="bg-[#FAFAFA] w-[900px] max-h-[90vh] flex flex-col shadow-lg border border-gray-200 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#EEEEEE] px-6 py-3 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 m-0">Detail Usulan Judul</h2>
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

              <div className="space-y-">
                <label className="block text-sm font-medium text-gray-700">
                  Program Studi
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.programStudi}
                </div>
              </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  IPK
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.ipk}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Jumlah SKS
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.sks} SKS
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

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Dosen Konsultasi
              </label>
              <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                {proposal.dosenKonsultasi || '-'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Kategori Penelitian
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.kategori}
                </div>
              </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Nama Instansi
                  </label>
                  <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                    {proposal.instansi || '-'}
                  </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Usulan Komisi Pembimbing 1
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.pembimbing1 || '-'}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Usulan Komisi Pembimbing 2
                </label>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm bg-gray-50">
                  {proposal.pembimbing2 || '-'}
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Dokumen Persyaratan Usul Judul
              </label>
              <div className="border border-gray-200 rounded-md p-3 flex items-center justify-between bg-gray-50">
                <div className="flex items-center">
                  <span className="material-icons text-gray-400 mr-3">description</span>
                  <span className="text-sm">Proposal_Penelitian_{proposal.id}.pdf</span>
                </div>
                <button 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center cursor-pointer"
                  onClick={() => {}}
                >
                  <span className="material-icons text-base mr-1">download</span>
                  Unduh
                </button>
              </div>
            </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 cursor-pointer"
          >
            Tutup
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailUsulanModal;
