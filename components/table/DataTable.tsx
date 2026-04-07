import type { ReactNode } from "react";

export type DataTableColumn<T> = {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => ReactNode;
  className?: string;
};

type DataTableProps<T extends Record<string, unknown>> = {
  columns: DataTableColumn<T>[];
  data: T[];
  emptyText?: string;
  getRowKey?: (row: T, index: number) => string;
  embedded?: boolean;
};

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  emptyText = "Data tidak tersedia.",
  getRowKey,
  embedded = false,
}: DataTableProps<T>) {
  return (
    <div className={embedded ? "overflow-x-auto" : "overflow-x-auto rounded-xl border border-gray-200 bg-white"}>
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
              <td
                className="px-4 py-6 text-sm text-gray-500"
                colSpan={columns.length}
              >
                {emptyText}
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
