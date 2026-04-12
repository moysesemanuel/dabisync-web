"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n";

function formatDate(value: string | null | undefined, language: "en" | "pt", fallback: string) {
  if (!value) return fallback;
  return new Intl.DateTimeFormat(language === "pt" ? "pt-BR" : "en", { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(value),
  );
}

export function SyncStatusPanel() {
  const { language, t } = useI18n();
  const [customerId, setCustomerId] = useState("");
  const queryClient = useQueryClient();
  const customers = useQuery({ queryKey: ["customers"], queryFn: api.listCustomers });
  const integrations = useQuery({ queryKey: ["integrations"], queryFn: api.listIntegrations });
  const statuses = useQuery({
    queryKey: ["sync-statuses", customerId],
    queryFn: () => (customerId ? api.listSyncStatuses(customerId) : api.listAllSyncStatuses(customers.data ?? [])),
    enabled: customers.isSuccess,
  });

  const selectedCustomer = useMemo(
    () => customers.data?.find((customer) => customer.id === customerId),
    [customers.data, customerId],
  );

  const invalidateSyncData = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["sync-statuses"] }),
      queryClient.invalidateQueries({ queryKey: ["integration-logs"] }),
      queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] }),
    ]);
  };

  const syncCustomer = useMutation({
    mutationFn: api.syncCustomer,
    onSuccess: invalidateSyncData,
  });

  const syncIntegration = useMutation({
    mutationFn: ({ selectedCustomerId, integrationId }: { selectedCustomerId: string; integrationId: string }) =>
      api.syncCustomerIntegration(selectedCustomerId, integrationId),
    onSuccess: invalidateSyncData,
  });

  const reprocess = useMutation({
    mutationFn: async (status: "PENDING" | "FAILED") => {
      const matchingStatuses = statuses.data?.filter((item) => item.status === status) ?? [];
      await Promise.all(matchingStatuses.map((item) => api.reprocessSyncStatus(item.id)));
    },
    onSuccess: invalidateSyncData,
  });

  if (customers.isLoading || integrations.isLoading || statuses.isLoading) return <LoadingState label={t("loadingSync")} />;
  if (customers.isError || integrations.isError || statuses.isError) {
    return <ErrorState message={t("couldNotLoadSync")} onRetry={() => statuses.refetch()} />;
  }

  return (
    <div className="space-y-5">
      <div className="rounded-lg border bg-white p-5">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="space-y-2">
            <label htmlFor="customer" className="text-sm font-medium">
              {t("customers")}
            </label>
            <select
              id="customer"
              value={customerId}
              onChange={(event) => setCustomerId(event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">{t("allCustomers")}</option>
              {customers.data?.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => customerId && syncCustomer.mutate(customerId)} disabled={!customerId || syncCustomer.isPending}>
              <RefreshCw className="mr-2 h-4 w-4" />
              {t("syncCustomer")}
            </Button>
            <Button variant="outline" onClick={() => reprocess.mutate("FAILED")} disabled={reprocess.isPending}>
              <RotateCcw className="mr-2 h-4 w-4" />
              {t("reprocessFailed")}
            </Button>
            <Button variant="outline" onClick={() => reprocess.mutate("PENDING")} disabled={reprocess.isPending}>
              {t("reprocessPending")}
            </Button>
          </div>
        </div>
        {selectedCustomer ? (
          <p className="mt-3 text-sm text-muted-foreground">
            {t("selectedCustomer")}: {selectedCustomer.name}
          </p>
        ) : null}
      </div>

      {customerId ? (
        <div className="rounded-lg border bg-white p-5">
          <h3 className="text-base font-semibold">{t("syncOneIntegration")}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {integrations.data?.map((integration) => (
              <Button
                key={integration.id}
                variant="secondary"
                size="sm"
                disabled={syncIntegration.isPending}
                onClick={() => syncIntegration.mutate({ selectedCustomerId: customerId, integrationId: integration.id })}
              >
                {integration.name}
              </Button>
            ))}
          </div>
        </div>
      ) : null}

      {!statuses.data?.length ? (
        <EmptyState title={t("noSyncStatuses")} message={t("noSyncStatusesMessage")} />
      ) : (
        <div className="overflow-hidden rounded-lg border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b bg-secondary text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">{t("customers")}</th>
                  <th className="px-4 py-3 font-medium">{t("integration")}</th>
                  <th className="px-4 py-3 font-medium">{t("status")}</th>
                  <th className="px-4 py-3 font-medium">{t("lastSynced")}</th>
                  <th className="px-4 py-3 font-medium">{t("error")}</th>
                </tr>
              </thead>
              <tbody>
                {statuses.data.map((status) => (
                  <tr key={status.id} className="border-b last:border-0">
                    <td className="px-4 py-3 font-medium">{status.customerName ?? status.customer?.name ?? status.customerId}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {status.integrationName ?? status.integration?.name ?? status.integrationId ?? t("allIntegrations")}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={status.status} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(status.lastSyncedAt, language, t("never"))}</td>
                    <td className="px-4 py-3 text-muted-foreground">{status.errorMessage ?? status.lastError ?? t("none")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
