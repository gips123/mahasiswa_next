"use client";

import Link from "next/link";
import { ArrowLeft, User, Mail, Code, Calendar, Edit2, IdCard } from "lucide-react";

import { useStudentDetail } from "@/app/(protected)/students/detail/[id]/hooks/useStudentDetail";

type StudentDetailPageContentProps = {
  id: string;
};

export default function StudentDetailPageContent({ id }: StudentDetailPageContentProps) {
  const { student, isLoading, error } = useStudentDetail(id);

  return (
    <main className="space-y-6 max-w-4xl mx-auto p-4 md:p-6 lg:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Profil Mahasiswa</h1>
          <p className="text-sm text-gray-500 mt-1">Informasi lengkap dan detail data mahasiswa.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link 
            href="/mahasiswa" 
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>
          <Link
            href={`/mahasiswa/${id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg border border-transparent bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profil
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center p-12 bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900"></div>
            <p className="text-sm font-medium text-gray-500 animate-pulse">Memuat detail mahasiswa...</p>
          </div>
        </div>
      ) : null}

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <h3 className="text-sm font-medium text-red-800">Gagal memuat profil</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      ) : null}

      {student ? (
        <div className="overflow-hidden rounded-xl border border-gray-200 pb-6 shadow-sm transition-all hover:shadow-md">
          <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-8 border-b border-gray-200 sm:px-10">
            <div className="flex items-center gap-6">
              <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 text-3xl font-bold text-white shadow-inner">
                {student.nama.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{student.nama}</h2>
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <IdCard className="h-5 w-5 text-gray-400" />
                  <span>{student.nim}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="px-6 py-6 sm:px-10">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-gray-500">Informasi Mahasiswa</h3>
            <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
              <DetailItem 
                icon={<Mail className="h-5 w-5 text-gray-400" />} 
                label="Alamat Email" 
                value={student.email} 
              />
              <DetailItem 
                icon={<Code className="h-5 w-5 text-gray-400" />} 
                label="Program Studi" 
                value={student.jurusan} 
              />
              <DetailItem 
                icon={<Calendar className="h-5 w-5 text-gray-400" />} 
                label="Tanggal Lahir" 
                value={student.tanggal_lahir ? new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(student.tanggal_lahir)) : "Belum diatur"} 
              />
            </dl>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function DetailItem({ icon, label, value }: { icon?: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      {icon && <div className="mt-0.5 rounded-lg bg-gray-50 p-2 border border-gray-100">{icon}</div>}
      <div>
        <dt className="text-sm font-medium text-gray-500">{label}</dt>
        <dd className="mt-1 text-sm font-semibold text-gray-900">{value}</dd>
      </div>
    </div>
  );
}
