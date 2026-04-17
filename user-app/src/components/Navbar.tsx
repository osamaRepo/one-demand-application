import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <div>
        <Link to="/">Home</Link> |{" "}
        <Link to="/bookings">My Bookings</Link>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}