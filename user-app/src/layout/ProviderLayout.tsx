import { Outlet, useNavigate } from "react-router-dom";

export default function ProviderLayout() {

    const navigate = useNavigate();
    const handleLogout = () => {
    localStorage.removeItem("token"); // remove login token
    localStorage.removeItem("role"); // remove role info  
    navigate("/login"); // redirect to login page
    };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      <div style={{ width: "220px", background: "#111827", color: "white", padding: "20px" }}>
        <h2>Provider Panel</h2>
      </div>

      <div style={{ flex: 1, padding: "20px", background: "#f4f6f8" }}>
        <Outlet />
      </div>

              <button
        onClick={handleLogout}
        style={{
            marginTop: "auto",
            background: "red",
            color: "white",
            padding: "10px",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
        }}
        >
        Logout
        </button>

    </div>
  );
}