"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { registerSchema } from "@/lib/schemas/auth";
import { useAuthStore } from "@/lib/store/auth.store";

type FieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword", string>
>;

export default function RegisterForm() {
  const router = useRouter();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isLoading = useAuthStore((state) => state.isLoading);
  const storeError = useAuthStore((state) => state.error);
  const register = useAuthStore((state) => state.register);
  const clearError = useAuthStore((state) => state.clearError);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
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
      // Error already handled in store state.
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <section className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
        <div className="flex justify-center item-center pt-5 pb-10">
            <Image
            src="/logo.png"
            alt="Login Illustration"
            width={100}
            height={100}
            />
        </div>
        <div className="justify-center flex flex-col items-center">
          <h1 className="text-2xl font-semibold text-gray-900">Create Account</h1>
          <p className="mt-1 text-sm text-gray-500">Create a new account to get started.</p>
        </div>

        {storeError ? (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {storeError}
          </p>
        ) : null}

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">
              Nama
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none ring-0 transition focus:border-gray-900"
              placeholder="Nama lengkap"
              disabled={isLoading}
            />
            {fieldErrors.name ? <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p> : null}
          </div>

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
            {fieldErrors.email ? <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p> : null}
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

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Konfirmasi Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none ring-0 transition focus:border-gray-900"
              placeholder="••••••••"
              disabled={isLoading}
            />
            {fieldErrors.confirmPassword ? (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.confirmPassword}</p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400 mt-6"
          >
            {isLoading ? "Memproses..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-600">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-medium text-gray-900 hover:underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}