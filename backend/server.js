import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Monster from "./models/Monster.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✔ MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

app.get("/monsters", async (req, res) => {
  const monsters = await Monster.find();
  res.json(monsters);
});

app.listen(process.env.PORT, () => {
  console.log(`✔ Server running on port ${process.env.PORT}`);
});
