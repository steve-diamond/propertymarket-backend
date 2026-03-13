import { Router } from "express";
import { completePayment, createPayment, listMyPayments } from "../controllers/paymentController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { createPaymentSchema } from "../validators/paymentValidator.js";

export const paymentRouter = Router();

paymentRouter.use(requireAuth);
paymentRouter.get("/mine", listMyPayments);
paymentRouter.post("/", validate(createPaymentSchema), createPayment);
paymentRouter.post("/:id/complete", completePayment);
