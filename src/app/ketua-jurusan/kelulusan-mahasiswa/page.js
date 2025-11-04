"use client";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layout/ketua-jurusan/Sidebar';
import Header from '@/components/layout/ketua-jurusan/Header';

import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  PointElement,
  LineElement,
  ArcElement
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement
);



export default function KelulusanMahasiswa() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Sample data for the charts
  const graduationData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'],
    datasets: [
      {
        label: 'Lulus Tepat Waktu',
        data: [12, 19, 3, 5, 2, 3, 15, 8, 7, 10, 12, 15],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
      {
        label: 'Lulus Terlambat',
        data: [2, 3, 5, 4, 6, 2, 5, 3, 4, 2, 3, 5],
        backgroundColor: 'rgba(255, 159, 64, 0.6)',
        borderColor: 'rgba(255, 159, 64, 1)',
        borderWidth: 1,
      }
    ]
  };

  const trendData = {
    labels: ['2019', '2020', '2021', '2022', '2023'],
    datasets: [
      {
        label: 'Jumlah Lulusan',
        data: [120, 145, 160, 178, 195],
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        tension: 0.3,
        fill: true
      }
    ]
  };

  const studyProgramData = {
    labels: ['Ilmu Kelautan', 'Budidaya Perairan', 'Teknologi Hasil Perikanan', 'Manajemen Sumberdaya Perairan'],
    datasets: [
      {
        data: [35, 25, 20, 20],
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Data Kelulusan per Bulan',
        font: {
          size: 16
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Jumlah Mahasiswa'
        }
      }
    }
  };

  const trendOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Trend Kelulusan 5 Tahun Terakhir',
        font: {
          size: 16
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Jumlah Lulusan'
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Persentase Kelulusan per Program Studi',
        font: {
          size: 16
        }
      },
    }
  };

  const statCards = [
    { icon: "assignment", value: "0", title: "Pengajuan", desc: "Total pengajuan Mahasiswa", iconClass: "" },
    { icon: "groups", value: "0", title: "Bimbingan", desc: "Jumlah bimbingan mahasiswa", iconClass: "text-3xl" },
    { icon: "event_note", value: "0", title: "Jadwal Seminar", desc: "Jumlah jadwal seminar mahasiswa", iconClass: "text-3xl" },
    { icon: "bar_chart", value: "0%", title: "Status Skripsi", desc: "Progress skripsi mahasiswa", iconClass: "text-3xl" },
  ];

  // Single useEffect for all side effects
  useEffect(() => {
    // Check if user is logged in
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!user) {
    return <div className="flex justify-center items-center min-h-screen">Memuat...</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
        />

        {/* Content */}
        <main className="flex-1 px-8 ">
          <h1 className="text-xl font-bold mt-6 mb-6 font-poppins">Kelulusan Mahasiswa</h1>

          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {statCards.map((card, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="bg-[#E3F0FF] rounded-lg p-2">
                    <span className={`material-icons text-[#3B82F6] ${card.iconClass}`}>{card.icon}</span>
                  </div>
                  <span className="font-bold text-2xl text-gray-900 mt-1">{card.value}</span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-700 mt-4">{card.title}</div>
                  <div className="text-sm text-gray-500">{card.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Main Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Graduation by Month */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Bar data={graduationData} options={chartOptions} />
            </div>
            
            {/* Graduation Trend */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Line data={trendData} options={trendOptions} />
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Persentase Kelulusan Tepat Waktu</h3>
              <div className="h-64">
                <Line 
                  data={{
                    labels: ['2019', '2020', '2021', '2022', '2023'],
                    datasets: [{
                      label: 'Persentase KTW (%)',
                      data: [75, 78, 82, 85, 88],
                      borderColor: 'rgba(75, 192, 192, 1)',
                      backgroundColor: 'rgba(75, 192, 192, 0.2)',
                      tension: 0.3,
                      fill: true
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      }
                    },
                    scales: {
                      y: {
                        min: 60,
                        max: 100,
                        ticks: {
                          stepSize: 5,
                          callback: function(value) {
                            return value + '%';
                          }
                        },
                        title: {
                          display: true,
                          text: 'Persentase'
                        }
                      },
                      x: {
                        title: {
                          display: true,
                          text: 'Tahun Akademik'
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Status Kelulusan</h3>
              <div className="h-64 flex items-center justify-center">
                <Pie 
                  data={{
                    labels: ['Lulus Tepat Waktu', 'Lulus Terlambat < 1 Tahun', 'Lulus Terlambat > 1 Tahun'],
                    datasets: [{
                      data: [65, 25, 10],
                      backgroundColor: [
                        'rgba(75, 192, 192, 0.6)',
                        'rgba(255, 206, 86, 0.6)',
                        'rgba(255, 99, 132, 0.6)'
                      ],
                      borderColor: [
                        'rgba(75, 192, 192, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(255, 99, 132, 1)'
                      ],
                      borderWidth: 1
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-auto shadow text-center text-xs text-gray-800">
          Copyright 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}