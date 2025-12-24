"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { formatCurrency } from "@/lib/utils/format";

interface PriceCellProps {
  price: number;
  previousPrice?: number;
  className?: string;
}

export const PriceCell = React.memo<PriceCellProps>(
  ({ price, previousPrice, className }) => {
    const [flashState, setFlashState] = React.useState<"up" | "down" | null>(
      null
    );

    React.useEffect(() => {
      if (previousPrice !== undefined && price !== previousPrice) {
        const state = price > previousPrice ? "up" : "down";
        setFlashState(state);

        const timer = setTimeout(() => {
          setFlashState(null);
        }, 600);

        return () => clearTimeout(timer);
      }
    }, [price, previousPrice]);

    return (
      <span
        className={cn(
          "font-mono font-medium transition-all duration-300",
          {
            "text-green-500 bg-green-500/10": flashState === "up",
            "text-red-500 bg-red-500/10": flashState === "down",
          },
          className
        )}
      >
        {formatCurrency(price, 4)}
      </span>
    );
  }
);

PriceCell.displayName = "PriceCell";
