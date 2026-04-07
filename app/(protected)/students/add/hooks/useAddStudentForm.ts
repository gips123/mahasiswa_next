"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { createStudentAction } from "@/app/(protected)/students/add/core/create.action";
import type { StudentFormValues } from "@/lib/schemas/student";

export function useAddStudentForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(values: StudentFormValues) {
    setIsLoading(true);
    setError(null);

    const result = await createStudentAction(values);
    if (!result.success) {
      setError(result.error ?? "Gagal menambahkan data mahasiswa");
      setIsLoading(false);
      return;
    }

    router.push("/mahasiswa");
    router.refresh();
    setIsLoading(false);
  }

  return {
    isLoading,
    error,
    handleSubmit,
  };
}
