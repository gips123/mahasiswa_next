import type { DataTableBaseProps, TableEmptyVariant } from "@/components/table/types";

type TableContentProps<T extends Record<string, unknown>> = DataTableBaseProps<T> & {
  emptyVariant?: TableEmptyVariant;
};

export default function TableContent<T extends Record<string, unknown>>({
  columns,
  data,
  emptyText = "Data tidak tersedia.",
  getRowKey,
  emptyVariant = "no-data",
}: TableContentProps<T>) {
  const emptyImageMap: Record<string, string | null> = {
    timeout: "/validation/9.svg",
    "no-data": "/validation/33.svg",
    loading: null,
  };
  const emptyImageSrc = emptyImageMap[emptyVariant] ?? null;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 ${column.className ?? ""}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {data.length === 0 ? (
            <tr>
              <td className="px-4 py-8 text-sm text-gray-500" colSpan={columns.length}>
                <div className="flex flex-col items-center justify-center gap-3">
                  {emptyImageSrc ? (
                    <img src={emptyImageSrc} alt={emptyText} className="h-36 w-auto object-contain md:h-44" />
                  ) : null}
                  <p>{emptyText}</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={getRowKey ? getRowKey(row, index) : String(index)} className="hover:bg-gray-50">
                {columns.map((column) => {
                  const value = row[column.key];

                  return (
                    <td
                      key={String(column.key)}
                      className={`px-4 py-3 text-sm text-gray-700 ${column.className ?? ""}`}
                    >
                      {column.render ? column.render(value, row) : String(value ?? "-")}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
