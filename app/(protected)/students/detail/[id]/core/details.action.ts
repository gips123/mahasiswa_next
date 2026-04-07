"use server";

import { serverApi } from "@/lib/server-api";
import type { Student, StudentDetailResponse } from "@/lib/sdk/student/types";

export type StudentDetailActionResult = {
  success: boolean;
  data: Student | null;
  error: string | null;
};

export async function getStudentDetailAction(id: string): Promise<StudentDetailActionResult> {
  try {
    const response = await serverApi<StudentDetailResponse>(`/api/mahasiswa/${id}`);

    return {
      success: true,
      data: response.data ?? null,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: error instanceof Error ? error.message : "Gagal memuat detail mahasiswa",
    };
  }
}
