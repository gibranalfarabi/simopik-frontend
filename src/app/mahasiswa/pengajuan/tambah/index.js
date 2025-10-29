"use client";
import { FormUsulJudul } from "./usul-judul";
import { FormSeminarProposal } from "./seminar-proposal";
import { FormSeminarHasil } from "./seminar-hasil";
import { FormUjianSkripsi } from "./ujian-skripsi";
import { FormLayakCetak } from "./layak-cetak";

function Placeholder({ title, onClose }) {
  return (
    <div className="space-y-4">
      <div className="bg-[#F8FAFC] border rounded-lg p-4">
        <div className="font-semibold mb-2 text-sm">{title}</div>
        <p className="text-sm text-gray-600">Form sedang disiapkan.</p>
      </div>
      <div className="flex justify-end gap-3">
        <button 
          type="button" 
          onClick={onClose}
          className="border px-4 py-2 rounded text-sm hover:bg-gray-100"
        >
          Batal
        </button>
        <button 
          type="submit" 
          className="bg-[#3F87F5] text-white px-4 py-2 rounded text-sm hover:bg-blue-500"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default function FormPengajuan({ jenis, onClose }) {
  if (!jenis) return null;
  if (jenis === "Usul Judul Penelitian") return <FormUsulJudul onClose={onClose} />;
  if (jenis === "Seminar Proposal Penelitian (Kolokium)") return <FormSeminarProposal onClose={onClose} />;
  if (jenis === "Seminar Hasil Penelitian") return <FormSeminarHasil onClose={onClose} />;
  if (jenis === "Ujian Skripsi") return <FormUjianSkripsi onClose={onClose} />;
  if (jenis === "Layak Cetak Skripsi") return <FormLayakCetak onClose={onClose} />;
  return null;
}
