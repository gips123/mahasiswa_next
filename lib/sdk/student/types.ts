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
  nim?: string;
  nama?: string;
  email?: string;
  page?: number;
  limit?: number;
  jurusan?: string;
  next_cursor?: string;
};

export type PaginationMeta = {
  total_data: number;
  total_page: number;
  current_page: number;
  per_page: number;
  has_more?: boolean;
  next_cursor?: string | null;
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

export type JurusanOptionsResponse = {
  data: string[];
};
