"use client";

import { useQuery } from "@tanstack/react-query";

import { StatusBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";

function formatDate(value?: string | null) {
  if (!value) return "Not available";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export function LogsTable() {
  const query = useQuery({ queryKey: ["integration-logs"], queryFn: api.listIntegrationLogs });

  if (query.isLoading) return <LoadingState label="Loading integration logs..." />;
  if (query.isError) return <ErrorState message="Could not load integration logs." onRetry={() => query.refetch()} />;
  if (!query.data?.length) return <EmptyState title="No logs yet" message="Sync activity will appear after jobs are processed." />;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b bg-secondary text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Integration</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Message</th>
            </tr>
          </thead>
          <tbody>
            {query.data.map((log) => (
              <tr key={log.id} className="border-b last:border-0">
                <td className="px-4 py-3 text-muted-foreground">{formatDate(log.createdAt)}</td>
                <td className="px-4 py-3 font-medium">{log.customerName ?? log.customer?.name ?? log.customerId ?? "Not set"}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {log.integrationName ?? log.integration?.name ?? log.integrationId ?? "All integrations"}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={log.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">{log.errorMessage ?? log.message ?? "No message"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
