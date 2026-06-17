import { z } from "zod";

export const checkoutItemSchema = z.object({
   patternId: z.string().min(1),
   quantity: z.number().int().min(1).max(10),
});

export const checkoutSchema = z.object({
   email: z.string().email(),
   items: z.array(checkoutItemSchema).min(1),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
