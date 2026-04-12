"use client";

import { SyncStatusPanel } from "@/components/sync/sync-status-panel";
import { useI18n } from "@/lib/i18n";

export default function SyncPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("syncStatusTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t("syncStatusDescription")}</p>
      </div>
      <SyncStatusPanel />
    </div>
  );
}
