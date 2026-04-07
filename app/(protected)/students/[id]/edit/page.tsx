"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import StudentForm from "@/app/(protected)/students/core/StudentForm";
import { jurusanOptions, type StudentFormValues } from "@/lib/schemas/student";
import { getStudentById, updateStudent } from "@/lib/sdk/student/methods";
import type { Student } from "@/lib/sdk/student/types";

export default function EditStudentPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getStudentById(params.id);
        setStudent(response.data);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Gagal memuat data mahasiswa";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    if (params.id) {
      loadDetail();
    }
  }, [params.id]);

  async function handleSubmit(values: StudentFormValues) {
    setIsSaving(true);
    setError(null);

    try {
      await updateStudent(params.id, {
        nim: values.nim,
        nama: values.nama,
        email: values.email,
        jurusan: values.jurusan,
        tanggal_lahir: values.tanggal_lahir || null,
      });

      router.push("/mahasiswa");
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal memperbarui data mahasiswa";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Edit Mahasiswa</h1>
          <p className="text-sm text-gray-600">Perbarui data mahasiswa yang dipilih.</p>
        </div>
        <Link href="/mahasiswa" className="text-sm text-gray-700 hover:underline">
          Kembali ke daftar
        </Link>
      </div>

      {isLoading ? (
        <p className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
          Memuat form edit...
        </p>
      ) : null}

      {student ? (
        <StudentForm
          submitText="Simpan Perubahan"
          isLoading={isSaving}
          error={error}
          initialValues={{
            nim: student.nim,
            nama: student.nama,
            email: student.email,
            jurusan: toValidJurusan(student.jurusan),
            tanggal_lahir: student.tanggal_lahir ?? undefined,
          }}
          onSubmit={handleSubmit}
        />
      ) : null}
    </main>
  );
}

function toValidJurusan(value: string): StudentFormValues["jurusan"] {
  return jurusanOptions.includes(value as (typeof jurusanOptions)[number])
    ? (value as StudentFormValues["jurusan"])
    : "Informatika";
}
