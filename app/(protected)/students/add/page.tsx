"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import StudentForm from "@/app/(protected)/students/core/StudentForm";
import type { StudentFormValues } from "@/lib/schemas/student";
import { createStudent } from "@/lib/sdk/student/methods";

export default function AddStudentPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(values: StudentFormValues) {
    setIsLoading(true);
    setError(null);

    try {
      await createStudent({
        nim: values.nim,
        nama: values.nama,
        email: values.email,
        jurusan: values.jurusan,
        tanggal_lahir: values.tanggal_lahir || null,
      });

      router.push("/mahasiswa");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal menambahkan data mahasiswa";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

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
