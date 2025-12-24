"use client";

import * as React from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { formatCurrency, formatNumber, formatTimeAgo } from "@/lib/utils/format";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { TokenInfo } from "@/components/molecules/TokenInfo";
import { PriceCell } from "@/components/molecules/PriceCell";
import { PercentageChange } from "@/components/molecules/PercentageChange";
import { MiniChart } from "@/components/molecules/MiniChart";
import { TokenActions } from "@/components/molecules/TokenActions";
import type { Token, SortField, SortDirection } from "@/lib/types/token";

interface TokenTableProps {
  tokens: Token[];
  onSort?: (field: SortField, direction: SortDirection) => void;
  sortField?: SortField;
  sortDirection?: SortDirection;
  className?: string;
  previousPrices?: Map<string, number>;
}

interface ColumnDef {
  key: string;
  label: string;
  sortable: boolean;
  className?: string;
  render: (token: Token, previousPrice?: number) => React.ReactNode;
}

export const TokenTable = React.memo<TokenTableProps>(
  ({
    tokens,
    onSort,
    sortField,
    sortDirection,
    className,
    previousPrices = new Map(),
  }) => {
    const handleSort = React.useCallback(
      (field: SortField) => {
        if (!onSort) return;

        const newDirection: SortDirection =
          sortField === field && sortDirection === "desc" ? "asc" : "desc";
        onSort(field, newDirection);
      },
      [onSort, sortField, sortDirection]
    );

    const SortIcon = React.useCallback(
      ({ field }: { field: SortField }) => {
        if (sortField !== field) {
          return <ArrowUpDown className="h-4 w-4 opacity-50" />;
        }
        return sortDirection === "asc" ? (
          <ArrowUp className="h-4 w-4" />
        ) : (
          <ArrowDown className="h-4 w-4" />
        );
      },
      [sortField, sortDirection]
    );

    const columns: ColumnDef[] = React.useMemo(
      () => [
        {
          key: "token",
          label: "Token",
          sortable: true,
          className: "min-w-[180px]",
          render: (token) => (
            <TokenInfo
              symbol={token.symbol}
              name={token.name}
              verified={token.verified}
            />
          ),
        },
        {
          key: "status",
          label: "Status",
          sortable: true,
          className: "min-w-[120px]",
          render: (token) => (
            <Badge variant={token.status}>
              {token.status === "new"
                ? "New Pair"
                : token.status === "final-stretch"
                ? "Final Stretch"
                : "Migrated"}
            </Badge>
          ),
        },
        {
          key: "price",
          label: "Price",
          sortable: true,
          className: "min-w-[100px]",
          render: (token, previousPrice) => (
            <PriceCell price={token.price} previousPrice={previousPrice} />
          ),
        },
        {
          key: "priceChange24h",
          label: "24h %",
          sortable: true,
          className: "min-w-[100px]",
          render: (token) => <PercentageChange value={token.priceChange24h} />,
        },
        {
          key: "volume24h",
          label: "Volume (24h)",
          sortable: true,
          className: "min-w-[120px]",
          render: (token) => (
            <span className="font-mono text-sm">
              {formatCurrency(token.volume24h)}
            </span>
          ),
        },
        {
          key: "marketCap",
          label: "Market Cap",
          sortable: true,
          className: "min-w-[120px]",
          render: (token) => (
            <span className="font-mono text-sm">
              {formatCurrency(token.marketCap)}
            </span>
          ),
        },
        {
          key: "holders",
          label: "Holders",
          sortable: true,
          className: "min-w-[100px]",
          render: (token) => (
            <span className="text-sm">{formatNumber(token.holders, 0)}</span>
          ),
        },
        {
          key: "chart",
          label: "Chart (24h)",
          sortable: false,
          className: "min-w-[120px]",
          render: (token) => (
            <MiniChart
              data={token.priceHistory}
              positive={token.priceChange24h >= 0}
            />
          ),
        },
        {
          key: "createdAt",
          label: "Age",
          sortable: true,
          className: "min-w-[100px]",
          render: (token) => (
            <span className="text-sm text-zinc-500">
              {formatTimeAgo(token.createdAt)}
            </span>
          ),
        },
        {
          key: "actions",
          label: "",
          sortable: false,
          className: "w-[60px]",
          render: (token) => <TokenActions token={token} />,
        },
      ],
      []
    );

    return (
      <div className={cn("w-full overflow-auto", className)}>
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10 bg-gradient-to-r from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-800 border-b-2 border-zinc-200 dark:border-zinc-700 backdrop-blur-md">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    "px-4 py-4 text-left text-xs font-semibold text-zinc-600 dark:text-zinc-300 uppercase tracking-wider",
                    column.className
                  )}
                >
                  {column.sortable ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 -ml-3 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      onClick={() => handleSort(column.key as SortField)}
                    >
                      {column.label}
                      <SortIcon field={column.key as SortField} />
                    </Button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tokens.map((token, index) => (
              <tr
                key={token.id}
                className={cn(
                  "border-b border-zinc-100/50 dark:border-zinc-800/50 transition-all hover:bg-gradient-to-r hover:from-blue-50/30 hover:via-purple-50/20 hover:to-transparent dark:hover:from-blue-950/20 dark:hover:via-purple-950/10 dark:hover:to-transparent",
                  "group hover:shadow-sm"
                )}
                style={{
                  animation: `fadeIn 0.3s ease-in-out ${index * 0.03}s both`,
                }}
              >
                {columns.map((column) => (
                  <td
                    key={`${token.id}-${column.key}`}
                    className={cn("px-4 py-4", column.className)}
                  >
                    {column.render(token, previousPrices.get(token.id))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);

TokenTable.displayName = "TokenTable";
