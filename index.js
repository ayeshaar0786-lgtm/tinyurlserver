import "dotenv/config";
import express from "express";
import cors from "cors";
import { ConnectMongoDb } from "./Utils/mongodb.js";
import URLRoute from "./Routes/urls.js";

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TinyURL server is running");
});

app.use("/", URLRoute);

async function start() {
  try {
    // Server starts only after the database is connected
    await ConnectMongoDb();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

start();