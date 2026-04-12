import { CustomerForm } from "@/components/customers/customer-form";

export default function NewCustomerPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Create customer</h2>
        <p className="text-sm text-muted-foreground">Add a customer that can be synchronized with configured integrations.</p>
      </div>
      <CustomerForm />
    </div>
  );
}
