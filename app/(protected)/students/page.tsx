"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import DataTable, { type DataTableColumn } from "@/components/table/DataTable";
import { jurusanOptions } from "@/lib/schemas/student";
import { deleteStudent, getStudents } from "@/lib/sdk/student/methods";
import type { PaginationMeta, Student } from "@/lib/sdk/student/types";

const PAGE_SIZE = 10;

const defaultPagination: PaginationMeta = {
  total_data: 0,
  total_page: 1,
  current_page: 1,
  per_page: PAGE_SIZE,
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [jurusanFilter, setJurusanFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationMeta>(defaultPagination);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setQuery(searchInput.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    async function loadStudents() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await getStudents({
          page,
          limit: PAGE_SIZE,
          q: query || undefined,
          jurusan: jurusanFilter || undefined,
        });
        setStudents(response.data);
        setPagination(response.pagination);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Gagal memuat data mahasiswa";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    }

    loadStudents();
  }, [page, query, jurusanFilter]);

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Hapus data mahasiswa ini?");
    if (!confirmed) return;

    try {
      await deleteStudent(String(id));

      const nextPage = students.length === 1 && page > 1 ? page - 1 : page;
      setPage(nextPage);
      if (nextPage === page) {
        const response = await getStudents({
          page,
          limit: PAGE_SIZE,
          q: query || undefined,
          jurusan: jurusanFilter || undefined,
        });
        setStudents(response.data);
        setPagination(response.pagination);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal menghapus data";
      setError(message);
    }
  }

  const columns: DataTableColumn<Student>[] = [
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
            onClick={() => handleDelete(row.id)}
            className="rounded-md border border-red-300 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
          >
            Hapus
          </button>
        </div>
      ),
    },
  ];

  const canPrev = pagination.current_page > 1;
  const canNext = pagination.current_page < pagination.total_page;

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Daftar Mahasiswa</h1>
          <p className="text-sm text-gray-600">Kelola data mahasiswa secara cepat dan rapi.</p>
        </div>

        <Link
          href="/mahasiswa/tambah"
          className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Tambah Mahasiswa
        </Link>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="grid gap-3 border-b border-gray-200 p-4 md:grid-cols-[1fr_240px_auto] md:items-end">
          <div>
            <label htmlFor="search" className="mb-1 block text-sm font-medium text-gray-700">
              Cari berdasarkan NIM / Nama / Email
            </label>
            <input
              id="search"
              value={searchInput}
              onChange={(event) => {
                setPage(1);
                setSearchInput(event.target.value);
              }}
              placeholder="Ketik kata kunci..."
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-900"
            />
          </div>

          <div>
            <label htmlFor="jurusan" className="mb-1 block text-sm font-medium text-gray-700">
              Filter Jurusan
            </label>
            <select
              id="jurusan"
              value={jurusanFilter}
              onChange={(event) => {
                setPage(1);
                setJurusanFilter(event.target.value);
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-900"
            >
              <option value="">Semua Jurusan</option>
              {jurusanOptions.map((jurusan) => (
                <option key={jurusan} value={jurusan}>
                  {jurusan}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setPage(1);
              setSearchInput("");
              setQuery("");
              setJurusanFilter("");
            }}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Reset
          </button>
        </div>

        <DataTable<Student>
          embedded
          columns={columns}
          data={students}
          getRowKey={(row) => String(row.id)}
          emptyText={isLoading ? "Memuat data..." : "Data mahasiswa tidak ditemukan."}
        />

        <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-gray-600">
            Total: <span className="font-medium">{pagination.total_data}</span> data
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={!canPrev || isLoading}
              className="rounded-md border border-gray-300 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Sebelumnya
            </button>
            <span className="text-gray-700">
              Halaman {pagination.current_page} / {Math.max(1, pagination.total_page)}
            </span>
            <button
              type="button"
              onClick={() => setPage((prev) => prev + 1)}
              disabled={!canNext || isLoading}
              className="rounded-md border border-gray-300 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Berikutnya
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
