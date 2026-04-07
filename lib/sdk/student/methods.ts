import { httpDelete, httpGet, httpPost, httpPut } from "@/lib/http";

import type {
  CreateStudentPayload,
  StudentDetailResponse,
  StudentMutationResponse,
  StudentsListResponse,
  StudentsQueryParams,
  UpdateStudentPayload,
} from "@/lib/sdk/student/types";

export function getStudents(params?: StudentsQueryParams) {
  return httpGet<StudentsListResponse>("/api/mahasiswa", params);
}

export function getStudentById(id: string) {
  return httpGet<StudentDetailResponse>(`/api/mahasiswa/${id}`);
}

export function createStudent(payload: CreateStudentPayload) {
  return httpPost<CreateStudentPayload, StudentMutationResponse>("/api/mahasiswa", payload);
}

export function updateStudent(id: string, payload: UpdateStudentPayload) {
  return httpPut<UpdateStudentPayload, StudentMutationResponse>(
    `/api/mahasiswa/${id}`,
    payload,
  );
}

export function deleteStudent(id: string) {
  return httpDelete<{ message: string }>(`/api/mahasiswa/${id}`);
}
