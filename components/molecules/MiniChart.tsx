"use client";

import * as React from "react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils/cn";

interface MiniChartProps {
  data: number[];
  className?: string;
  positive?: boolean;
}

export const MiniChart = React.memo<MiniChartProps>(
  ({ data, className, positive = true }) => {
    const chartData = data.map((value, index) => ({
      index,
      value,
    }));

    const strokeColor = positive ? "#22c55e" : "#ef4444";

    return (
      <div className={cn("h-12 w-24", className)}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={strokeColor}
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

MiniChart.displayName = "MiniChart";
