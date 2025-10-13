"use client";
import { useEffect, useRef, useState } from "react";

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

  return (
    <div className="min-h-screen flex bg-[#FAFAFA]">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#050C9C] flex flex-col justify-between py-4 px-4 fixed top-0 left-0 bottom-0 z-20`}
      >
        <div>
          <div
            className={`flex items-center cursor-pointer ${
              sidebarOpen ? "mb-3" : "mb-6 justify-center"
            }`}
          >
            <img src="/logo.png" alt="Logo" className="h-10 mr-3" />
            {sidebarOpen && (
              <div>
                <span
                  className="block text-white font-bold leading-tight font-poppins"
                  style={{ fontSize: "12px", lineHeight: "1.3" }}
                >
                  Sistem Monitoring Skripsi Jurusan Perikanan dan Kelautan
                </span>
              </div>
            )}
          </div>
          <hr className="w-full border-t-2 border-white mb-6" />
          <ul className={`space-y-2 ${sidebarOpen ? "" : "flex flex-col items-center"}`}>
            <li>
              <a
                href="/mahasiswa"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg bg-[#0026A0] text-white font-semibold`}
              >
                <span className="material-icons mr-3 text-2xl">dashboard</span>
                {sidebarOpen && "Dashboard"}
              </a>
            </li>
            <li>
              <a
                href="/mahasiswa/pengajuan"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">assignment</span>
                {sidebarOpen && "Pengajuan"}
              </a>
            </li>
            <li>
              <a
                href="/mahasiswa/bimbingan"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">groups</span>
                {sidebarOpen && "Bimbingan"}
              </a>
            </li>
            <li>
              <a
                href="/mahasiswa/riwayat-bimbingan"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">menu_book</span>
                {sidebarOpen && "Riwayat Bimbingan"}
              </a>
            </li>
            <li>
              <a
                href="/mahasiswa/jadwal-seminar"
                className={`flex items-center ${
                  sidebarOpen ? "px-4 py-3" : "justify-center py-3"
                } rounded-lg text-white hover:bg-[#0026A0]`}
              >
                <span className="material-icons mr-3 text-2xl">event_note</span>
                {sidebarOpen && "Jadwal Seminar"}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <a
            href="/login"
            className={`flex items-center ${
              sidebarOpen ? "px-4 py-3" : "justify-center py-3"
            } rounded-lg text-white hover:bg-[#0026A0]`}
          >
            <span className="material-icons mr-3 text-2xl">logout</span>
            {sidebarOpen && "Keluar"}
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}
      >
        {/* Header */}
        <header className="w-full bg-[#EEEEEE] flex items-center justify-between px-6 py-4 shadow">
          <button
            className="material-icons text-gray-700 cursor-pointer"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            menu
          </button>
          <div className="flex items-center space-x-3 relative min-w-[130px]" ref={profileRef}>
            <span className="font-medium">Mahasiswa</span>
            <span
              className="material-icons cursor-pointer select-none"
              onClick={() => setOpenProfile(!openProfile)}
            >
              account_circle
            </span>
            {openProfile && (
              <div className="absolute right-0 top-10 w-46 bg-white border-gray-200 rounded-xl shadow-lg z-30 py-2">
                <a
                  href="/mahasiswa/profil"
                  className="flex items-center gap-3 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                >
                  <span className="material-icons text-lg text-gray-400 mr-1">person</span>
                  Profil
                </a>
                <hr className="my-2 border-gray-200" />
                <a
                  href="/login"
                  className="flex items-center gap-3 w-full text-left px-5 py-2 text-gray-700 hover:bg-gray-100 transition"
                >
                  <span className="material-icons text-lg text-gray-400">logout</span>
                  Keluar
                </a>
              </div>
            )}
          </div>
        </header>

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
