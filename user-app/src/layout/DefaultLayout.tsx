import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}