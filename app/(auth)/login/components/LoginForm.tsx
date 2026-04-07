"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Image from "next/image";

import { loginSchema } from "@/lib/schemas/auth";
import { useAuthStore } from "@/lib/store/auth.store";

type FieldErrors = Partial<Record<"email" | "password", string>>;

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isLoading = useAuthStore((state) => state.isLoading);
  const storeError = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const clearError = useAuthStore((state) => state.clearError);

  const success = useMemo(() => searchParams.get("success"), [searchParams]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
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
      // Error already handled in store state.
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
        <div className="flex justify-center item-center pt-5">
            <Image
            src="/logo.png"
            alt="Login Illustration"
            width={100}
            height={100}
            />
        </div>    
        <h1 className="text-2xl font-semibold text-gray-900 text-center mt-10">Welcome Back</h1>
        <p className="mt-1 text-sm text-gray-500 text-center pb-7">Please enter your credentials to access your account.</p>

        {success ? (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {success}
          </p>
        ) : null}

        {storeError ? (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {storeError}
          </p>
        ) : null}

        <form onSubmit={onSubmit} className="mt-3 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none ring-0 transition focus:border-gray-900"
              placeholder="you@example.com"
              disabled={isLoading}
            />
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none ring-0 transition focus:border-gray-900"
              placeholder="••••••••"
              disabled={isLoading}
            />
            {fieldErrors.password ? (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.password}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {isLoading ? "Memproses..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-600 text-center">
          Belum punya akun?{" "}
          <Link href="/register" className="font-medium text-gray-900 hover:underline">
            Register
          </Link>
        </p>
      </section>
    </main>
  );
}