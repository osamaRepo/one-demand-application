import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";

export default function AppLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT CONTENT AREA */}
      <div style={{ flex: 1, padding: "20px", background: "#f4f6f8" }}>
        <Outlet />
      </div>

    </div>
  );
}