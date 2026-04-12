"use client";

import { LogsTable } from "@/components/logs/logs-table";
import { useI18n } from "@/lib/i18n";

export default function LogsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("integrationLogs")}</h2>
        <p className="text-sm text-muted-foreground">{t("logsDescription")}</p>
      </div>
      <LogsTable />
    </div>
  );
}
