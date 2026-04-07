"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { getStudentById } from "@/lib/sdk/student/methods";
import type { Student } from "@/lib/sdk/student/types";

export default function StudentDetailPage() {
  const params = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getStudentById(params.id);
        setStudent(response.data);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Gagal memuat detail mahasiswa";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    if (params.id) {
      loadDetail();
    }
  }, [params.id]);

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Detail Mahasiswa</h1>
        <div className="flex items-center gap-2">
          <Link href="/mahasiswa" className="text-sm text-gray-700 hover:underline">
            Kembali
          </Link>
          <Link
            href={`/mahasiswa/${params.id}/edit`}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white hover:bg-gray-800"
          >
            Edit
          </Link>
        </div>
      </div>

      {isLoading ? (
        <p className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
          Memuat detail mahasiswa...
        </p>
      ) : null}

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {student ? (
        <section className="grid gap-3 rounded-xl border border-gray-200 bg-white p-5 md:grid-cols-2">
          <DetailItem label="NIM" value={student.nim} />
          <DetailItem label="Nama" value={student.nama} />
          <DetailItem label="Email" value={student.email} />
          <DetailItem label="Jurusan" value={student.jurusan} />
          <DetailItem label="Tanggal Lahir" value={student.tanggal_lahir || "-"} />
        </section>
      ) : null}
    </main>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-gray-900">{value}</p>
    </div>
  );
}
