import React, { useState } from "react";
import client from "../api/client";
import VehicleCard from "../components/VehicleCard.jsx";

export default function SearchBook() {
  const [q, setQ] = useState({
    capacityRequired: 500,
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [bookingVehicleId, setBookingVehicleId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  function onChange(e) {
    setQ({ ...q, [e.target.name]: e.target.value });
  }

  async function search() {
    setLoading(true);
    setToast({ show: false, message: "", type: "" });

    try {
      const res = await client.get("/api/vehicles/available", { params: q });
      setResult(res.data);

      if (!res.data.vehicles.length) {
        setToast({
          show: true,
          message: "No vehicles available for this window.",
          type: "warning",
        });
      }
    } catch (e) {
      setToast({ show: true, message: "❌ Search failed", type: "danger" });
    } finally {
      setLoading(false);
      setTimeout(() => setToast({ show: false, message: "", type: "" }), 4000);
    }
  }

  async function book(v) {
    setBookingVehicleId(v._id);
    setToast({ show: false, message: "", type: "" });

    try {
      const payload = {
        vehicleId: v._id,
        fromPincode: q.fromPincode,
        toPincode: q.toPincode,
        startTime: q.startTime,
        customerId: "DEMO-CUSTOMER-001",
      };
      const res = await client.post("/api/bookings", payload);

      setToast({
        show: true,
        message: `✅ Booked successfully! Booking ID: ${res.data._id}`,
        type: "success",
      });
    } catch (e) {
      setToast({
        show: true,
        message: `❌ ${e.response?.data?.error || "Booking failed"}`,
        type: "danger",
      });
    } finally {
      setBookingVehicleId(null);
      setTimeout(() => setToast({ show: false, message: "", type: "" }), 4000);
    }
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h3 className="text-primary mb-3">Search & Book Vehicle</h3>

          {/* Search Form */}
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label">Capacity Required (kg)</label>
              <input
                type="number"
                min="1"
                className="form-control"
                name="capacityRequired"
                value={q.capacityRequired}
                onChange={onChange}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">From Pincode</label>
              <input
                className="form-control"
                name="fromPincode"
                value={q.fromPincode}
                onChange={onChange}
                placeholder="e.g., 560001"
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">To Pincode</label>
              <input
                className="form-control"
                name="toPincode"
                value={q.toPincode}
                onChange={onChange}
                placeholder="e.g., 560010"
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Start Date & Time</label>
              <input
                type="datetime-local"
                className="form-control"
                name="startTime"
                value={q.startTime}
                onChange={onChange}
              />
            </div>
            <div className="col-12">
              <button
                onClick={search}
                disabled={loading}
                className="btn btn-success w-100"
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Searching…
                  </>
                ) : (
                  "Search Availability"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles List */}
      {result?.vehicles?.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-3">Available Vehicles</h4>
          <div className="row g-3">
            {result.vehicles.map((v) => (
              <div key={v._id} className="col-md-6 col-lg-4">
                <VehicleCard
                  v={v}
                  durationHours={result.estimatedRideDurationHours}
                  loading={bookingVehicleId === v._id}
                  onBook={book}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div
          className="toast-container position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 1055 }}
        >
          <div
            className={`toast show text-white bg-${toast.type} border-0`}
            role="alert"
          >
            <div className="d-flex">
              <div className="toast-body">{toast.message}</div>
              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto"
                onClick={() =>
                  setToast({ show: false, message: "", type: "" })
                }
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
