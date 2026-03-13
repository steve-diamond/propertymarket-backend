import bcrypt from "bcryptjs";
import crypto from "crypto";
import { User } from "../models/User.js";
import { signToken } from "../services/jwtService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.validated.body;

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    throw new ApiError(409, "Email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, passwordHash });

  const token = signToken({ sub: user._id.toString(), role: user.role });

  res.status(201).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new ApiError(401, "Invalid credentials");
  }

  const token = signToken({ sub: user._id.toString(), role: user.role });

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt
    }
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
    phone: req.user.phone,
    emailVerified: req.user.emailVerified,
    phoneVerified: req.user.phoneVerified,
    createdAt: req.user.createdAt
  });
});

export const requestEmailOtp = asyncHandler(async (req, res) => {
  const { email } = req.validated.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const otp = crypto.randomInt(100000, 1000000).toString();
  user.emailOtpCode = otp;
  user.emailOtpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  res.json({
    message: "Verification OTP generated",
    expiresInSeconds: 600,
    otp
  });
});

export const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.validated.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (!user.emailOtpCode || !user.emailOtpExpiresAt || user.emailOtpExpiresAt.getTime() < Date.now()) {
    throw new ApiError(400, "OTP is expired or not requested");
  }

  if (user.emailOtpCode !== otp) {
    throw new ApiError(400, "Invalid OTP code");
  }

  user.emailVerified = true;
  user.emailOtpCode = undefined;
  user.emailOtpExpiresAt = undefined;
  await user.save();

  res.json({ message: "Email verified successfully" });
});
