import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes";
import serviceRoutes from "./modules/services/service.routes";
import bookingRoutes from "./modules/bookings/booking.routes";


const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

export default app;