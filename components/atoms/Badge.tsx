import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-md",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-gradient-to-r from-zinc-900 to-zinc-800 text-zinc-50 dark:from-zinc-50 dark:to-zinc-200 dark:text-zinc-900 shadow-zinc-900/20 dark:shadow-zinc-50/10",
        secondary:
          "border-transparent bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50 shadow-zinc-200/50 dark:shadow-zinc-950/50",
        success:
          "border-transparent bg-gradient-to-r from-green-500 to-emerald-500 text-white dark:from-green-600 dark:to-emerald-600 shadow-green-500/30",
        destructive:
          "border-transparent bg-gradient-to-r from-red-500 to-rose-500 text-zinc-50 dark:from-red-600 dark:to-rose-600 shadow-red-500/30",
        outline: "text-zinc-950 dark:text-zinc-50 border-zinc-300 dark:border-zinc-700",
        new: "border-transparent bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-blue-500/30",
        "final-stretch": "border-transparent bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/30",
        migrated: "border-transparent bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-purple-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
