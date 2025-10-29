"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.simopik.biz.id";
  
  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/background.png')" }}
    >

      {/* Header Bar */}
      <nav className="w-full bg-[#050C9C] flex justify-between items-center px-6 py-3">
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Logo" className="h-10" />
          <span
            className="text-white font-bold text-xl"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            SIMOPIK
          </span>
        </div>

        <Link
          href="/login"
          className="bg-white text-black px-4 py-1 rounded font-semibold text-sm hover:bg-gray-200"
        >
          Log in
        </Link>
      </nav>

      {/* Konten utama */}
      <div className="flex-1 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-6xl grid grid-cols-12 gap-8 items-center">
          {/* Left illustration */}
          <div className="col-span-1"></div>
          <div className="col-span-5">
            <img
              src="/register-illustration.png"
              alt="Ilustrasi"
              className="w-full rounded-lg shadow-lg object-cover h-[550px]"
            />
          </div>

          {/* Right form card */}
          <div className="col-span-5">
            <div className="bg-white rounded-2xl shadow-xl p-10">
              <h2
                className="text-2xl font-bold mb-1 text-center"
                style={{ fontFamily: "Poppins, sans-serif", color: "#000" }}
              >
                Daftar Akun
              </h2>
              <p className="text-center text-gray-600 mb-6">Buat akun baru untuk mengakses sistem</p>

              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!name || !email || !password || !confirmPassword) {
                    throw new Error("Semua field wajib diisi");
                  }
                  if (password !== confirmPassword) {
                    throw new Error("Konfirmasi password tidak cocok");
                  }
                  setLoading(true);
                  const res = await fetch(`${API_BASE}/api/auth/register`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ name, email, password, confirmPassword }),
                  });
                  const data = await res.json();
                  if (!res.ok) {
                    throw new Error(data?.message || "Registrasi gagal");
                  }
                  setLoading(false);
                }}
              >
                {/* Nama Lengkap */}
                <div>
                  <label className="block text-black text-sm mb-1">Nama Lengkap</label>
                  <div className="flex items-center border rounded px-3">
                    <span className="material-icons text-gray-400 mr-2">person</span>
                    <input
                      type="text"
                      placeholder="Masukkan nama lengkap"
                      className="w-full py-2 outline-none text-sm"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                <label className="block text-black text-sm mb-1">Email</label>
                <div className="flex items-center border rounded px-3">
                    <span className="material-icons text-gray-400 mr-2">email</span>
                    <input
                      type="email"
                      placeholder="Masukkan email"
                      className="w-full py-2 outline-none text-sm"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                </div>

                {/* Password */}
                <div>
                <label className="block text-black text-sm mb-1">Password</label>
                <div className="flex items-center border rounded px-3">
                    <span className="material-icons text-gray-400 mr-2">lock</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukkan password"
                      className="w-full py-2 outline-none text-sm"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <span
                    className="material-icons text-gray-400 ml-2 cursor-pointer select-none"
                    onClick={() => setShowPassword((prev) => !prev)}
                    >
                    {showPassword ? "visibility" : "visibility_off"}
                    </span>
                </div>
                </div>

                {/* Konfirmasi Password */}
                <div>
                    <label className="block text-black text-sm mb-1">Konfirmasi Password</label>
                    <div className="flex items-center border rounded px-3">
                        <span className="material-icons text-gray-400 mr-2">lock</span>
                        <input
                          type={showConfirm ? "text" : "password"}
                          placeholder="Konfirmasi password"
                          className="w-full py-2 outline-none text-sm"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <span
                        className="material-icons text-gray-400 ml-2 cursor-pointer select-none"
                        onClick={() => setShowConfirm((prev) => !prev)}
                        >
                        {showConfirm ? "visibility" : "visibility_off"}
                        </span>
                    </div>
                </div>

                {/* Link sudah punya akun */}
                <div className="text-right -mt-3">
                  <Link href="/login" className="text-sm text-[#3F87F5] hover:underline">
                    Sudah memiliki akun?
                  </Link>
                </div>

                {/* Button Daftar */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#3F87F5] text-white py-3 rounded-lg font-semibold mt-2 hover:bg-blue-400 cursor-pointer disabled:opacity-60"
                >
                  {loading ? "Memproses..." : "Daftar"}
                </button>
              </form>
            </div>
          </div>
          <div className="col-span-1"></div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#050C9C]">
        <div className="max-w-6xl mx-auto text-center text-white text-xs py-6">
          © 2025 - Jurusan Perikanan dan Ilmu Kelautan
          <br />
          Universitas Lampung
        </div>
      </footer>
    </div>
  );
}