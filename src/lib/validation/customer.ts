import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, "Name must have at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().max(40, "Phone is too long").optional().or(z.literal("")),
  document: z.string().max(80, "Document is too long").optional().or(z.literal("")),
  companyName: z.string().max(120, "Company name is too long").optional().or(z.literal("")),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
