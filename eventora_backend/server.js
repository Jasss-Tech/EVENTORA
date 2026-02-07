import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import logRoutes from "./routes/logs.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import societyRoutes from "./routes/societies.js";
import eventRoutes from "./routes/event.routes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/societies", societyRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/logs", logRoutes);

const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
  res.send("🚀 Eventora Backend is running successfully!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
