"use client";

import { useEffect, useState } from "react";

import { getStudentDetailAction } from "@/app/(protected)/students/detail/[id]/core/details.action";
import type { Student } from "@/lib/sdk/student/types";

export function useStudentDetail(id: string) {
  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDetail() {
      setIsLoading(true);
      setError(null);

      const result = await getStudentDetailAction(id);
      if (!result.success) {
        setStudent(null);
        setError(result.error ?? "Gagal memuat detail mahasiswa");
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

  return {
    student,
    isLoading,
    error,
  };
}
