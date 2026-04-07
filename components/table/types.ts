import type { ReactNode } from "react";

export type DataTableColumn<T> = {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => ReactNode;
  className?: string;
};

export type DataTableBaseProps<T extends Record<string, unknown>> = {
  columns: DataTableColumn<T>[];
  data: T[];
  emptyText?: string;
  getRowKey?: (row: T, index: number) => string;
};

export type TableEmptyVariant = "no-data" | "timeout" | "loading";
