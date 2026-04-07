export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type AuthUser = {
  id: number | string;
  email: string;
  name: string;
  is_active?: boolean;
  register_date?: string;
};

export type LoginResponse = {
  message: string;
  token: string;
  data: AuthUser;
};

export type RegisterResponse = {
  message: string;
  data: AuthUser;
};
