"use client";

import { useState } from "react";

import {
  jurusanOptions,
  studentSchema,
  type StudentFormValues,
} from "@/lib/schemas/student";

type FieldErrors = Partial<
  Record<"nim" | "nama" | "email" | "jurusan" | "tanggal_lahir", string>
>;

type StudentFormProps = {
  initialValues?: Partial<StudentFormValues>;
  submitText: string;
  isLoading?: boolean;
  error?: string | null;
  onSubmit: (values: StudentFormValues) => Promise<void>;
};

export default function StudentForm({
  initialValues,
  submitText,
  isLoading = false,
  error,
  onSubmit,
}: StudentFormProps) {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);
    const payload: StudentFormValues = {
      nim: String(formData.get("nim") ?? "").trim(),
      nama: String(formData.get("nama") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      jurusan: String(formData.get("jurusan") ?? "") as StudentFormValues["jurusan"],
      tanggal_lahir: String(formData.get("tanggal_lahir") ?? "").trim() || undefined,
    };

    const parsed = studentSchema.safeParse(payload);
    if (!parsed.success) {
      const issues = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        nim: issues.nim?.[0],
        nama: issues.nama?.[0],
        email: issues.email?.[0],
        jurusan: issues.jurusan?.[0],
        tanggal_lahir: issues.tanggal_lahir?.[0],
      });
      return;
    }

    await onSubmit(parsed.data);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-gray-200 bg-white p-5">
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="nim" className="mb-1 block text-sm font-medium text-gray-700">
            NIM
          </label>
          <input
            id="nim"
            name="nim"
            defaultValue={initialValues?.nim ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 outline-none"
            placeholder="Contoh: 20230001"
          />
          {fieldErrors.nim ? <p className="mt-1 text-xs text-red-600">{fieldErrors.nim}</p> : null}
        </div>

        <div>
          <label htmlFor="nama" className="mb-1 block text-sm font-medium text-gray-700">
            Nama
          </label>
          <input
            id="nama"
            name="nama"
            defaultValue={initialValues?.nama ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 outline-none"
            placeholder="Nama mahasiswa"
          />
          {fieldErrors.nama ? <p className="mt-1 text-xs text-red-600">{fieldErrors.nama}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={initialValues?.email ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 outline-none"
            placeholder="mahasiswa@example.com"
          />
          {fieldErrors.email ? <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="jurusan" className="mb-1 block text-sm font-medium text-gray-700">
            Jurusan
          </label>
          <select
            id="jurusan"
            name="jurusan"
            defaultValue={initialValues?.jurusan ?? "Informatika"}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 outline-none"
          >
            {jurusanOptions.map((jurusan) => (
              <option key={jurusan} value={jurusan}>
                {jurusan}
              </option>
            ))}
          </select>
          {fieldErrors.jurusan ? (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.jurusan}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="tanggal_lahir"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Tanggal Lahir
          </label>
          <input
            id="tanggal_lahir"
            name="tanggal_lahir"
            type="date"
            defaultValue={initialValues?.tanggal_lahir ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 outline-none"
          />
          {fieldErrors.tanggal_lahir ? (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.tanggal_lahir}</p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {isLoading ? "Menyimpan..." : submitText}
      </button>
    </form>
  );
}