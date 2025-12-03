"use client";
import { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/layout/dosen-pembimbing/SidebarDosenPembimbing";
import Header from "@/components/layout/dosen-pembimbing/HeaderDosenPembimbing";

export default function DosenPembimbingProfil() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);

  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [namaLengkap, setNamaLengkap] = useState("Michael Jackson, B.Eng., M.Eng., Ph.D.");
  const [prodi, setProdi] = useState("Budidaya Perairan");
  const [nip, setNip] = useState("199912122009022001");
  const [email] = useState("michaeljackson2025@gmail.com");
  const [avatarUrl, setAvatarUrl] = useState("/avatar.png");

  useEffect(() => {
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

  const handleSave = () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }
    const data = { namaLengkap, prodi, nip, email, avatarUrl };
    console.log("Simpan profil dosen:", data);
    alert("Profil dosen berhasil diperbarui.");
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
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
                    value={prodi}
                    onChange={(e) => setProdi(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                  >
                    <option>Budidaya Perairan</option>
                    <option>Ilmu Kelautan</option>
                    <option>Sumberdaya Akuatik</option>
                  </select>
                </div>

                {/* NIP */}
                <div>
                  <label className="block text-sm mb-1 text-gray-700">NIP</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={nip}
                      onChange={(e) => setNip(e.target.value)}
                      disabled={!isEditing}
                      className={`w-full border border-gray-400 rounded px-3 py-2 text-sm ${isEditing ? 'bg-white' : 'bg-gray-100'}`}
                    />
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
