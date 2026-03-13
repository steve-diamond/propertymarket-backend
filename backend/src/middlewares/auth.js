import { User } from "../models/User.js";
import { verifyToken } from "../services/jwtService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new ApiError(401, "Unauthorized");
  }

  const payload = verifyToken(token);
  const user = await User.findById(payload.sub).select("-passwordHash");

  if (!user) {
    throw new ApiError(401, "Invalid token");
  }

  if (user.isBlocked) {
    throw new ApiError(403, "User is blocked");
  }

  req.user = user;
  next();
});

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new ApiError(403, "Forbidden");
    }
    next();
  };
}
