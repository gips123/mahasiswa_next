import { jurusanOptions } from "@/lib/schemas/student";

type StudentsFilterToolbarProps = {
  searchInput: string;
  jurusanFilter: string;
  onSearchChange: (value: string) => void;
  onJurusanChange: (value: string) => void;
  onReset: () => void;
};

export default function StudentsFilterToolbar({
  searchInput,
  jurusanFilter,
  onSearchChange,
  onJurusanChange,
  onReset,
}: StudentsFilterToolbarProps) {
  return (
    <div className="grid gap-3 border-b border-gray-200 p-4 md:grid-cols-[1fr_240px_auto] md:items-end">
      <div>
        <label htmlFor="search" className="mb-1 block text-sm font-medium text-gray-700">
          Cari berdasarkan NIM / Nama / Email
        </label>
        <input
          id="search"
          value={searchInput}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Ketik kata kunci..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-900"
        />
      </div>

      <div>
        <label htmlFor="jurusan" className="mb-1 block text-sm font-medium text-gray-700">
          Filter Jurusan
        </label>
        <select
          id="jurusan"
          value={jurusanFilter}
          onChange={(event) => onJurusanChange(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-gray-900"
        >
          <option value="">Semua Jurusan</option>
          {jurusanOptions.map((jurusan) => (
            <option key={jurusan} value={jurusan}>
              {jurusan}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        Reset
      </button>
    </div>
  );
}
