"use client";

import Link from "next/link";

import StudentsFilterToolbar from "@/app/(protected)/students/components/table/students-filter-toolbar";
import StudentsTableFooter from "@/app/(protected)/students/components/table/students-table-footer";
import { useStudentsPage } from "@/app/(protected)/students/hooks/useStudentsPage";
import DataTable from "@/components/table/DataTable";
import type { Student } from "@/lib/sdk/student/types";
import { ConfirmationModal } from "@/components/modals/confirmation-modals";

export default function StudentsPageContent() {
  const {
    students,
    searchInput,
    jurusanFilter,
    pagination,
    isLoading,
    error,
    columns,
    canPrev,
    canNext,
    setPage,
    setSearchInput,
    searchBy,
    setSearchBy,
    executeSearch,
    setJurusanFilter,
    resetFilters,
    studentToDelete,
    setStudentToDelete,
    executeDelete,
  } = useStudentsPage();

  return (
    <main className="space-y-4 p-4 md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Daftar Mahasiswa</h1>
          <p className="text-sm text-gray-600">Kelola data mahasiswa.</p>
        </div>

        <Link
          href="/mahasiswa/tambah"
          className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Tambah Mahasiswa
        </Link>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      ) : null}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <StudentsFilterToolbar
          searchInput={searchInput}
          searchBy={searchBy}
          onSearchByChange={setSearchBy}
          jurusanFilter={jurusanFilter}
          onSearchChange={(value) => {
            setSearchInput(value);
          }}
          onSearchSubmit={executeSearch}
          onJurusanChange={(value) => {
            setPage(1);
            setJurusanFilter(value);
          }}
          onReset={() => {
            resetFilters();
          }}
        />

        <DataTable<Student>
          embedded
          columns={columns}
          data={students}
          getRowKey={(row) => String(row.id)}
          emptyVariant={isLoading ? "loading" : "no-data"}
          emptyText={isLoading ? "Memuat data..." : "Data mahasiswa tidak ditemukan."}
        />

        <StudentsTableFooter
          pagination={pagination}
          canPrev={canPrev}
          canNext={canNext}
          isLoading={isLoading}
          onPrev={() => setPage((prev) => Math.max(1, prev - 1))}
          onNext={() => setPage((prev) => prev + 1)}
        />
      </section>

      <ConfirmationModal
        isOpen={studentToDelete !== null}
        onClose={() => setStudentToDelete(null)}
        onConfirm={executeDelete}
        title="Konfirmasi Hapus Data"
        description="Apakah Anda yakin ingin menghapus data mahasiswa ini? Data yang sudah dihapus tidak dapat dikembalikan."
        confirmText="Hapus"
        cancelText="Batal"
        type="danger"
        isLoading={isLoading}
      />
    </main>
  );
}
