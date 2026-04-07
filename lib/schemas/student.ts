import { z } from "zod";

export const jurusanOptions = [
  "Informatika",
  "Sistem Informasi",
  "Teknik Elektro",
  "Manajemen",
] as const;

export const studentSchema = z.object({
  nim: z.string().trim().min(1, "NIM wajib diisi"),
  nama: z.string().trim().min(1, "Nama wajib diisi"),
  email: z.string().trim().min(1, "Email wajib diisi").email("Format email tidak valid"),
  jurusan: z.enum(jurusanOptions, { message: "Jurusan tidak valid" }),
  tanggal_lahir: z.string().optional(),
});

export type StudentFormValues = z.infer<typeof studentSchema>;