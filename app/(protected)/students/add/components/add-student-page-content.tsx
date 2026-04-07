"use client";

import Link from "next/link";

import { useAddStudentForm } from "@/app/(protected)/students/add/hooks/useAddStudentForm";
import StudentForm from "@/app/(protected)/students/components/StudentForm";

export default function AddStudentPageContent() {
  const { isLoading, error, handleSubmit } = useAddStudentForm();

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Tambah Mahasiswa</h1>
          <p className="text-sm text-gray-600">Isi form berikut untuk menambah data mahasiswa.</p>
        </div>
        <Link href="/mahasiswa" className="text-sm text-gray-700 hover:underline">
          Kembali ke daftar
        </Link>
      </div>

      <StudentForm
        submitText="Simpan"
        isLoading={isLoading}
        error={error}
        onSubmit={handleSubmit}
      />
    </main>
  );
}
