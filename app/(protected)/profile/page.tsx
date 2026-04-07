"use client";

import { useAuthStore } from "@/lib/store/auth.store";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <main className="space-y-4 p-4 md:p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>

      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Nama</p>
            <p className="mt-1 text-sm font-medium text-gray-900">{user?.name ?? "-"}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">Email</p>
            <p className="mt-1 text-sm font-medium text-gray-900">{user?.email ?? "-"}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
