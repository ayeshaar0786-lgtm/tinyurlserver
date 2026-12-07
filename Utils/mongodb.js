import mongoose from "mongoose";

export async function ConnectMongoDb() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is not set. Add it to .env locally or to Railway Variables.");
  }

  await mongoose.connect(uri);
  console.log("MongoDB connected");
}