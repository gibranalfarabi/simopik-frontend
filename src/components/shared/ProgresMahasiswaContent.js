"use client";

import { useState, useEffect } from 'react';
import BatchTable from '../progres-mahasiswa/BatchTable';

export default function ProgresMahasiswaContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [data, setData] = useState([]);
  const [tahunAjaran, setTahunAjaran] = useState('2025-2026');
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [batchQueries, setBatchQueries] = useState(Array(6).fill(''));

  // Mock data - replace with actual API call
  const mockData = [
    {
      id: 1,
      nama: 'John Doe',
      prodi: 'Teknik Informatika',
      semester: 'Semester 8',
      dosenPembimbing: 'Dr. Ahmad Budiman, M.Si',
      status: 'Tepat Waktu',
      batch: 1
    },
    {
      id: 2,
      nama: 'Jane Smith',
      prodi: 'Teknik Informatika',
      semester: 'Semester 7',
      dosenPembimbing: 'Prof. Budi Santoso, M.Sc., Ph.D',
      status: 'Sedang Proses',
      batch: 2
    },
    {
      id: 3,
      nama: 'Bob Johnson',
      prodi: 'Teknik Informatika',
      semester: 'Semester 8',
      dosenPembimbing: 'Dr. Siti Rahayu, M.Si',
      status: 'Terlambat',
      batch: 1
    },
    ...Array.from({ length: 15 }, (_, i) => ({
      id: i + 4,
      nama: `Mahasiswa ${i + 4}`,
      prodi: ['Teknik Informatika', 'Sistem Informasi', 'Teknik Komputer'][i % 3],
      semester: `Semester ${(i % 8) + 1}`,
      dosenPembimbing: `Dosen ${String.fromCharCode(65 + (i % 5))}. ${['Budi', 'Ani', 'Citra', 'Dewi', 'Eka'][i % 5]}`,
      status: ['Tepat Waktu', 'Sedang Proses', 'Terlambat'][i % 3],
      batch: (i % 6) + 1
    }))
  ];

  const statusToColor = {
    'Tepat Waktu': "bg-green-500",
    'Sedang Proses': "bg-yellow-400",
    'Terlambat': "bg-red-500",
  };

  // Simulate API call
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        setData(mockData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [tahunAjaran]);

  // Generate tahun ajaran options with batch information
  const tahunAjaranOptions = [
    { value: '2024-2025', label: '2024/2025', batches: 0 },
    { value: '2025-2026', label: '2025/2026', batches: 6 },
    { value: '2026-2027', label: '2026/2027', batches: 3 },
    { value: '2027-2028', label: '2027/2028', batches: 0 }
  ];
  
  // Get the number of batches for the selected period
  const selectedPeriod = tahunAjaranOptions.find(period => period.value === tahunAjaran);
  const numberOfBatches = selectedPeriod ? selectedPeriod.batches : 0;

  // Filter data by batch and search query
  const filterDataByBatch = (batchNumber, searchQuery) => {
    const q = searchQuery.trim().toLowerCase();
    return data
      .filter(item => item.batch === batchNumber)
      .filter(item => {
        if (!q) return true;
        return [item.nama, item.prodi, item.semester, item.dosenPembimbing, item.status]
          .map(v => String(v).toLowerCase())
          .some(text => text.includes(q));
      });
  };
  
  // Handle search input change for a specific batch
  const handleSearchChange = (batchIndex, value) => {
    const newQueries = [...batchQueries];
    newQueries[batchIndex] = value;
    setBatchQueries(newQueries);
  };

  // Reset to first page when any query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [batchQueries]);

  return (
    <div className="px-8 bg-[#FAFAFA]">
      {/* Filter Section */}
      <h1 className="text-xl font-bold mt-6 font-poppins">Progres Skripsi Mahasiswa</h1>
      <div className={`flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-4 ml-190`}>
        <label htmlFor="tahunAjaran" className="text-sm font-medium text-gray-700 whitespace-nowrap">
          Periode:
        </label>
        <select
          id="tahunAjaran"
          value={tahunAjaran}
          onChange={(e) => {
            setTahunAjaran(e.target.value);
            // Reset all search queries when changing period
            setBatchQueries(Array(6).fill(''));
          }}
          className="block w-[130px] pl-3 pr-5 py-2 text-xs border border-gray-400 sm:text-sm rounded-md bg-white"
        >
          {tahunAjaranOptions.map((period) => (
            <option key={period.value} value={period.value}>
              {period.label}
            </option>
          ))}
        </select>
      </div>

      {/* Render Batch Tables based on selected period */}
      {numberOfBatches > 0 ? (
        Array.from({ length: numberOfBatches }, (_, i) => i + 1).map((batchNumber, index) => {
          const batchData = filterDataByBatch(batchNumber, batchQueries[index]);
          return (
            <BatchTable
              key={`batch-${batchNumber}`}
              batchNumber={batchNumber}
              data={batchData}
              statusToColor={statusToColor}
              searchQuery={batchQueries[index]}
              onSearchChange={(e) => handleSearchChange(index, e.target.value)}
              isLoading={isLoading}
            />
          );
        })
      ) : (
        <div className="bg-white rounded-lg shadow-lg p-6 text-center text-gray-500">
          Tidak ada data batch untuk periode {tahunAjaran}
        </div>
      )}
    </div>
  );
}
