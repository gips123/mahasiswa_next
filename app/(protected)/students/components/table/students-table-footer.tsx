import type { PaginationMeta } from "@/lib/sdk/student/types";

type StudentsTableFooterProps = {
  pagination: PaginationMeta;
  canPrev: boolean;
  canNext: boolean;
  isLoading: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export default function StudentsTableFooter({
  pagination,
  canPrev,
  canNext,
  isLoading,
  onPrev,
  onNext,
}: StudentsTableFooterProps) {
  return (
    <footer className="flex flex-col gap-3 border-t border-gray-200 p-4 text-sm md:flex-row md:items-center md:justify-between">
      <p className="text-gray-600">
        Total: <span className="font-medium">{pagination.total_data}</span> data
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev || isLoading}
          className="rounded-md border border-gray-300 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Sebelumnya
        </button>
        <span className="text-gray-700">
          Halaman {pagination.current_page} / {Math.max(1, pagination.total_page)}
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext || isLoading}
          className="rounded-md border border-gray-300 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Berikutnya
        </button>
      </div>
    </footer>
  );
}
