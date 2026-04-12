"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api/client";
import type { Customer } from "@/lib/api/types";
import { customerSchema, type CustomerFormValues } from "@/lib/validation/customer";

export function CustomerForm({ customer }: { customer?: Customer }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: customer?.name ?? "",
      email: customer?.email ?? "",
      externalId: customer?.externalId ?? "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: CustomerFormValues) => {
      const payload = {
        name: values.name,
        email: values.email || undefined,
        externalId: values.externalId || undefined,
      };
      return customer ? api.updateCustomer(customer.id, payload) : api.createCustomer(payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["customers"] });
      router.push("/customers");
      router.refresh();
    },
  });

  return (
    <form className="max-w-2xl space-y-5 rounded-lg border bg-white p-6" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Acme Corporation" {...form.register("name")} />
        {form.formState.errors.name ? <p className="text-sm text-red-700">{form.formState.errors.name.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="ops@acme.com" {...form.register("email")} />
        {form.formState.errors.email ? <p className="text-sm text-red-700">{form.formState.errors.email.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="externalId">External ID</Label>
        <Input id="externalId" placeholder="crm_001" {...form.register("externalId")} />
        {form.formState.errors.externalId ? <p className="text-sm text-red-700">{form.formState.errors.externalId.message}</p> : null}
      </div>

      {mutation.isError ? <p className="text-sm text-red-700">Could not save the customer. Check the API and try again.</p> : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Saving..." : customer ? "Save changes" : "Create customer"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/customers")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
