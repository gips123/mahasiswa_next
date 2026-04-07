"use client";

import Image from "next/image";

type GlobalErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalErrorPage({ error, reset }: GlobalErrorPageProps) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gray-50 px-6 py-10 text-center">
          <Image
            src="/validation/8.svg"
            alt="Terjadi kesalahan server"
            width={320}
            height={240}
            className="h-48 w-auto md:h-60"
          />
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-gray-900">500 - Terjadi Kesalahan Server</h1>
            <p className="text-sm text-gray-600">
              Terjadi error tidak terduga. Coba ulangi beberapa saat lagi.
            </p>
            {error.message ? <p className="text-xs text-gray-400">{error.message}</p> : null}
          </div>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Coba Lagi
          </button>
        </main>
      </body>
    </html>
  );
}
