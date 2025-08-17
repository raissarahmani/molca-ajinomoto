/**
 * Pagination utility for creating standardized pagination metadata
 * Can be used across the application for consistent pagination handling
 */

/**
 * Interface for pagination parameters
 */
export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Interface for pagination metadata
 */
export interface PaginationMeta {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * Interface for paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/**
 * Creates pagination metadata based on the provided parameters
 *
 * @param params - Pagination parameters (page and limit)
 * @param totalItems - Total number of items
 * @returns Pagination metadata
 */
export function createPaginationMeta(params: PaginationParams, totalItems: number): PaginationMeta {
  const { page, limit } = params;

  // Calculate total pages
  const totalPages = Math.ceil(totalItems / limit);

  return {
    currentPage: page,
    itemsPerPage: limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}

/**
 * Creates a paginated response with data and metadata
 *
 * @param data - Array of data items
 * @param params - Pagination parameters (page and limit)
 * @param totalItems - Total number of items
 * @returns Paginated response with data and metadata
 */
export function createPaginatedResponse<T>(
  data: T[],
  params: PaginationParams,
  totalItems: number,
): PaginatedResponse<T> {
  return {
    data,
    meta: createPaginationMeta(params, totalItems),
  };
}

/**
 * Calculates the offset for database queries based on pagination parameters
 *
 * @param params - Pagination parameters (page and limit)
 * @returns Offset value for database queries
 */
export function calculateOffset(params: PaginationParams): number {
  return (params.page - 1) * params.limit;
}
