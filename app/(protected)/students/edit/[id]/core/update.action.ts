"use server";

import { revalidatePath } from "next/cache";
import { serverApi } from "@/lib/server-api";
import type { StudentFormValues } from "@/lib/schemas/student";
import type { StudentMutationResponse } from "@/lib/sdk/student/types";

type UpdateStudentActionResult = {
  success: boolean;
  error: string | null;
};

export async function updateStudentAction(
  id: string,
  values: StudentFormValues,
): Promise<UpdateStudentActionResult> {
  try {
    await serverApi<StudentMutationResponse>(`/api/mahasiswa/${id}`, {
      method: "PUT",
      body: {
        nim: values.nim,
        nama: values.nama,
        email: values.email,
        jurusan: values.jurusan,
        tanggal_lahir: values.tanggal_lahir || null,
      },
    });

    revalidatePath("/mahasiswa");
    revalidatePath("/students");
    return { success: true, error: null };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Gagal memperbarui data mahasiswa",
    };
  }
}
