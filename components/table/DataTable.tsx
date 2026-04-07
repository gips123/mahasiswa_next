import TableContent from "@/components/table/TableContent";
import type { DataTableColumn, TableEmptyVariant } from "@/components/table/types";

export type { DataTableColumn };

type DataTableProps<T extends Record<string, unknown>> = {
  columns: DataTableColumn<T>[];
  data: T[];
  emptyText?: string;
  getRowKey?: (row: T, index: number) => string;
  embedded?: boolean;
  emptyVariant?: TableEmptyVariant;
};

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  emptyText = "Data tidak tersedia.",
  getRowKey,
  embedded = false,
  emptyVariant = "no-data",
}: DataTableProps<T>) {
  return (
    <div className={embedded ? "overflow-x-auto" : "overflow-x-auto rounded-xl border border-gray-200 bg-white"}>
      <TableContent
        columns={columns}
        data={data}
        emptyText={emptyText}
        getRowKey={getRowKey}
        emptyVariant={emptyVariant}
      />
    </div>
  );
}
