"use server";

import { DEFAULT_PAGINATION } from "@/app/(protected)/students/core/students-constants";
import { serverApi } from "@/lib/server-api";
import type {
  PaginationMeta,
  Student,
  StudentsListResponse,
  StudentsQueryParams,
} from "@/lib/sdk/student/types";

function toQueryString(params: StudentsQueryParams) {
  const search = new URLSearchParams();

  if (params.q) search.set("q", params.q);
  if (params.nim) search.set("nim", params.nim);
  if (params.nama) search.set("nama", params.nama);
  if (params.email) search.set("email", params.email);
  if (params.page) search.set("page", String(params.page));
  if (params.limit) search.set("limit", String(params.limit));
  if (params.jurusan) search.set("jurusan", params.jurusan);
  if (params.next_cursor) search.set("next_cursor", params.next_cursor);

  return search.toString();
}

export type StudentsListActionResult = {
  success: boolean;
  data: Student[];
  pagination: PaginationMeta;
  error: string | null;
};

export async function getStudentsListAction(
  params: StudentsQueryParams,
): Promise<StudentsListActionResult> {
  try {
    const query = toQueryString(params);
    const path = `/api/mahasiswa${query ? `?${query}` : ""}`;
    const json = await serverApi<Partial<StudentsListResponse>>(path);

    return {
      success: true,
      data: json.data ?? [],
      pagination: json.pagination ?? DEFAULT_PAGINATION,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      data: [],
      pagination: DEFAULT_PAGINATION,
      error: error instanceof Error ? error.message : "Gagal memuat data mahasiswa",
    };
  }
}
