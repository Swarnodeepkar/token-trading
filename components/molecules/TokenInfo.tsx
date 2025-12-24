"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/atoms/Tooltip";

interface TokenInfoProps {
  symbol: string;
  name: string;
  verified?: boolean;
  className?: string;
}

export const TokenInfo = React.memo<TokenInfoProps>(
  ({ symbol, name, verified, className }) => {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
          {symbol.slice(0, 2).toUpperCase()}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm">{symbol}</span>
            {verified && (
              <Tooltip>
                <TooltipTrigger>
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Verified Token</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {name}
          </span>
        </div>
      </div>
    );
  }
);

TokenInfo.displayName = "TokenInfo";
