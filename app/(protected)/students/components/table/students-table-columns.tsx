import Link from "next/link";

import type { DataTableColumn } from "@/components/table/DataTable";
import type { Student } from "@/lib/sdk/student/types";

export function getStudentsColumns(onDelete: (id: number) => void): DataTableColumn<Student>[] {
  return [
    { key: "nim", label: "NIM" },
    { key: "nama", label: "Nama" },
    { key: "email", label: "Email" },
    { key: "jurusan", label: "Jurusan" },
    {
      key: "id",
      label: "Aksi",
      render: (_value, row: Student) => (
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/mahasiswa/${row.id}`}
            className="rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 hover:bg-gray-100"
          >
            Detail
          </Link>
          <Link
            href={`/mahasiswa/${row.id}/edit`}
            className="rounded-md border border-amber-300 px-2 py-1 text-xs text-amber-700 hover:bg-amber-50"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(row.id)}
            className="rounded-md border border-red-300 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
          >
            Hapus
          </button>
        </div>
      ),
    },
  ];
}
