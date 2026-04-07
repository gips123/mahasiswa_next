"use client";

import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

import { useAddStudentForm } from "@/app/(protected)/students/add/hooks/useAddStudentForm";
import StudentForm from "@/app/(protected)/students/components/StudentForm";

export default function AddStudentPageContent() {
  const { isLoading, error, handleSubmit } = useAddStudentForm();

  return (
    <main className="space-y-6 max-w-4xl mx-auto p-4 md:p-6 lg:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Tambah Mahasiswa</h1>
            <p className="text-sm text-gray-500 mt-1">Registrasi identitas dan pembuatan data mahasiswa baru.</p>
          </div>
        </div>
        <Link 
          href="/mahasiswa" 
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900">Formulir Pendaftaran Data</h3>
        </div>
        <div className="px-6 py-6 border-b-0">
          <StudentForm
            submitText="Simpan"
            isLoading={isLoading}
            error={error}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </main>
  );
}
