import { SyncStatusPanel } from "@/components/sync/sync-status-panel";

export default function SyncPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Sync status</h2>
        <p className="text-sm text-muted-foreground">Track customer sync jobs and reprocess pending or failed records.</p>
      </div>
      <SyncStatusPanel />
    </div>
  );
}
