import { httpPost } from "@/lib/http";

import type { RegisterPayload, RegisterResponse } from "@/lib/sdk/auth/register/types";

export function register(payload: RegisterPayload) {
  return httpPost<RegisterPayload, RegisterResponse>("/api/auth/register", payload);
}
