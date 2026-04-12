import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold", {
  variants: {
    variant: {
      default: "bg-secondary text-secondary-foreground",
      pending: "bg-yellow-100 text-yellow-900",
      success: "bg-emerald-100 text-emerald-900",
      failed: "bg-red-100 text-red-900",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export function StatusBadge({ status }: { status?: string | null }) {
  const normalized = status?.toUpperCase();
  const variant =
    normalized === "SUCCESS" ? "success" : normalized === "FAILED" ? "failed" : normalized === "PENDING" ? "pending" : "default";

  return <Badge variant={variant}>{normalized ?? "UNKNOWN"}</Badge>;
}
