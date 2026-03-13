import { User } from "../models/User.js";
import { Listing } from "../models/Listing.js";
import { Payment } from "../models/Payment.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

export const getDashboard = asyncHandler(async (_req, res) => {
  const [users, listings, payments, pendingListings] = await Promise.all([
    User.countDocuments(),
    Listing.countDocuments(),
    Payment.countDocuments(),
    Listing.countDocuments({ status: "pending" })
  ]);

  res.json({
    users,
    listings,
    payments,
    pendingListings
  });
});

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select("-passwordHash").sort({ createdAt: -1 });
  res.json(users);
});

export const blockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.isBlocked = true;
  await user.save();
  res.json({ message: "User blocked" });
});

export const unblockUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.isBlocked = false;
  await user.save();
  res.json({ message: "User unblocked" });
});

export const listAllPayments = asyncHandler(async (_req, res) => {
  const payments = await Payment.find()
    .populate("payer", "name email")
    .populate("listing", "title price currency")
    .sort({ createdAt: -1 });

  res.json(payments);
});

export const listAdminListings = asyncHandler(async (req, res) => {
  const status = req.query.status;
  const filter = status ? { status } : {};

  const listings = await Listing.find(filter).populate("owner", "name email phone").sort({ createdAt: -1 });
  res.json(listings);
});

export const approveListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.listingId);
  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  listing.status = "active";
  await listing.save();
  res.json({ message: "Listing approved", listing });
});

export const rejectListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.listingId);
  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  listing.status = "rejected";
  await listing.save();
  res.json({ message: "Listing rejected", listing });
});
