"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getStudentDetailAction } from "@/app/(protected)/students/detail/[id]/core/details.action";
import { updateStudentAction } from "@/app/(protected)/students/edit/[id]/core/update.action";
import { jurusanOptions, type StudentFormValues } from "@/lib/schemas/student";
import type { Student } from "@/lib/sdk/student/types";

function toValidJurusan(value: string): StudentFormValues["jurusan"] {
  return jurusanOptions.includes(value as (typeof jurusanOptions)[number])
    ? (value as StudentFormValues["jurusan"])
    : "Informatika";
}

export function useEditStudentForm(id: string) {
  const router = useRouter();
  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      const result = await getStudentDetailAction(id);
      if (!result.success) {
        setStudent(null);
        setError(result.error ?? "Gagal memuat data mahasiswa");
        setIsLoading(false);
        return;
      }

      setStudent(result.data);
      setIsLoading(false);
    }

    if (id) {
      loadDetail();
    }
  }, [id]);

  async function handleSubmit(values: StudentFormValues) {
    setIsSaving(true);
    setError(null);

    const result = await updateStudentAction(id, values);
    if (!result.success) {
      setError(result.error ?? "Gagal memperbarui data mahasiswa");
      setIsSaving(false);
      return;
    }

    router.push("/mahasiswa");
    router.refresh();
    setIsSaving(false);
  }

  const initialValues = student
    ? {
        nim: student.nim,
        nama: student.nama,
        email: student.email,
        jurusan: toValidJurusan(student.jurusan),
        tanggal_lahir: student.tanggal_lahir ?? undefined,
      }
    : undefined;

  return {
    student,
    isLoading,
    isSaving,
    error,
    initialValues,
    handleSubmit,
  };
}
