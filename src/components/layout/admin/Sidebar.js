export default function Sidebar({ sidebarOpen }) {
  return (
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
              href="/admin"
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
              href="/admin/verifikasi-seminar"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg text-white hover:bg-[#0026A0]`}
            >
              <span className="material-icons mr-3 text-2xl">check_box</span>
              {sidebarOpen && "Verifikasi Seminar dan Ujian Skripsi"}
            </a>
          </li>
          <li>
            <a
              href="/admin/data-dosen"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg text-white hover:bg-[#0026A0]`}
            >
              <span className="material-icons mr-3 text-2xl">groups</span>
              {sidebarOpen && "Data Dosen"}
            </a>
          </li>
          <li>
            <a
              href="/admin/data-mahasiswa"
              className={`flex items-center ${
                sidebarOpen ? "px-4 py-3" : "justify-center py-3"
              } rounded-lg text-white hover:bg-[#0026A0]`}
            >
              <span className="material-icons mr-3 text-2xl">group</span>
              {sidebarOpen && "Data Mahasiswa"}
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
  );
}
