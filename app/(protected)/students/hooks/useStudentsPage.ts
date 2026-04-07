"use client";

import { useEffect, useState } from "react";

import { DEFAULT_PAGINATION, PAGE_SIZE } from "@/app/(protected)/students/core/students-constants";
import { deleteStudentAction } from "@/app/(protected)/students/core/delete.action";
import { getStudentsListAction } from "@/app/(protected)/students/core/students-list-action";
import { getStudentsColumns } from "@/app/(protected)/students/components/table/students-table-columns";
import type { Student } from "@/lib/sdk/student/types";
import { toast } from "@/components/toast/toast";

export function useStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchBy, setSearchBy] = useState<"all" | "nim" | "nama" | "email">("all");
  const [query, setQuery] = useState("");
  const [activeSearchBy, setActiveSearchBy] = useState<"all" | "nim" | "nama" | "email">("all");
  const [jurusanFilter, setJurusanFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function executeSearch() {
    setPage(1);
    setQuery(searchInput.trim());
    setActiveSearchBy(searchBy);
  }

  useEffect(() => {
    async function loadStudents() {
      setIsLoading(true);
      setError(null);

      const params: any = {
        page,
        limit: PAGE_SIZE,
        jurusan: jurusanFilter || undefined,
      };

      if (query) {
        if (activeSearchBy === "all") params.q = query;
        else if (activeSearchBy === "nim") params.nim = query;
        else if (activeSearchBy === "nama") params.nama = query;
        else if (activeSearchBy === "email") params.email = query;
      }

      const response = await getStudentsListAction(params);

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

  const [studentToDelete, setStudentToDelete] = useState<number | null>(null);

  async function executeDelete() {
    if (!studentToDelete) return;
    
    const id = studentToDelete;
    setIsLoading(true);

    const deleteResult = await deleteStudentAction(String(id));
    if (!deleteResult.success) {
      setError(deleteResult.error ?? "Gagal menghapus data mahasiswa");
      toast.error("Gagal Dihapus", deleteResult.error ?? "Terjadi kesalahan saat menghapus data");
      setIsLoading(false);
      setStudentToDelete(null);
      return;
    }

    toast.success("Berhasil Dihapus", "Data mahasiswa telah dhapus dari sistem.");

    const nextPage = students.length === 1 && page > 1 ? page - 1 : page;
    setPage(nextPage);

    if (nextPage === page) {
      const params: any = {
        page,
        limit: PAGE_SIZE,
        jurusan: jurusanFilter || undefined,
      };

      if (query) {
        if (activeSearchBy === "all") params.q = query;
        else if (activeSearchBy === "nim") params.nim = query;
        else if (activeSearchBy === "nama") params.nama = query;
        else if (activeSearchBy === "email") params.email = query;
      }

      const response = await getStudentsListAction(params);

      if (!response.success) {
        setStudents([]);
        setPagination(DEFAULT_PAGINATION);
        setError(response.error ?? "Gagal memuat data mahasiswa");
      } else {
        setStudents(response.data);
        setPagination(response.pagination);
      }
    }
    
    setIsLoading(false);
    setStudentToDelete(null);
  }

  function handleDelete(id: number) {
    setStudentToDelete(id);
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
    searchBy,
    setSearchBy,
    setJurusanFilter,
    executeSearch,
    studentToDelete,
    setStudentToDelete,
    executeDelete,
    resetFilters: () => {
      setPage(1);
      setSearchInput("");
      setSearchBy("all");
      setActiveSearchBy("all");
      setQuery("");
      setJurusanFilter("");
    },
  };
}
