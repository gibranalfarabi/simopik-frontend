"use client";
import { useEffect, useRef, useState } from "react";
import SidebarMahasiswa from "@/components/layout/mahasiswa/SidebarMahasiswa";
import HeaderMahasiswa from "@/components/layout/mahasiswa/HeaderMahasiswa";

export default function MahasiswaProfil() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const profileRef = useRef(null);
  const fileInputRef = useRef(null);

  // Form state
  const [namaLengkap, setNamaLengkap] = useState("Gibran Alfarabi");
  const [prodi, setProdi] = useState("Budidaya Perairan");
  const [npm, setNpm] = useState("2115061034");
  const [semester, setSemester] = useState("9");
  const [email] = useState("gibranalfarabi2025@gmail.com");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("passwordku123");
  const [judulPenelitian, setJudulPenelitian] = useState(
    "Pengembangan Front-End SIMOPIK (Sistem Monitoring Skripsi Perikanan dan Ilmu Kelautan) (Studi Kasus: Jurusan Perikanan dan Ilmu Kelautan Universitas Lampung)"
  );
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
    const data = {
      namaLengkap,
      prodi,
      npm,
      semester,
      email,
      judulPenelitian,
      avatarUrl,
    };
    console.log("Simpan profil:", data);
    alert("Perubahan disimpan.");
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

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
          <div className="bg-white rounded-lg shadow border p-8 mb-10">
            <div className="grid grid-cols-12 gap-4">
              {/* Avatar */}
              <div className="col-span-12 md:col-span-2 flex justify-center md:justify-start">
                <div className="relative w-28 h-28 rounded-full bg-gray-100 overflow-hidden border">
                  <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={triggerAvatarSelect}
                    className="absolute bottom-1 right-1 bg-white/90 hover:bg-white text-gray-700 border rounded-full p-1 shadow"
                    title="Ubah avatar"
                  >
                    <span className="material-icons text-sm">edit</span>
                  </button>
                </div>
              </div>

              {/* Form */}
              <div className="col-span-12 md:col-span-10 space-y-4">
                {/* Nama Lengkap */}
                <div>
                  <label className="block text-sm mb-1">Nama Lengkap</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={namaLengkap}
                      onChange={(e) => setNamaLengkap(e.target.value)}
                      className="w-full border rounded px-3 py-2 text-sm"
                    />
                    <span className="material-icons absolute right-3 top-2.5 text-gray-400 cursor-pointer">
                      edit
                    </span>
                  </div>
                </div>

                {/* Program Studi */}
                <div>
                  <label className="block text-sm mb-1">Program Studi</label>
                  <select
                    value={prodi}
                    onChange={(e) => setProdi(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-sm bg-white"
                  >
                    <option>Budidaya Perairan</option>
                    <option>Ilmu Kelautan</option>
                    <option>Sumberdaya Akuatik</option>
                  </select>
                </div>

                {/* NPM + Semester */}
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <label className="block text-sm mb-1">NPM</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={npm}
                        onChange={(e) => setNpm(e.target.value)}
                        className="w-full border rounded px-3 py-2 text-sm"
                      />
                      <span className="material-icons absolute right-3 top-2.5 text-gray-400 cursor-pointer">
                        edit
                      </span>
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <label className="block text-sm mb-1">Semester</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        readOnly
                        className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
                      />
                      {/* <span className="material-icons absolute right-3 top-2.5 text-gray-400 cursor-pointer">
                        edit
                      </span> */}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    readOnly
                    className="w-full border rounded px-3 py-2 text-sm bg-gray-50"
                  />
                </div>

                {/* Password section temporarily disabled */}

                {/* Judul Penelitian */}
                <div>
                  <label className="block text-sm mb-1">Judul Penelitian</label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={judulPenelitian}
                      onChange={(e) => setJudulPenelitian(e.target.value)}
                      className="w-full border rounded px-3 py-2 text-sm resize-y"
                    />
                    <span className="material-icons absolute right-3 top-2.5 text-gray-400 cursor-pointer">
                      edit
                    </span>
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-4 py-2 bg-[#0026A0] text-white rounded hover:bg-[#001a73] transition"
                  >
                    Simpan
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
