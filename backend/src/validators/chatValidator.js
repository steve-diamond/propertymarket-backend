import { z } from "zod";

export const startConversationSchema = z.object({
  body: z.object({
    listingId: z.string().min(1),
    recipientUserId: z.string().min(1)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const sendMessageSchema = z.object({
  body: z.object({
    text: z.string().min(1).max(2000)
  }),
  params: z.object({ conversationId: z.string().min(1) }),
  query: z.object({}).optional()
});
