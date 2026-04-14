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
import { useI18n } from "@/lib/i18n";
import { customerSchema, type CustomerFormValues } from "@/lib/validation/customer";

export function CustomerForm({ customer }: { customer?: Customer }) {
  const { t } = useI18n();
  const router = useRouter();
  const queryClient = useQueryClient();
  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: customer?.name ?? "",
      email: customer?.email ?? "",
      phone: customer?.phone ?? "",
      document: customer?.document ?? "",
      companyName: customer?.companyName ?? "",
    },
  });

  const mutation = useMutation({
    mutationFn: (values: CustomerFormValues) => {
      const payload = {
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
        document: values.document || undefined,
        companyName: values.companyName || undefined,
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
        <Label htmlFor="name">{t("name")}</Label>
        <Input id="name" placeholder="Acme Corporation" {...form.register("name")} />
        {form.formState.errors.name ? <p className="text-sm text-red-700">{form.formState.errors.name.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">{t("email")}</Label>
        <Input id="email" type="email" placeholder="ops@acme.com" {...form.register("email")} />
        {form.formState.errors.email ? <p className="text-sm text-red-700">{form.formState.errors.email.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">{t("phone")}</Label>
        <Input id="phone" placeholder="+1 415 555 0123" {...form.register("phone")} />
        {form.formState.errors.phone ? <p className="text-sm text-red-700">{form.formState.errors.phone.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="document">{t("documentLabel")}</Label>
        <Input id="document" placeholder="US-123456789" {...form.register("document")} />
        {form.formState.errors.document ? <p className="text-sm text-red-700">{form.formState.errors.document.message}</p> : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="companyName">{t("companyName")}</Label>
        <Input id="companyName" placeholder="Acme Inc." {...form.register("companyName")} />
        {form.formState.errors.companyName ? <p className="text-sm text-red-700">{form.formState.errors.companyName.message}</p> : null}
      </div>

      {mutation.isError ? <p className="text-sm text-red-700">{t("saveCustomerError")}</p> : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? t("saving") : customer ? t("saveChanges") : t("createCustomer")}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/customers")}>
          {t("cancel")}
        </Button>
      </div>
    </form>
  );
}
