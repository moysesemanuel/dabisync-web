"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshCw, Trash2 } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";
import type { Customer } from "@/lib/api/types";
import { useI18n } from "@/lib/i18n";

export function CustomersTable() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["customers"], queryFn: api.listCustomers });

  const deleteMutation = useMutation({
    mutationFn: api.deleteCustomer,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["customers"] }),
  });

  const syncMutation = useMutation({
    mutationFn: api.syncCustomer,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sync-statuses"] }),
  });

  if (query.isLoading) return <LoadingState label={t("loadingCustomers")} />;
  if (query.isError) return <ErrorState message={t("couldNotLoadCustomers")} onRetry={() => query.refetch()} />;
  if (!query.data?.length) return <EmptyState title={t("noCustomers")} message={t("noCustomersMessage")} />;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b bg-secondary text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">{t("customers")}</th>
              <th className="px-4 py-3 font-medium">{t("email")}</th>
              <th className="px-4 py-3 font-medium">{t("companyName")}</th>
              <th className="px-4 py-3 font-medium">{t("documentLabel")}</th>
              <th className="px-4 py-3 font-medium">{t("status")}</th>
              <th className="px-4 py-3 text-right font-medium">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {query.data.map((customer: Customer) => (
              <tr key={customer.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{customer.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{customer.email ?? t("notSet")}</td>
                <td className="px-4 py-3 text-muted-foreground">{customer.companyName ?? t("notSet")}</td>
                <td className="px-4 py-3 text-muted-foreground">{customer.document ?? t("notSet")}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={customer.deletedAt ? "DELETED" : customer.status ?? "ACTIVE"} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button size="sm" variant="outline" onClick={() => syncMutation.mutate(customer.id)} disabled={syncMutation.isPending}>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      {t("syncAll")}
                    </Button>
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/customers/${customer.id}/edit`}>{t("edit")}</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteMutation.mutate(customer.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
