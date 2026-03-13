import { Router } from "express";
import {
  approveListing,
  blockUser,
  getDashboard,
  listAdminListings,
  listAllPayments,
  listUsers,
  rejectListing,
  unblockUser
} from "../controllers/adminController.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));
adminRouter.get("/dashboard", getDashboard);
adminRouter.get("/users", listUsers);
adminRouter.post("/users/:userId/block", blockUser);
adminRouter.post("/users/:userId/unblock", unblockUser);
adminRouter.get("/payments", listAllPayments);
adminRouter.get("/listings", listAdminListings);
adminRouter.post("/listings/:listingId/approve", approveListing);
adminRouter.post("/listings/:listingId/reject", rejectListing);
