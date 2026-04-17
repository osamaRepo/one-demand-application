import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();



    const handleLogout = () => {
    localStorage.removeItem("token"); // remove login token
    localStorage.removeItem("role"); // remove role info  
    navigate("/login"); // redirect to login page
    };

  return (
    <div style={{ width: "220px", background: "#111827", color: "white", padding: "20px" }}>
      
      <h2>ODSB</h2>

      <button onClick={() => navigate("/")}>Home</button>
      <button onClick={() => navigate("/bookings")}>Bookings</button>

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