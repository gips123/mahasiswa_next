import type { PaginationMeta } from "@/lib/sdk/student/types";

export const PAGE_SIZE = 10;

export const DEFAULT_PAGINATION: PaginationMeta = {
  total_data: 0,
  total_page: 1,
  current_page: 1,
  per_page: PAGE_SIZE,
};
