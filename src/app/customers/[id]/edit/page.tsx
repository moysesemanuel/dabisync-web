"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { CustomerForm } from "@/components/customers/customer-form";
import { ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n";

export default function EditCustomerPage() {
  const { t } = useI18n();
  const params = useParams<{ id: string }>();
  const query = useQuery({
    queryKey: ["customers", params.id],
    queryFn: () => api.getCustomer(params.id),
  });

  if (query.isLoading) return <LoadingState label={t("loadingCustomer")} />;
  if (query.isError || !query.data) return <ErrorState message={t("couldNotLoadCustomer")} onRetry={() => query.refetch()} />;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("editCustomer")}</h2>
        <p className="text-sm text-muted-foreground">{t("editCustomerDescription")}</p>
      </div>
      <CustomerForm customer={query.data} />
    </div>
  );
}
