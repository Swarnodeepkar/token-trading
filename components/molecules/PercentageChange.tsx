"use client";

import * as React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { formatPercentage } from "@/lib/utils/format";

interface PercentageChangeProps {
  value: number;
  className?: string;
  showIcon?: boolean;
}

export const PercentageChange = React.memo<PercentageChangeProps>(
  ({ value, className, showIcon = true }) => {
    const isPositive = value >= 0;
    const Icon = isPositive ? TrendingUp : TrendingDown;

    return (
      <div
        className={cn(
          "inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium",
          {
            "bg-green-500/10 text-green-600 dark:text-green-400": isPositive,
            "bg-red-500/10 text-red-600 dark:text-red-400": !isPositive,
          },
          className
        )}
      >
        {showIcon && <Icon className="h-3 w-3" />}
        <span>{formatPercentage(value)}</span>
      </div>
    );
  }
);

PercentageChange.displayName = "PercentageChange";
