"use client";

import Link from "next/link";
import { ArrowLeft, UserPen } from "lucide-react";

import StudentForm from "@/app/(protected)/students/components/StudentForm";
import { useEditStudentForm } from "@/app/(protected)/students/edit/[id]/hooks/useEditStudentForm";

type EditStudentPageContentProps = {
  id: string;
};

export default function EditStudentPageContent({ id }: EditStudentPageContentProps) {
  const { student, isLoading, isSaving, error, initialValues, handleSubmit } = useEditStudentForm(id);

  return (
    <main className="space-y-6 max-w-4xl mx-auto p-4 md:p-6 lg:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Edit Mahasiswa</h1>
            <p className="text-sm text-gray-500 mt-1">Perbarui informasi dan data akademik mahasiswa.</p>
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

      {isLoading ? (
        <div className="flex items-center justify-center p-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900"></div>
            <p className="text-sm font-medium text-gray-500 animate-pulse">Memuat form edit data...</p>
          </div>
        </div>
      ) : null}

      {!isLoading && student ? (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4">
            <h3 className="text-sm font-medium text-gray-900">Formulir Pembaruan Data</h3>
          </div>
          <div className="px-6 py-6 border-b-0">
            <StudentForm
              submitText="Simpan Perubahan"
              isLoading={isSaving}
              error={error}
              initialValues={initialValues}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      ) : null}
    </main>
  );
}
