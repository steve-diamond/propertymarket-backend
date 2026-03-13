import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "USD" },
    listingType: { type: String, enum: ["property", "used_item"], required: true },
    category: {
      type: String,
      enum: [
        "houses",
        "land",
        "apartments",
        "shops_offices",
        "furniture",
        "electronics",
        "appliances"
      ],
      required: true
    },
    purpose: { type: String, enum: ["sale", "rent", "lease"], required: true },
    status: {
      type: String,
      enum: ["pending", "active", "rejected", "sold", "rented", "leased", "archived"],
      default: "pending"
    },
    location: { type: String, required: true },
    rooms: { type: Number, min: 0 },
    imageUrls: [{ type: String }],
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

listingSchema.index({ title: "text", description: "text", location: "text" });

export const Listing = mongoose.model("Listing", listingSchema);
