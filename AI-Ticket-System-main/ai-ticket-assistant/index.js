import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { serve } from "inngest/express";

import userRoutes from "./routes/user.js";
import ticketRoutes from "./routes/ticket.js";

import { inngest } from "./inngest/client.js";
import { onUserSignup } from "./inngest/functions/on-signup.js";
import { onTicketCreated } from "./inngest/functions/on-ticket-create.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

/* ===================== MIDDLEWARE ===================== */
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());

/* ===================== TEST ROUTE ===================== */
app.get("/", (req, res) => {
  res.send("Backend is alive");
});

/* ===================== ROUTES ===================== */
app.use("/api/auth", userRoutes);
app.use("/api/tickets", ticketRoutes);

/* ===================== INNGEST ===================== */
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [onUserSignup, onTicketCreated],
  })
);

/* ===================== DATABASE + SERVER ===================== */
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });
