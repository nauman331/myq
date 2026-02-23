import dotenv from "dotenv";
dotenv.config();
import express, { type Express } from "express";
const app: Express = express();
const PORT = Number(process.env.PORT);
const HOST = "0.0.0.0";
import { connectDB } from "./src/config/connectDB.ts";
import authRoutes from "./src/routes/user.routes.ts";

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/v1/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ msg: "Routes Working Perfectly" });
});

app.listen(PORT, HOST, async () => {
  await connectDB();
  console.log(`Server is running at http://${HOST}:${PORT}`);
});
