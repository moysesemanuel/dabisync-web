"use client";

import { useQuery } from "@tanstack/react-query";

import { StatusBadge } from "@/components/ui/badge";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";

export function IntegrationsTable() {
  const query = useQuery({ queryKey: ["integrations"], queryFn: api.listIntegrations });

  if (query.isLoading) return <LoadingState label="Loading integrations..." />;
  if (query.isError) return <ErrorState message="Could not load integrations." onRetry={() => query.refetch()} />;
  if (!query.data?.length) return <EmptyState title="No integrations found" message="Create integrations in the API to make them available here." />;

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-secondary text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Provider</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {query.data.map((integration) => (
              <tr key={integration.id} className="border-b last:border-0">
                <td className="px-4 py-3 font-medium">{integration.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{integration.type ?? "Not set"}</td>
                <td className="px-4 py-3 text-muted-foreground">{integration.provider ?? "Not set"}</td>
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
