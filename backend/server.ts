import dotenv from "dotenv";
dotenv.config();
import express, { type Express } from "express";
const app: Express = express();
const PORT = Number(process.env.PORT);
import { connectDB } from "./src/config/connectDB.ts";
import authRoutes from "./src/routes/user.routes.ts";
import heygenRoutes from "./src/routes/heygen.routes.ts";

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/heygen", heygenRoutes);

app.get("/", (req, res) => {
  res.json({ msg: "Routes Working Perfectly" });
});

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running at http://localhost:${PORT}`);
});
