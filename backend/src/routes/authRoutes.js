import { Router } from "express";
import { login, me, register, requestEmailOtp, verifyEmailOtp } from "../controllers/authController.js";
import { requireAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
	loginSchema,
	registerSchema,
	requestEmailOtpSchema,
	verifyEmailOtpSchema
} from "../validators/authValidator.js";

export const authRouter = Router();

authRouter.post("/register", validate(registerSchema), register);
authRouter.post("/login", validate(loginSchema), login);
authRouter.post("/request-email-otp", validate(requestEmailOtpSchema), requestEmailOtp);
authRouter.post("/verify-email-otp", validate(verifyEmailOtpSchema), verifyEmailOtp);
authRouter.get("/me", requireAuth, me);
