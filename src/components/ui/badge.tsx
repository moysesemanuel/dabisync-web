"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { useI18n } from "@/lib/i18n";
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
  const { t } = useI18n();
  const normalized = status?.toUpperCase();
  const variant =
    normalized === "SUCCESS" ? "success" : normalized === "FAILED" ? "failed" : normalized === "PENDING" ? "pending" : "default";
  const label =
    normalized === "SUCCESS"
      ? t("success").toUpperCase()
      : normalized === "FAILED"
        ? t("failed").toUpperCase()
        : normalized === "PENDING"
          ? t("pending").toUpperCase()
          : normalized === "ACTIVE"
            ? t("active")
            : normalized === "DELETED"
              ? t("deleted")
              : t("unknown");

  return <Badge variant={variant}>{label}</Badge>;
}
