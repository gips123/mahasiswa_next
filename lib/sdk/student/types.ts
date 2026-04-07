export type Student = {
  id: string;
  nim: string;
  nama: string;
  jurusan: string;
};

export type CreateStudentPayload = {
  nim: string;
  nama: string;
  jurusan: string;
};

export type UpdateStudentPayload = Partial<CreateStudentPayload>;
