import { z } from "zod";

export const createPaymentSchema = z.object({
  body: z.object({
    listingId: z.string().min(1),
    amount: z.number().positive(),
    currency: z.string().default("USD")
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
