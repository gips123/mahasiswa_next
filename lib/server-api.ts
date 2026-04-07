"use server";

import { cookies } from "next/headers";

type ServerApiMethod = "GET" | "POST" | "PUT" | "DELETE";

type ServerApiOptions = {
  method?: ServerApiMethod;
  body?: unknown;
  cache?: RequestCache;
};

export async function serverApi<T>(path: string, options: ServerApiOptions = {}): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL belum dikonfigurasi");
  }

  const token = (await cookies()).get("token")?.value;
  if (!token) {
    throw new Error("Sesi login tidak ditemukan");
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: options.cache ?? "no-store",
  });

  const json = (await response.json()) as T & { message?: string };
  if (!response.ok) {
    throw new Error(json?.message ?? "Request ke server gagal");
  }

  return json;
}
