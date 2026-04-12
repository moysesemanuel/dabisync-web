"use client";

import { Button } from "./button";
import { useI18n } from "@/lib/i18n";

export function LoadingState({ label = "Loading data..." }: { label?: string }) {
  return <div className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">{label}</div>;
}

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-lg border border-dashed p-8 text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

export function ErrorState({ message, detail, onRetry }: { message: string; detail?: string; onRetry?: () => void }) {
  const { t } = useI18n();

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-900">
      <p>{message}</p>
      {detail ? <p className="mt-2 text-red-800">{detail}</p> : null}
      {onRetry ? (
        <Button className="mt-4" variant="outline" size="sm" onClick={onRetry}>
          {t("tryAgain")}
        </Button>
      ) : null}
    </div>
  );
}
