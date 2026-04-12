import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, "Name must have at least 2 characters"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  externalId: z.string().max(80, "External ID is too long").optional().or(z.literal("")),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
