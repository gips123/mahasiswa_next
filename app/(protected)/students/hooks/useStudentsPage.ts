"use client";

import { useEffect, useState } from "react";

import { DEFAULT_PAGINATION, PAGE_SIZE } from "@/app/(protected)/students/core/students-constants";
import { deleteStudentAction } from "@/app/(protected)/students/core/delete.action";
import { getStudentsListAction } from "@/app/(protected)/students/core/students-list-action";
import { getStudentsColumns } from "@/app/(protected)/students/components/table/students-table-columns";
import type { Student } from "@/lib/sdk/student/types";

export function useStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [jurusanFilter, setJurusanFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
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

      const response = await getStudentsListAction({
        page,
        limit: PAGE_SIZE,
        q: query || undefined,
        jurusan: jurusanFilter || undefined,
      });

      if (!response.success) {
        setStudents([]);
        setPagination(DEFAULT_PAGINATION);
        setError(response.error ?? "Gagal memuat data mahasiswa");
        setIsLoading(false);
        return;
      }

      setStudents(response.data);
      setPagination(response.pagination);
      setIsLoading(false);
    }

    loadStudents();
  }, [page, query, jurusanFilter]);

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Hapus data mahasiswa ini?");
    if (!confirmed) return;

    const deleteResult = await deleteStudentAction(String(id));
    if (!deleteResult.success) {
      setError(deleteResult.error ?? "Gagal menghapus data mahasiswa");
      return;
    }

    const nextPage = students.length === 1 && page > 1 ? page - 1 : page;
    setPage(nextPage);

    if (nextPage === page) {
      const response = await getStudentsListAction({
        page,
        limit: PAGE_SIZE,
        q: query || undefined,
        jurusan: jurusanFilter || undefined,
      });

      if (!response.success) {
        setStudents([]);
        setPagination(DEFAULT_PAGINATION);
        setError(response.error ?? "Gagal memuat data mahasiswa");
        return;
      }

      setStudents(response.data);
      setPagination(response.pagination);
    }
  }

  const columns = getStudentsColumns(handleDelete);
  const canPrev = pagination.current_page > 1;
  const canNext = pagination.current_page < pagination.total_page;

  return {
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
    setJurusanFilter,
    resetFilters: () => {
      setPage(1);
      setSearchInput("");
      setQuery("");
      setJurusanFilter("");
    },
  };
}
