"use server";

import { serverApi } from "@/lib/server-api";

type DeleteStudentActionResult = {
  success: boolean;
  error: string | null;
};

export async function deleteStudentAction(id: string): Promise<DeleteStudentActionResult> {
  try {
    await serverApi<{ message: string }>(`/api/mahasiswa/${id}`, {
      method: "DELETE",
    });

    return { success: true, error: null };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Gagal menghapus data mahasiswa",
    };
  }
}
