"use client";

import { useState } from 'react';
import Sidebar from '@/components/layout/dosen-pembimbing/SidebarDosenPembimbing';
import Header from '@/components/layout/dosen-pembimbing/HeaderDosenPembimbing';
import ProgresMahasiswaContent from '@/components/shared/ProgresMahasiswaContent';

export default function ProgresMahasiswa() {
  const [openProfile, setOpenProfile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#FAFAFA]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} flex flex-col transition-all duration-300`}>
        <Header 
          onToggleSidebar={() => setSidebarOpen(prev => !prev)}
          profileMenuOpen={openProfile}
          setProfileMenuOpen={setOpenProfile}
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
