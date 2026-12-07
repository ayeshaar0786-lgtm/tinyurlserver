import mongoose from "mongoose";

export const ConnectMongoDb = async () => {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it to .env or the hosting variables.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log("DB connected");
  return mongoose.connection;
};