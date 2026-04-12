import Link from "next/link";

import { CustomersTable } from "@/components/customers/customers-table";
import { Button } from "@/components/ui/button";

export default function CustomersPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Customers</h2>
          <p className="text-sm text-muted-foreground">Manage customer records and launch sync jobs.</p>
        </div>
        <Button asChild>
          <Link href="/customers/new">Create customer</Link>
        </Button>
      </div>
      <CustomersTable />
    </div>
  );
}
