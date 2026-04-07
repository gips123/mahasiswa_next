import { httpDelete, httpGet, httpPost, httpPut } from "@/lib/http";

import type {
  CreateStudentPayload,
  Student,
  UpdateStudentPayload,
} from "@/lib/sdk/student/types";

export function getStudents() {
  return httpGet<Student[]>("/mahasiswa");
}

export function getStudentById(id: string) {
  return httpGet<Student>(`/mahasiswa/${id}`);
}

export function createStudent(payload: CreateStudentPayload) {
  return httpPost<CreateStudentPayload, Student>("/mahasiswa", payload);
}

export function updateStudent(id: string, payload: UpdateStudentPayload) {
  return httpPut<UpdateStudentPayload, Student>(`/mahasiswa/${id}`, payload);
}

export function deleteStudent(id: string) {
  return httpDelete<{ message: string }>(`/mahasiswa/${id}`);
}
