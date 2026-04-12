"use client";

import { useQuery } from "@tanstack/react-query";

import { StatusBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n";

function formatDate(value: string | null | undefined, language: "en" | "pt", fallback: string) {
  if (!value) return fallback;
  return new Intl.DateTimeFormat(language === "pt" ? "pt-BR" : "en", { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(value),
  );
}

export function LogsTable() {
  const { language, t } = useI18n();
  const query = useQuery({ queryKey: ["integration-logs"], queryFn: api.listIntegrationLogs });

  if (query.isLoading) return <LoadingState label={t("loadingLogs")} />;
  if (query.isError) return <ErrorState message={t("couldNotLoadLogs")} onRetry={() => query.refetch()} />;
  if (!query.data?.length) return <EmptyState title={t("noLogs")} message={t("noLogsMessage")} />;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b bg-secondary text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">{t("created")}</th>
              <th className="px-4 py-3 font-medium">{t("customers")}</th>
              <th className="px-4 py-3 font-medium">{t("integration")}</th>
              <th className="px-4 py-3 font-medium">{t("status")}</th>
              <th className="px-4 py-3 font-medium">{t("message")}</th>
            </tr>
          </thead>
          <tbody>
            {query.data.map((log) => (
              <tr key={log.id} className="border-b last:border-0">
                <td className="px-4 py-3 text-muted-foreground">{formatDate(log.createdAt, language, t("notAvailable"))}</td>
                <td className="px-4 py-3 font-medium">{log.customerName ?? log.customer?.name ?? log.customerId ?? t("notSet")}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {log.integrationName ?? log.integration?.name ?? log.integrationId ?? t("allIntegrations")}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={log.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">{log.errorMessage ?? log.message ?? t("noMessage")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
