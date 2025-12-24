"use client";

import { useMemo } from "react";
import type { Token, SortConfig, FilterConfig, TokenStatus } from "../types/token";

/**
 * Custom hook for sorting and filtering tokens
 * Memoized for performance
 */
export function useSortedAndFilteredTokens(
  tokens: Token[],
  sortConfig: SortConfig,
  filterConfig: FilterConfig,
  statusFilter?: TokenStatus | "all"
) {
  return useMemo(() => {
    let filtered = [...tokens];

    // Apply status filter
    if (statusFilter && statusFilter !== "all") {
      filtered = filtered.filter((token) => token.status === statusFilter);
    }

    // Apply filter config
    if (filterConfig.minPrice !== undefined) {
      filtered = filtered.filter((token) => token.price >= filterConfig.minPrice!);
    }
    if (filterConfig.maxPrice !== undefined) {
      filtered = filtered.filter((token) => token.price <= filterConfig.maxPrice!);
    }
    if (filterConfig.minVolume !== undefined) {
      filtered = filtered.filter(
        (token) => token.volume24h >= filterConfig.minVolume!
      );
    }
    if (filterConfig.maxVolume !== undefined) {
      filtered = filtered.filter(
        (token) => token.volume24h <= filterConfig.maxVolume!
      );
    }
    if (filterConfig.minMarketCap !== undefined) {
      filtered = filtered.filter(
        (token) => token.marketCap >= filterConfig.minMarketCap!
      );
    }
    if (filterConfig.maxMarketCap !== undefined) {
      filtered = filtered.filter(
        (token) => token.marketCap <= filterConfig.maxMarketCap!
      );
    }
    if (filterConfig.verifiedOnly) {
      filtered = filtered.filter((token) => token.verified);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortConfig.field];
      const bValue = b[sortConfig.field];

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });

    return filtered;
  }, [tokens, sortConfig, filterConfig, statusFilter]);
}
