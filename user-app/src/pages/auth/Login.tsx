import { useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post("/auth/login", {
        email,
        password,
      });

      // save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.roleId);

      alert("Login successful");

      if (res.data.user.roleId === 2) {
        navigate("/provider");
      } else if (res.data.user.roleId === 3) {
        navigate("/admin");
      } else {
        navigate("/");
}

      // redirect to home
      // navigate("/");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

return (
  <div
    style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f4f6f8",
    }}
  >
    <div
      style={{
        width: "350px",
        padding: "25px",
        borderRadius: "12px",
        background: "white",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Login
      </h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            outline: "none",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            background: "#4f46e5",
            color: "white",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
        <div style={{ marginTop: "15px", textAlign: "center" }}>
  <p style={{ marginBottom: "10px", fontSize: "14px", color: "#666" }}>
    Don’t have an account?
  </p>

    <button
        type="button"
        onClick={() => navigate("/register")}
        style={{
        width: "100%",
        padding: "12px",
        borderRadius: "8px",
        background: "#10b981",
        color: "white",
        fontWeight: "bold",
        border: "none",
        cursor: "pointer",
        }}
    >
        Create Account
    </button>
    </div>
      </form>
    </div>
  </div>
);
}