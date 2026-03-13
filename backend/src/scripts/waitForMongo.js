import mongoose from "mongoose";

const uri = process.env.MONGODB_URI || "mongodb://mongodb:27017/propertymarket";
const retries = Number(process.env.DB_CONNECT_RETRIES || 20);
const delayMs = Number(process.env.DB_CONNECT_DELAY_MS || 2000);

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForMongo() {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await mongoose.connect(uri);
      await mongoose.disconnect();
      console.log("MongoDB is reachable");
      process.exit(0);
    } catch (error) {
      console.log(`MongoDB not ready (attempt ${attempt}/${retries})`);
      if (attempt === retries) {
        console.error("MongoDB did not become ready in time");
        process.exit(1);
      }
      await sleep(delayMs);
    }
  }
}

waitForMongo();
