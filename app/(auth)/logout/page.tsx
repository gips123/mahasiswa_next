"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuthStore } from "@/lib/store/auth.store";

export default function LogoutPage() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    async function runLogout() {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
      } catch {
      }

      logout();
      router.replace("/login?success=Logout%20berhasil");
      router.refresh();
    }

    runLogout();
  }, [logout, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <p className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
        Memproses logout...
      </p>
    </main>
  );
}