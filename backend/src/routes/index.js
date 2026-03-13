import { Router } from "express";
import { authRouter } from "./authRoutes.js";
import { listingRouter } from "./listingRoutes.js";
import { paymentRouter } from "./paymentRoutes.js";
import { chatRouter } from "./chatRoutes.js";
import { adminRouter } from "./adminRoutes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/listings", listingRouter);
apiRouter.use("/payments", paymentRouter);
apiRouter.use("/chat", chatRouter);
apiRouter.use("/admin", adminRouter);
