"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from 'next/navigation';
import SidebarMahasiswa from '@/components/layout/mahasiswa/SidebarMahasiswa';
import HeaderMahasiswa from '@/components/layout/mahasiswa/HeaderMahasiswa';

export default function MahasiswaProfil() {
  const router = useRouter();
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authToken, setAuthToken] = useState('');

  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    user_id: '',
    name: '',
    email: '',
    npm: '',
    prodi_id: '',
    nama_prodi: '',
    ipk: '',
    foto: '/avatar.png',
    semester: '',
    judul_penelitian: ''
  });
  const [namaLengkap, setNamaLengkap] = useState('');
  const [prodi, setProdi] = useState('');
  const [prodiId, setProdiId] = useState('');
  const [npm, setNpm] = useState('');
  const [semester, setSemester] = useState('');
  const [email, setEmail] = useState('');
  const [judulPenelitian, setJudulPenelitian] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('/avatar.png');

  // Daftar program studi
  const programStudies = [
    { id: 1, nama: 'Budidaya Perairan' },
    { id: 2, nama: 'Ilmu Kelautan' },
    { id: 3, nama: 'Sumberdaya Akuatik' }
  ];

  useEffect(() => {
    // Fetch user profile data
    const fetchProfile = async () => {
      try {
        setIsLoading(true); // Set loading ke true saat mulai fetch
        console.log('Fetching profile data...');
        const apiUrl = 'https://api.simopik.biz.id/api/mahasiswa/profile/5';
        console.log('API URL:', apiUrl);
        
        const response = await fetch(apiUrl, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        }); 
        
        console.log('Response status:', response.status);
        const responseText = await response.text();
        console.log('Raw response:', responseText);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        try {
          const data = JSON.parse(responseText);
          console.log('Parsed data:', data);
          if (data) {
            console.log('API Response Data:', data);
            console.log('prodi from API:', data.prodi, 'type:', typeof data.prodi);
            
            setUserData(data);
            setNamaLengkap(data.name || '');
            
            // Handle program study data
            if (data.prodi) {
              setProdi(data.prodi.nama || '');
              setProdiId(data.prodi.id || '');
            } else {
              setProdi(data.nama_prodi || '');
              setProdiId(data.prodi_id ? Number(data.prodi_id) : '');
            }
            
            console.log('Setting prodi:', data.prodi?.nama || data.nama_prodi);
            console.log('Setting prodiId:', data.prodi?.id || data.prodi_id);
            
            setNpm(data.npm || '');
            setSemester(data.semester || '');
            setEmail(data.email || '');
            setJudulPenelitian(data.judul_penelitian || '');
            if (data.foto) {
              setAvatarUrl(data.foto);
            }
          }
        } catch (jsonError) {
          console.error('Error parsing JSON:', jsonError);
          console.error('Response that failed to parse:', responseText);
          throw new Error('Invalid JSON response from server');
        }
      } catch (error) {
        console.error('Error in fetchProfile:', error);
        alert('Gagal memuat profil. Silakan coba lagi nanti. ' + error.message);
      } finally {
        setIsLoading(false); // Pastikan loading di-set ke false setelah selesai
      }
    };

    fetchProfile();

    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfile(false);
      }
    }
    if (openProfile) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openProfile]);

  const triggerAvatarSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    try {
      // Validate input
      if (!npm || !prodiId || !semester) {
        alert('Mohon lengkapi semua data yang diperlukan');
        return;
      }

      // Debug log the values
      console.log('Saving with:', {
        npm: npm.trim(),
        prodiId: prodiId,
        semester: semester.trim(),
        judulPenelitian: judulPenelitian ? judulPenelitian.trim() : ''
      });
      
      // Ensure prodi_id is valid
      if (!prodiId && prodiId !== 0) {
        console.error('Invalid prodiId:', prodiId);
        throw new Error('ID Program Studi tidak valid');
      }

      const payload = {
        user_id: userData.user_id,
        npm: npm.trim(),
        prodi_id: prodiId,  // Use the prodiId state
        semester: semester.trim(),
        judul_penelitian: judulPenelitian ? judulPenelitian.trim() : ''
      };

      console.log('Sending update with payload:', payload);

      console.log('Sending payload to server:', JSON.stringify(payload, null, 2));
      
      const response = await fetch('https://api.simopik.biz.id/api/mahasiswa/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${authToken}` // Add auth token if required
        },
        body: JSON.stringify(payload)
      });

      const responseText = await response.text();
      console.log('Update response status:', response.status);
      console.log('Update response:', responseText);

      if (!response.ok) {
        let errorMessage = `Gagal memperbarui profil. Kode error: ${response.status}`;
        try {
          const errorData = JSON.parse(responseText);
          if (errorData.message) {
            errorMessage = errorData.message;
          } else if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch (e) {
          console.error('Error parsing error response:', e);
        }
        throw new Error(errorMessage);
      }

      try {
        const result = JSON.parse(responseText);
        console.log('Parsed update response:', result);
        
        // Update state with new data
        setUserData(prev => ({
          ...prev,
          npm: payload.npm,
          prodi_id: payload.prodi_id,
          nama_prodi: prodi, // Update program studi name if needed
          semester: payload.semester,
          judul_penelitian: payload.judul_penelitian
        }));
        
        alert("Profil berhasil diperbarui");
        setIsEditing(false);
      } catch (jsonError) {
        console.error('Error parsing update response:', jsonError);
        console.error('Raw response:', responseText);
        throw new Error('Terjadi kesalahan saat memproses respons dari server');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Gagal memperbarui profil. ' + (error.message || 'Silakan coba lagi nanti.'));
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };


  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <SidebarMahasiswa 
        isOpen={sidebarOpen} 
        onToggle={toggleSidebar}
      />

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        {/* Header */}
        <HeaderMahasiswa 
          onToggleSidebar={toggleSidebar}
        />


        {/* Content */}
        <main className="flex-1 px-8">
          <h1 className="text-2xl font-bold mt-6 mb-6 font-poppins">Profil Pengguna</h1>

          {/* Card Profil */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10">
            <div className="grid grid-cols-12 gap-4">
              {/* Avatar */}
              <div className="col-span-12 md:col-span-2 flex justify-center md:justify-start">
                <div className="relative w-28 h-28 rounded-full bg-gray-100 overflow-hidden border border-gray-400">
                  <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  {isEditing && (
                    <button
                      type="button"
                      onClick={triggerAvatarSelect}
                      className="absolute bottom-1 right-1 bg-white/90 hover:bg-white text-gray-700 border rounded-full p-1 shadow cursor-pointer"
                      title="Ubah avatar"
                    >
                      <span className="material-icons text-sm">edit</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Form */}
              <div className="col-span-12 md:col-span-10 space-y-4">
                {/* Nama Lengkap */}
                <div>
                  <label className="block text-sm mb-1 text-gray-700">Nama Lengkap</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={namaLengkap}
                      onChange={(e) => setNamaLengkap(e.target.value)}
                      disabled={!isEditing}
                      className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                    />
                  </div>
                </div>

                {/* Program Studi */}
                <div>
                  <label className="block text-sm mb-1 text-gray-700">Program Studi</label>
                  <select
                    value={prodiId}
                    onChange={(e) => {
                      const selectedOption = programStudies.find(p => p.id === parseInt(e.target.value));
                      if (selectedOption) {
                        setProdi(selectedOption.name);
                        setProdiId(selectedOption.id);
                      }
                    }}
                    disabled={!isEditing}
                    className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                  >
                    <option value="">Pilih Program Studi</option>
                    {programStudies.map((prodi) => (
                      <option key={prodi.id} value={prodi.id}>
                        {prodi.nama}
                      </option>
                    ))}
                  </select>
                </div>

                {/* NPM + Semester */}
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <label className="block text-sm mb-1 text-gray-700">NPM</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={npm}
                        onChange={(e) => setNpm(e.target.value)}
                        disabled={!isEditing}
                        className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <label className="block text-sm mb-1 text-gray-700">Semester</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        disabled={!isEditing}
                        className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm mb-1 text-gray-700">Email</label>
                  <input
                    type="email"
                    value={email}
                    readOnly
                    className="w-full border border-gray-400 rounded px-3 py-2 text-sm bg-gray-100"
                  />
                </div>

                {/* Password section temporarily disabled */}

                {/* Judul Penelitian */}
                <div>
                  <label className="block text-sm mb-1 text-gray-700">Judul Penelitian</label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={judulPenelitian}
                      onChange={(e) => setJudulPenelitian(e.target.value)}
                      disabled={!isEditing}
                      className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                    />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    className={`px-4 py-2 rounded transition cursor-pointer ${isEditing ? 'bg-green-500 hover:bg-green-600' : 'bg-[#3F87F5] hover:bg-blue-600'} text-white`}
                  >
                    {isEditing ? 'Simpan' : 'Edit Profil'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-6 shadow text-center text-xs text-gray-800">
          Copyright © 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
