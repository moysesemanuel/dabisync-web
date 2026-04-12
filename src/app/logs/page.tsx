import { LogsTable } from "@/components/logs/logs-table";

export default function LogsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Integration logs</h2>
        <p className="text-sm text-muted-foreground">Inspect sync attempts, failures and operational events.</p>
      </div>
      <LogsTable />
    </div>
  );
}
