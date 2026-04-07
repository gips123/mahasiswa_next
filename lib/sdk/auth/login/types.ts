export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginUser = {
  id: number | string;
  email: string;
  name: string;
  is_active?: boolean;
  register_date?: string;
};

export type LoginResponse = {
  message: string;
  token: string;
  data: LoginUser;
};
