import { useEffect, useState } from "react";
import axios from "../../api/axios";

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH BOOKINGS (SAFE)
  const fetchBookings = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.get("/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("BOOKINGS API:", res.data);

      // ✅ SAFE NORMALIZATION
      const data = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setBookings(data);
    } catch (error) {
      console.log(error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // ✅ UPDATE STATUS
  const updateStatus = async (id: number, status: string) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `/bookings/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // refresh UI
      fetchBookings();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Provider Dashboard</h1>

      {/* LOADING STATE */}
      {loading && <p>Loading bookings...</p>}

      {/* EMPTY STATE */}
      {!loading && bookings.length === 0 && (
        <p>No bookings found</p>
      )}

      {/* BOOKINGS LIST */}
      {Array.isArray(bookings) &&
        bookings.map((b: any) => (
          <div
            key={b.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              background: "white",
            }}
          >
            <p><b>ServiceId:</b> {b.serviceId}</p>
            <p><b>Service:</b> {b.Service?.name}</p>
            <p><b>customerName:</b> {b.User?.name}</p>
            <p><b>customerEmail:</b> {b.User?.email}</p>
            <p><b>Status:</b> {b.status}</p>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => updateStatus(b.id, "ACCEPTED")}
                style={{
                  padding: "8px 12px",
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                Accept
              </button>

              <button
                onClick={() => updateStatus(b.id, "REJECTED")}
                style={{
                  padding: "8px 12px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                Reject
              </button>

                   <button
                onClick={() => updateStatus(b.id, "PENDING")}
                style={{
                  padding: "8px 12px",
                  background: "#f59e0b",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                PENDING
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}