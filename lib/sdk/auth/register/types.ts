export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type RegisterUser = {
  id: number | string;
  email: string;
  name: string;
  is_active?: boolean;
  register_date?: string;
};

export type RegisterResponse = {
  message: string;
  data: RegisterUser;
};
