import { Payment } from "../models/Payment.js";
import { Listing } from "../models/Listing.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

function mockProviderReference() {
  return `pay_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

export const createPayment = asyncHandler(async (req, res) => {
  const { listingId, amount, currency } = req.validated.body;

  const listing = await Listing.findById(listingId);
  if (!listing) {
    throw new ApiError(404, "Listing not found");
  }

  const payment = await Payment.create({
    payer: req.user._id,
    listing: listing._id,
    amount,
    currency,
    providerReference: mockProviderReference(),
    status: "pending"
  });

  res.status(201).json(payment);
});

export const completePayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findById(req.params.id);

  if (!payment) {
    throw new ApiError(404, "Payment not found");
  }

  if (payment.payer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not allowed to complete this payment");
  }

  payment.status = "completed";
  await payment.save();

  res.json(payment);
});

export const listMyPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ payer: req.user._id }).populate("listing", "title price currency").sort({ createdAt: -1 });
  res.json(payments);
});
