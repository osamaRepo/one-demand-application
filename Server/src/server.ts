import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import sequelize from "./config/db";

import "./modules/roles/role.model";
import "./modules/users/user.model";
import "./modules/services/service.model";
import "./modules/bookings/booking.model";


const PORT = process.env.PORT;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


const start = async () => {
  try {

    console.log("SYNCING DATABASE...");

    await sequelize.sync(); 

    console.log("📦 Database synced successfully");

    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
};

start();