"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { loginSchema } from "@/app/(auth)/login/core/login.schema";
import { useAuthStore } from "@/lib/store/auth.store";

type LoginFieldErrors = Partial<Record<"email" | "password", string>>;

export function useLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});

  const isLoading = useAuthStore((state) => state.isLoading);
  const storeError = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const clearError = useAuthStore((state) => state.clearError);

  const success = useMemo(() => searchParams.get("success"), [searchParams]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearError();
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? "").trim(),
    };

    const parsed = loginSchema.safeParse(payload);
    if (!parsed.success) {
      const issues = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        email: issues.email?.[0],
        password: issues.password?.[0],
      });
      return;
    }

    try {
      await login(parsed.data);
      router.replace("/dashboard");
      router.refresh();
    } catch {
      // Error state is already handled inside auth store.
    }
  }

  return {
    success,
    fieldErrors,
    isLoading,
    storeError,
    handleSubmit,
  };
}
