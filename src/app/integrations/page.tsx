import { IntegrationsTable } from "@/components/integrations/integrations-table";

export default function IntegrationsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Integrations</h2>
        <p className="text-sm text-muted-foreground">Review the integration endpoints configured in the backend.</p>
      </div>
      <IntegrationsTable />
    </div>
  );
}
