"use client";

import { useState } from 'react';

export default function BatchTable({ 
  batchNumber, 
  data, 
  statusToColor, 
  searchQuery,
  onSearchChange,
  isLoading 
}) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold">Daftar Mahasiswa Batch {batchNumber}</h2>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Cari..."
            className="border border-gray-400 rounded px-3 py-1.5 text-sm"
            value={searchQuery}
            onChange={onSearchChange}
            aria-label="Pencarian pengajuan"
          />
        </div>
      </div>

      {/* Table Section */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white shadow">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr className="bg-gray-100 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Prodi</th>
                <th className="px-4 py-3">Semester</th>
                <th className="px-4 py-3">Dosen Pembimbing</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={`${item.id}-${batchNumber}`} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{item.nama}</td>
                  <td className="px-4 py-3">{item.prodi}</td>
                  <td className="px-4 py-3">{item.semester}</td>
                  <td className="px-4 py-3">{item.dosenPembimbing}</td>
                  <td className="px-3 py-2 flex items-center space-x-2">
                    <span 
                      className={`w-3 h-3 rounded-full ${statusToColor[item.status] || "bg-gray-400"}`}
                    ></span>
                    <span>{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}
          <p className="text-xs text-gray-600 mt-4">
            Menampilkan {data.length} mahasiswa
          </p>
    </div>
    
  );
}
