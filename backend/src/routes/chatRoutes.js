import { Router } from "express";
import {
  listConversations,
  listMessages,
  sendMessage,
  startConversation
} from "../controllers/chatController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { sendMessageSchema, startConversationSchema } from "../validators/chatValidator.js";

export const chatRouter = Router();

chatRouter.use(requireAuth);
chatRouter.get("/conversations", listConversations);
chatRouter.post("/conversations", validate(startConversationSchema), startConversation);
chatRouter.get("/conversations/:conversationId/messages", listMessages);
chatRouter.post("/conversations/:conversationId/messages", validate(sendMessageSchema), sendMessage);
