"use client";

import { CustomerForm } from "@/components/customers/customer-form";
import { useI18n } from "@/lib/i18n";

export default function NewCustomerPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("createCustomer")}</h2>
        <p className="text-sm text-muted-foreground">{t("createCustomerDescription")}</p>
      </div>
      <CustomerForm />
    </div>
  );
}
