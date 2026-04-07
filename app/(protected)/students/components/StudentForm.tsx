"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { ConfirmationModal } from "@/components/modals/confirmation-modals";
import { toast } from "@/components/toast/toast";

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
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingData, setPendingData] = useState<StudentFormValues | null>(null);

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

    setPendingData(parsed.data);
    setIsConfirmOpen(true);
  }

  async function handleConfirm() {
    if (pendingData) {
      setIsConfirmOpen(false);
      try {
        await onSubmit(pendingData);
        toast.success(
          "Berhasil!", 
          `Data mahasiswa ${pendingData.nama} berhasil ${initialValues ? "disimpan" : "ditambahkan"}`
        );
      } catch (error) {
        toast.error("Terjadi Kesalahan", "Gagal memproses data mahasiswa");
      }
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="nim" className="block text-sm font-medium text-gray-700">
            Nomor Induk Mahasiswa (NIM) <span className="text-red-500">*</span>
          </label>
          <input
            id="nim"
            name="nim"
            defaultValue={initialValues?.nim ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm shadow-sm transition-all focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="Contoh: 20230001"
          />
          {fieldErrors.nim ? <p className="text-xs text-red-600 mt-1">{fieldErrors.nim}</p> : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="nama" className="block text-sm font-medium text-gray-700">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            id="nama"
            name="nama"
            defaultValue={initialValues?.nama ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm shadow-sm transition-all focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="Ketikkan nama mahasiswa"
          />
          {fieldErrors.nama ? <p className="text-xs text-red-600 mt-1">{fieldErrors.nama}</p> : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Alamat Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={initialValues?.email ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm shadow-sm transition-all focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
            placeholder="mahasiswa@kampus.ac.id"
          />
          {fieldErrors.email ? <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p> : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="jurusan" className="block text-sm font-medium text-gray-700">
            Program Studi <span className="text-red-500">*</span>
          </label>
          <select
            id="jurusan"
            name="jurusan"
            defaultValue={initialValues?.jurusan ?? "Informatika"}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm shadow-sm transition-all focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
          >
            {jurusanOptions.map((jurusan) => (
              <option key={jurusan} value={jurusan}>
                {jurusan}
              </option>
            ))}
          </select>
          {fieldErrors.jurusan ? (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.jurusan}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="tanggal_lahir" className="block text-sm font-medium text-gray-700">
            Tanggal Lahir
          </label>
          <input
            id="tanggal_lahir"
            name="tanggal_lahir"
            type="date"
            defaultValue={initialValues?.tanggal_lahir ?? ""}
            disabled={isLoading}
            className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm shadow-sm transition-all focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 hover:border-gray-400 disabled:bg-gray-50 disabled:text-gray-500"
          />
          {fieldErrors.tanggal_lahir ? (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.tanggal_lahir}</p>
          ) : null}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
              Memproses...
            </>
          ) : (
            submitText
          )}
        </button>
      </div>
    </form>

    <ConfirmationModal
      isOpen={isConfirmOpen}
      onClose={() => setIsConfirmOpen(false)}
      onConfirm={handleConfirm}
      title="Konfirmasi Simpan Data"
      description={`Anda yakin ingin ${initialValues ? "menyimpan perubahan" : "menambahkan"} mahasiswa ini?`}
      confirmText="Ya, Simpan"
      cancelText="Batal"
      type="info"
      isLoading={isLoading}
    />
    </>
  );
}