import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    payer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    listing: { type: mongoose.Schema.Types.ObjectId, ref: "Listing", required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    provider: { type: String, default: "stripe_mock" },
    providerReference: { type: String, required: true },
    status: { type: String, enum: ["pending", "completed", "failed", "refunded"], default: "pending" },
    metadata: { type: mongoose.Schema.Types.Mixed }
  },
  { timestamps: true }
);

export const Payment = mongoose.model("Payment", paymentSchema);
