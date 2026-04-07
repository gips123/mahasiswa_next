import Link from "next/link";
import Image from "next/image";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gray-50 px-6 py-10 text-center">
      <Image
        src="/validation/7.svg"
        alt="Halaman tidak ditemukan"
        width={320}
        height={240}
        className="h-48 w-auto md:h-60"
      />
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-gray-900">404 - Halaman Tidak Ditemukan</h1>
        <p className="text-sm text-gray-600">
          Halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>
      </div>
      <Link
        href="/dashboard"
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
      >
        Kembali ke Dashboard
      </Link>
    </main>
  );
}
