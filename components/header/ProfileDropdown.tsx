"use client";

import Link from "next/link";

import { useAuthStore } from "@/lib/store/auth.store";

export default function ProfileDropdown() {
  const user = useAuthStore((state) => state.user);

  return (
    <details className="relative">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
          {(user?.name?.[0] ?? "U").toUpperCase()}
        </span>
        <span className="hidden sm:inline">{user?.name ?? "User"}</span>
      </summary>

      <div className="absolute right-0 z-20 mt-2 w-44 rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
        <Link
          href="/profile"
          className="block rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Profile
        </Link>
        <Link
          href="/logout"
          className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50"
        >
          Logout
        </Link>
      </div>
    </details>
  );
}