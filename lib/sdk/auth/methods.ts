import { httpPost } from "@/lib/http";

import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
} from "@/lib/sdk/auth/types";

export function login(payload: LoginPayload) {
  return httpPost<LoginPayload, LoginResponse>("/api/auth/login", payload);
}

export function register(payload: RegisterPayload) {
  return httpPost<RegisterPayload, RegisterResponse>("/api/auth/register", payload);
}
