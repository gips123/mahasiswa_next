export type Student = {
  id: number;
  nim: string;
  nama: string;
  email: string;
  jurusan: string;
  tanggal_lahir: string | null;
  created_at?: string;
  updated_at?: string;
};

export type CreateStudentPayload = {
  nim: string;
  nama: string;
  email: string;
  jurusan: string;
  tanggal_lahir?: string | null;
};

export type UpdateStudentPayload = Partial<CreateStudentPayload>;

export type StudentsQueryParams = {
  q?: string;
  page?: number;
  limit?: number;
  jurusan?: string;
};

export type PaginationMeta = {
  total_data: number;
  total_page: number;
  current_page: number;
  per_page: number;
};

export type StudentsListResponse = {
  data: Student[];
  pagination: PaginationMeta;
};

export type StudentDetailResponse = {
  data: Student;
};

export type StudentMutationResponse = {
  message: string;
  data: Student;
};
