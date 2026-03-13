import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/db.js";
import { User } from "../models/User.js";
import { Listing } from "../models/Listing.js";
import { Payment } from "../models/Payment.js";
import { Conversation } from "../models/Conversation.js";
import { Message } from "../models/Message.js";

const shouldFresh = process.argv.includes("--fresh");

async function run() {
  await connectDatabase();

  if (shouldFresh) {
    await Promise.all([
      Message.deleteMany({}),
      Conversation.deleteMany({}),
      Payment.deleteMany({}),
      Listing.deleteMany({}),
      User.deleteMany({})
    ]);
  }

  const adminEmail = "admin@propertymarket.app";
  const adminPassHash = await bcrypt.hash("admin1234", 10);

  const admin = await User.findOneAndUpdate(
    { email: adminEmail },
    {
      name: "Platform Admin",
      email: adminEmail,
      phone: "+10000000001",
      role: "admin",
      passwordHash: adminPassHash,
      isBlocked: false,
      emailVerified: true,
      phoneVerified: true
    },
    { upsert: true, new: true }
  );

  const userEmail = "user@propertymarket.app";
  const userPassHash = await bcrypt.hash("user1234", 10);

  const user = await User.findOneAndUpdate(
    { email: userEmail },
    {
      name: "Seed User",
      email: userEmail,
      phone: "+10000000002",
      role: "user",
      passwordHash: userPassHash,
      isBlocked: false,
      emailVerified: true,
      phoneVerified: false
    },
    { upsert: true, new: true }
  );

  const listing = await Listing.findOneAndUpdate(
    { title: "Seed Apartment Listing", owner: user._id },
    {
      title: "Seed Apartment Listing",
      description: "Well-furnished 2 bedroom apartment in city center",
      price: 1800,
      currency: "USD",
      listingType: "property",
      category: "apartments",
      purpose: "rent",
      status: "active",
      location: "Downtown",
      imageUrls: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"],
      contactName: user.name,
      contactPhone: user.phone,
      owner: user._id
    },
    { upsert: true, new: true }
  );

  console.log("Seeding complete");
  console.log("Admin login:", { email: admin.email, password: "admin1234" });
  console.log("User login:", { email: user.email, password: "user1234" });
  console.log("Sample listing:", listing._id.toString());
  process.exit(0);
}

run().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
