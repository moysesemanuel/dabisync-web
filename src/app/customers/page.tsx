"use client";

import Link from "next/link";

import { CustomersTable } from "@/components/customers/customers-table";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export default function CustomersPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{t("customers")}</h2>
          <p className="text-sm text-muted-foreground">{t("customersDescription")}</p>
        </div>
        <Button asChild>
          <Link href="/customers/new">{t("createCustomer")}</Link>
        </Button>
      </div>
      <CustomersTable />
    </div>
  );
}
