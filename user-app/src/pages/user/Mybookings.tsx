import { useEffect, useState } from "react";
import axios from "../../api/axios";

type Booking = {
  id: number;
  serviceId: number;
  date: string;
  status: string;
};

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/bookings/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Bookings</h1>

      {bookings.map((b) => (
        <div
          key={b.id}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            padding: "10px",
          }}
        >
          <p>Service ID: {b.serviceId}</p>
          <p>Date: {new Date(b.date).toLocaleDateString()}</p>
          <p>Status: {b.status}</p>
        </div>
      ))}
    </div>
  );
}