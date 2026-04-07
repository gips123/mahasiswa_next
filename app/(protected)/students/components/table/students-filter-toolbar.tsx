import { jurusanOptions } from "@/lib/schemas/student";
import { Search } from "lucide-react";

type StudentsFilterToolbarProps = {
  searchInput: string;
  searchBy: "all" | "nim" | "nama" | "email";
  onSearchByChange: (value: "all" | "nim" | "nama" | "email") => void;
  jurusanFilter: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onJurusanChange: (value: string) => void;
  onReset: () => void;
};

export default function StudentsFilterToolbar({
  searchInput,
  searchBy,
  onSearchByChange,
  jurusanFilter,
  onSearchChange,
  onSearchSubmit,
  onJurusanChange,
  onReset,
}: StudentsFilterToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 p-4 md:flex-row md:items-end md:justify-between bg-gray-50/50">
      <div className="flex flex-col flex-1 max-w-[500px] gap-1.5">
 
        <div className="flex gap-2">
          <div className="flex w-full overflow-hidden rounded-lg border border-gray-300 bg-white ring-offset-white focus-within:ring-2 focus-within:ring-gray-900 focus-within:ring-offset-2 transition-all">
            <select
              value={searchBy}
              onChange={(e) => onSearchByChange(e.target.value as any)}
              className="border-none bg-gray-50 px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-100 cursor-pointer focus:ring-0 border-r border-gray-200"
            >
              <option value="all">Semua Kolom</option>
              <option value="nim">NIM</option>
              <option value="nama">Nama</option>
              <option value="email">Email</option>
            </select>
            <input
              id="search"
              value={searchInput}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSearchSubmit();
              }}
              placeholder="Ketik kata kunci pencarian..."
              className="w-full bg-transparent px-3 py-2 text-sm outline-none placeholder:text-gray-400 border-l border-gray-200"
            />
            <button 
              type="button" 
              onClick={onSearchSubmit}
              className="flex items-center justify-center px-3 text-gray-400 hover:text-gray-900 hover:bg-gray-50 border-l border-gray-200 transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="h-[38px] shrink-0 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex gap-3 w-full md:w-auto">
        <div className="flex flex-col flex-1 gap-1.5 min-w-[200px]">
          <select
            id="jurusan"
            value={jurusanFilter}
            onChange={(event) => onJurusanChange(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900 shadow-sm"
          >
            <option value="">Semua Jurusan</option>
            {jurusanOptions.map((jurusan) => (
              <option key={jurusan} value={jurusan}>
                {jurusan}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
