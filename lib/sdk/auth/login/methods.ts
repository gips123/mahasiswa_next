import { httpPost } from "@/lib/http";
import type { LoginPayload, LoginResponse } from "@/lib/sdk/auth/login/types";

export function login(payload: LoginPayload) {
  return httpPost<LoginPayload, LoginResponse>("/api/auth/login", payload);
}
