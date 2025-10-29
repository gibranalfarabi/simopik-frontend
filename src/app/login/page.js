"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.simopik.biz.id";  
  const router = useRouter();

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

          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setMessage("");
              if (!email || !password) {
                throw new Error("Email dan password wajib diisi");
              }
              setLoading(true);
              const res = await fetch(`${API_BASE}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
              });
              const data = await res.json();
              if (!res.ok) {
                throw new Error(data?.message || "Login gagal");
              }
              setMessage(data?.message || "Login berhasil");
              if (data?.token) {
                try { localStorage.setItem("token", data.token); } catch {}
              }
              if (data?.user) {
                try { 
                  localStorage.setItem("user", JSON.stringify(data.user)); 
                } catch (error) {
                  console.error("Gagal menyimpan data user:", error);
                }
              }
              const role = data?.user?.role;
              if (role === "mahasiswa") {
                router.push("/mahasiswa");
              } else if (role === "admin") {
                router.push("/admin");
              } else if (role && role.toLowerCase().includes("dosen")) {
                router.push("/dosen-pembimbing");
              } else {
                router.push("/");
              }
              setLoading(false);
            }}
          >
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
            {message && <p className="text-green-600 text-sm">{message}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3F87F5] text-white py-2 rounded font-semibold mt-2 hover:bg-blue-400 cursor-pointer disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk"}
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