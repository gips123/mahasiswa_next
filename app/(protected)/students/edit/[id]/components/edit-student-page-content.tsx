"use client";

import Link from "next/link";

import StudentForm from "@/app/(protected)/students/components/StudentForm";
import { useEditStudentForm } from "@/app/(protected)/students/edit/[id]/hooks/useEditStudentForm";

type EditStudentPageContentProps = {
  id: string;
};

export default function EditStudentPageContent({ id }: EditStudentPageContentProps) {
  const { student, isLoading, isSaving, error, initialValues, handleSubmit } = useEditStudentForm(id);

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
          initialValues={initialValues}
          onSubmit={handleSubmit}
        />
      ) : null}
    </main>
  );
}
