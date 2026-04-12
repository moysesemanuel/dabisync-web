"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { CustomerForm } from "@/components/customers/customer-form";
import { ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";

export default function EditCustomerPage() {
  const params = useParams<{ id: string }>();
  const query = useQuery({
    queryKey: ["customers", params.id],
    queryFn: () => api.getCustomer(params.id),
  });

  if (query.isLoading) return <LoadingState label="Loading customer..." />;
  if (query.isError || !query.data) return <ErrorState message="Could not load this customer." onRetry={() => query.refetch()} />;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Edit customer</h2>
        <p className="text-sm text-muted-foreground">Update customer identity fields used during sync.</p>
      </div>
      <CustomerForm customer={query.data} />
    </div>
  );
}
