"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { registerSchema } from "@/app/(auth)/register/core/register.schema";
import { useAuthStore } from "@/lib/store/auth.store";

type RegisterFieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword", string>
>;

export function useRegisterForm() {
  const router = useRouter();
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});

  const isLoading = useAuthStore((state) => state.isLoading);
  const storeError = useAuthStore((state) => state.error);
  const register = useAuthStore((state) => state.register);
  const clearError = useAuthStore((state) => state.clearError);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearError();
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? "").trim(),
      confirmPassword: String(formData.get("confirmPassword") ?? "").trim(),
    };

    const parsed = registerSchema.safeParse(payload);
    if (!parsed.success) {
      const issues = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: issues.name?.[0],
        email: issues.email?.[0],
        password: issues.password?.[0],
        confirmPassword: issues.confirmPassword?.[0],
      });
      return;
    }

    try {
      await register({
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
      });

      router.replace("/login?success=Registrasi%20berhasil%2C%20silakan%20login");
      router.refresh();
    } catch {
      // Error state is already handled inside auth store.
    }
  }

  return {
    fieldErrors,
    isLoading,
    storeError,
    handleSubmit,
  };
}
