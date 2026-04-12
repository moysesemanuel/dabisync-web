"use client";

import { useQuery } from "@tanstack/react-query";

import { StatusBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n";

export function IntegrationsTable() {
  const { t } = useI18n();
  const query = useQuery({ queryKey: ["integrations"], queryFn: api.listIntegrations });

  if (query.isLoading) return <LoadingState label={t("loadingIntegrations")} />;
  if (query.isError) return <ErrorState message={t("couldNotLoadIntegrations")} onRetry={() => query.refetch()} />;
  if (!query.data?.length) return <EmptyState title={t("noIntegrations")} message={t("noIntegrationsMessage")} />;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-secondary text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">{t("name")}</th>
              <th className="px-4 py-3 font-medium">{t("type")}</th>
              <th className="px-4 py-3 font-medium">{t("provider")}</th>
              <th className="px-4 py-3 font-medium">{t("status")}</th>
            </tr>
          </thead>
          <tbody>
            {query.data.map((integration) => (
              <tr key={integration.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{integration.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{integration.type ?? t("notSet")}</td>
                <td className="px-4 py-3 text-muted-foreground">{integration.provider ?? t("notSet")}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={integration.status ?? "ACTIVE"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
