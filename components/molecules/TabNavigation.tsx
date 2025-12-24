"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";
import type { TokenStatus } from "@/lib/types/token";

interface Tab {
  id: TokenStatus | "all";
  label: string;
  count?: number;
}

interface TabNavigationProps {
  activeTab: TokenStatus | "all";
  onTabChange: (tab: TokenStatus | "all") => void;
  tabs: Tab[];
  className?: string;
}

export const TabNavigation = React.memo<TabNavigationProps>(
  ({ activeTab, onTabChange, tabs, className }) => {
    return (
      <div
        className={cn(
          "flex items-center gap-2 p-1.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-800/80 backdrop-blur-sm border border-zinc-200/50 dark:border-zinc-700/50",
          className
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative px-5 py-3 text-sm font-medium transition-all rounded-lg",
              "hover:text-zinc-900 dark:hover:text-zinc-50",
              {
                "text-zinc-900 dark:text-zinc-50 bg-white dark:bg-zinc-900 shadow-lg shadow-zinc-200/50 dark:shadow-zinc-950/50": activeTab === tab.id,
                "text-zinc-500 dark:text-zinc-400 hover:bg-white/50 dark:hover:bg-zinc-900/50": activeTab !== tab.id,
              }
            )}
          >
            <span className="flex items-center gap-2">
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold transition-all",
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                      : "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    );
  }
);

TabNavigation.displayName = "TabNavigation";
