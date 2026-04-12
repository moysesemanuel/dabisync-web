"use client";

import { useQuery } from "@tanstack/react-query";
import { Activity, Building2, CheckCircle2, Clock3, Network, XCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api, getApiBaseUrl, getErrorMessage } from "@/lib/api/client";

const cards = [
  { key: "customers", label: "Customers", icon: Building2 },
  { key: "integrations", label: "Integrations", icon: Network },
  { key: "pending", label: "Pending", icon: Clock3 },
  { key: "success", label: "Successful", icon: CheckCircle2 },
  { key: "failed", label: "Failed", icon: XCircle },
] as const;

export function DashboardOverview() {
  const query = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: async () => {
      const [customers, integrations] = await Promise.all([
        api.listCustomers(),
        api.listIntegrations(),
      ]);
      const statuses = await api.listAllSyncStatuses(customers);

      return {
        customers: customers.length,
        integrations: integrations.length,
        pending: statuses.filter((item) => item.status === "PENDING").length,
        success: statuses.filter((item) => item.status === "SUCCESS").length,
        failed: statuses.filter((item) => item.status === "FAILED").length,
      };
    },
  });

  if (query.isLoading) return <LoadingState label="Loading dashboard summary..." />;
  if (query.isError) {
    return (
      <ErrorState
        message="Could not load dashboard data."
        detail={`API: ${getApiBaseUrl()}. Error: ${getErrorMessage(query.error)}.`}
        onRetry={() => query.refetch()}
      />
    );
  }
  if (!query.data) return <EmptyState title="No data yet" message="Create customers and run sync operations to populate the dashboard." />;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.key}>
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{card.label}</CardTitle>
                <Icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">{query.data[card.key]}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="rounded-lg border bg-white p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Sync health</h2>
            <p className="text-sm text-muted-foreground">Current operational status across customers and integrations.</p>
          </div>
          <Activity className="h-6 w-6 text-primary" />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rounded-md border-l-4 border-yellow-400 bg-yellow-50 p-4">
            <p className="text-sm font-medium text-yellow-950">Pending</p>
            <p className="mt-2 text-2xl font-semibold">{query.data.pending}</p>
          </div>
          <div className="rounded-md border-l-4 border-emerald-500 bg-emerald-50 p-4">
            <p className="text-sm font-medium text-emerald-950">Success</p>
            <p className="mt-2 text-2xl font-semibold">{query.data.success}</p>
          </div>
          <div className="rounded-md border-l-4 border-red-500 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-950">Failed</p>
            <p className="mt-2 text-2xl font-semibold">{query.data.failed}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
