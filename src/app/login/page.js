"use client";
import { useState } from "react";
import Link from "next/link";
 

export default function Login() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      {/* Header */}
      <nav className="w-full bg-[#050C9C] flex justify-between items-center px-6 py-3">
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="Logo" className="h-10" />
          <span className="text-white font-bold text-xl font-poppins">SIMOPIK</span>
        </div>
        <Link
          href="/register"
          className="bg-white text-black px-4 py-1 rounded font-semibold text-sm hover:bg-gray-200"
        >
          Register
        </Link>
      </nav>

      {/* Konten Tengah */}
      <div className="flex flex-1 items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 w-auto max-w-full">
          <div className="flex flex-row mb-4">
            <img src="/logo.png" alt="Logo" className="h-14 mb-2" />
            <h1 className="text-left text-[#3F87F5] text-lg font-poppins font-bold leading-tight ml-4">
              Sistem Monitoring Skripsi <br />
              Jurusan Perikanan dan Kelautan
            </h1>
          </div>

          <p className="text-gray-700 text-sm mb-4">
            Gunakan email untuk masuk
          </p>

          <form className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-black text-sm mb-1">Email</label>
              <div className="flex items-center border rounded px-3">
                <span className="material-icons text-gray-400 mr-2">email</span>
                <input
                  type="email"
                  placeholder="Masukkan email"
                  className="w-full py-2 outline-none text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-1">Password</label>
              <div className="flex items-center border rounded px-3">
                <span className="material-icons text-gray-400 mr-2">lock</span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full py-2 outline-none text-sm"
                />
                <span
                  className="material-icons text-gray-400 ml-2 cursor-pointer select-none"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "visibility" : "visibility_off"}
                </span>
              </div>
            </div>

            {/* Lupa Password */}
            <div className="text-right -mt-3">
              <a href="/" className="text-sm text-[#3F87F5] hover:underline">
                Lupa password?
              </a>
            </div>

            {/* Tombol Masuk */}
            <button
              type="submit"
              className="w-full bg-[#3F87F5] text-white py-2 rounded font-semibold mt-2 hover:bg-blue-400 cursor-pointer"
            >
              Masuk
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <p className="absolute bottom-3 right-3 text-xs text-white opacity-80">
        © Universitas Lampung
      </p>
    </div>
  );
}