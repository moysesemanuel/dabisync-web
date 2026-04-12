"use client";

import { IntegrationsTable } from "@/components/integrations/integrations-table";
import { useI18n } from "@/lib/i18n";

export default function IntegrationsPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">{t("integrations")}</h2>
        <p className="text-sm text-muted-foreground">{t("integrationsDescription")}</p>
      </div>
      <IntegrationsTable />
    </div>
  );
}
