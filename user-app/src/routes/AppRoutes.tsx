import { Routes, Route } from "react-router-dom";

// import Login from "../pages/Login";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Home from "../pages/user/Home";
import MyBookings from "../pages/user/Mybookings";

import AppLayout from "../layout/Applayout";
import ProviderLayout from "../layout/ProviderLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoutes";
import ProviderDashboard from "../pages/provider/ProviderDashboard";


export default function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* PRIVATE ROUTES (WITH LAYOUT) */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/bookings" element={<MyBookings />} />
       
      </Route>


      <Route path="/provider" element={<ProviderLayout />}>
        <Route index element={<ProviderDashboard />} />
      </Route>

   

    </Routes>
  );
}