"use client";

import Link from "next/link";
import Image from "next/image";

import { useLoginForm } from "@/app/(auth)/login/hooks/useLoginForm";

export default function LoginForm() {
  const { success, fieldErrors, isLoading, storeError, handleSubmit } = useLoginForm();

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

        <form onSubmit={handleSubmit} className="mt-3 space-y-4">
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