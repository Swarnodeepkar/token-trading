import * as React from "react";
import { Skeleton } from "@/components/atoms/Skeleton";

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export const TableSkeleton = React.memo<TableSkeletonProps>(
  ({ rows = 10, columns = 8 }) => {
    return (
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex items-center gap-4 rounded-lg border border-zinc-200 dark:border-zinc-800 p-4"
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton
                key={colIndex}
                className="h-6"
                style={{
                  width: colIndex === 0 ? "150px" : "80px",
                }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }
);

TableSkeleton.displayName = "TableSkeleton";
