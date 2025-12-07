"use client";

import { useState } from 'react';
import Sidebar from '@/components/layout/admin/Sidebar';
import Header from '@/components/layout/admin/Header';
import ProgresMahasiswaContent from '@/components/shared/ProgresMahasiswaContent';

export default function ProgresMahasiswa() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
//   const profileRef = useRef(null);
  
  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header 
          onToggle={() => setSidebarOpen((prev) => !prev)}
          openProfile={openProfile}
          setOpenProfile={setOpenProfile}
        //   profileRef={profileRef}
        />
        
        <ProgresMahasiswaContent />

        {/* Footer */}
        <footer className="bg-[#EEEEEE] py-5 mt-auto shadow text-center text-xs text-gray-800">
          Copyright 2025 - Jurusan Perikanan dan Ilmu Kelautan <br /> Universitas Lampung
        </footer>
      </div>
    </div>
  );
}
