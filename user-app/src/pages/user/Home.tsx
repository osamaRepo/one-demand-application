import { useEffect, useState } from "react";
import axios from "../../api/axios";

type Service = {
  id: number;
  name: string;
  description: string;
  price: number;
};

type Booking = {
  id: number;
  serviceId: number;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  date: string;
};

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  // ---------------- SERVICES ----------------
  const fetchServices = async () => {
    try {
      const res = await axios.get("/services");
      setServices(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- BOOKINGS ----------------
  const fetchMyBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/bookings/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMyBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    fetchServices();
    fetchMyBookings();
  }, []);

  // ---------------- BOOK SERVICE ----------------
  const handleBook = async (serviceId: number) => {
    try {
      setLoadingId(serviceId);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "/bookings",
        {
          serviceId,
          date: new Date(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // add new booking to state
      setMyBookings((prev) => [...prev, res.data.data]);

    } catch (error) {
      console.log(error);
      alert("Booking failed");
    } finally {
      setLoadingId(null);
    }
  };

  // ---------------- GET BOOKING FOR SERVICE ----------------
  const getBooking = (serviceId: number) => {
    return myBookings.find((b) => b.serviceId === serviceId);
  };

  // ---------------- UI ----------------
  return (
    <div>
      <h1 style={{ marginBottom: "20px" }}>Available Services</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {services.map((s) => {
          const booking = getBooking(s.id);

          return (
            <div
              key={s.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              }}
            >
              <h3>{s.name}</h3>

              <p style={{ color: "#666", fontSize: "14px" }}>
                {s.description}
              </p>

              <p style={{ fontWeight: "bold", marginTop: "10px" }}>
                💰 {s.price}
              </p>

              <button
                onClick={() => handleBook(s.id)}
                disabled={
                  loadingId === s.id ||
                  (booking && booking.status !== "REJECTED")
                }
                style={{
                  marginTop: "15px",
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  background:
                    booking?.status === "ACCEPTED"
                      ? "#16a34a"
                      : booking?.status === "PENDING"
                      ? "#f59e0b"
                      : booking?.status === "REJECTED"
                      ? "#ef4444"
                      : "#10b981",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {loadingId === s.id
                  ? "Booking..."
                  : booking
                  ? booking.status === "PENDING"
                    ? "Pending ⏳"
                    : booking.status === "ACCEPTED"
                    ? "Accepted ✅"
                    : "Rejected ❌ (Rebook)"
                  : "Book Now"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}