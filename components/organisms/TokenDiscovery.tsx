"use client";

import * as React from "react";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { setTokens, setSortConfig } from "@/lib/store/tokenSlice";
import { useTokens } from "@/lib/hooks/useTokens";
import { useWebSocket } from "@/lib/hooks/useWebSocket";
import { useSortedAndFilteredTokens } from "@/lib/hooks/useSortedAndFilteredTokens";
import { usePreviousPrices } from "@/lib/hooks/usePreviousPrices";
import { TokenTable } from "./TokenTable";
import { TableSkeleton } from "../molecules/TableSkeleton";
import { TabNavigation } from "../molecules/TabNavigation";
import { ErrorBoundary } from "./ErrorBoundary";
import type { SortField, SortDirection, TokenStatus } from "@/lib/types/token";
import { AlertCircle } from "lucide-react";

export const TokenDiscovery: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data: fetchedTokens, isLoading, error } = useTokens();
  const tokens = useAppSelector((state) => state.tokens.tokens);
  const sortConfig = useAppSelector((state) => state.tokens.sortConfig);
  const filterConfig = useAppSelector((state) => state.tokens.filterConfig);

  const [activeTab, setActiveTab] = React.useState<TokenStatus | "all">("all");

  // Initialize tokens in Redux when fetched
  React.useEffect(() => {
    if (fetchedTokens && tokens.length === 0) {
      dispatch(setTokens(fetchedTokens));
    }
  }, [fetchedTokens, tokens.length, dispatch]);

  // Connect to WebSocket for real-time updates
  useWebSocket(tokens);

  // Get sorted and filtered tokens
  const filteredTokens = useSortedAndFilteredTokens(
    tokens,
    sortConfig,
    filterConfig,
    activeTab
  );

  // Track previous prices for flash animations
  const previousPrices = usePreviousPrices(filteredTokens);

  // Calculate token counts per status
  const tokenCounts = React.useMemo(() => {
    return {
      all: tokens.length,
      new: tokens.filter((t) => t.status === "new").length,
      "final-stretch": tokens.filter((t) => t.status === "final-stretch")
        .length,
      migrated: tokens.filter((t) => t.status === "migrated").length,
    };
  }, [tokens]);

  const tabs = React.useMemo(
    () => [
      { id: "all" as const, label: "All Tokens", count: tokenCounts.all },
      { id: "new" as const, label: "New Pairs", count: tokenCounts.new },
      {
        id: "final-stretch" as const,
        label: "Final Stretch",
        count: tokenCounts["final-stretch"],
      },
      {
        id: "migrated" as const,
        label: "Migrated",
        count: tokenCounts.migrated,
      },
    ],
    [tokenCounts]
  );

  const handleSort = React.useCallback(
    (field: SortField, direction: SortDirection) => {
      dispatch(setSortConfig({ field, direction }));
    },
    [dispatch]
  );

  if (error) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 rounded-lg border border-red-200 bg-red-50 p-8 dark:border-red-900 dark:bg-red-950/10">
        <AlertCircle className="h-12 w-12 text-red-500" />
        <div className="text-center">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Failed to load tokens
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {error.message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="w-full space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-1.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full" />
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-zinc-50 dark:via-zinc-300 dark:to-zinc-50 bg-clip-text text-transparent">
              Token Discovery
            </h1>
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg pl-6">
            Real-time token trading data with live price updates
          </p>
        </div>

        <TabNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={tabs}
        />

        {isLoading ? (
          <TableSkeleton rows={10} columns={10} />
        ) : (
          <div className="rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm shadow-xl shadow-zinc-200/20 dark:shadow-zinc-950/40">
            <TokenTable
              tokens={filteredTokens}
              onSort={handleSort}
              sortField={sortConfig.field}
              sortDirection={sortConfig.direction}
              previousPrices={previousPrices}
            />
          </div>
        )}

        {!isLoading && filteredTokens.length === 0 && (
          <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800">
            <p className="text-zinc-500 dark:text-zinc-400">
              No tokens found matching your filters
            </p>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
};
