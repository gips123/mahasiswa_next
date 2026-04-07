import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="space-y-4 p-4 md:p-6">
      <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
      <p className="text-sm text-gray-600">Selamat datang di sistem manajemen data mahasiswa.</p>

      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-gray-900">Kelola Data Mahasiswa</h2>
        <p className="mt-1 text-sm text-gray-600">
          Lihat daftar mahasiswa, cari data, edit detail, atau tambah mahasiswa baru.
        </p>

        <div className="mt-4 flex gap-2">
          <Link
            href="/mahasiswa"
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Buka Daftar Mahasiswa
          </Link>
        </div>
      </section>
    </main>
  );
}
