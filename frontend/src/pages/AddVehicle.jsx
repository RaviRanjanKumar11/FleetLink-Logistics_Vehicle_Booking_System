import React, { useState } from "react";
import client from "../api/client";

export default function AddVehicle() {
  const [form, setForm] = useState({ name: "", capacityKg: "", tyres: "" });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setToast({ show: false, message: "", type: "" });

    try {
      const res = await client.post("/api/vehicles", {
        name: form.name,
        capacityKg: Number(form.capacityKg),
        tyres: Number(form.tyres),
      });

      setToast({
        show: true,
        message: `✅ Vehicle added: ${res.data.name}`,
        type: "success",
      });

      setForm({ name: "", capacityKg: "", tyres: "" });
    } catch (err) {
      setToast({
        show: true,
        message: `❌ ${err.response?.data?.error || "Failed to add vehicle"}`,
        type: "danger",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setToast({ show: false, message: "", type: "" }), 4000); // auto-hide toast
    }
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h3 className="card-title text-primary mb-3">Add Vehicle</h3>

          <form onSubmit={onSubmit} className="row g-3">
            {/* Vehicle Name */}
            <div className="col-12">
              <label className="form-label">Vehicle Name</label>
              <input
                name="name"
                className="form-control"
                placeholder="Enter vehicle name"
                value={form.name}
                onChange={onChange}
                required
              />
            </div>

            {/* Capacity */}
            <div className="col-md-6">
              <label className="form-label">Capacity (kg)</label>
              <input
                name="capacityKg"
                type="number"
                min="1"
                className="form-control"
                placeholder="Enter capacity"
                value={form.capacityKg}
                onChange={onChange}
                required
              />
            </div>

            {/* Tyres */}
            <div className="col-md-6">
              <label className="form-label">Tyres</label>
              <input
                name="tyres"
                type="number"
                min="2"
                className="form-control"
                placeholder="Enter tyres"
                value={form.tyres}
                onChange={onChange}
                required
              />
            </div>

            {/* Save Button */}
            <div className="col-12">
              <button
                disabled={loading}
                type="submit"
                className="btn btn-success w-100"
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Saving…
                  </>
                ) : (
                  "Save Vehicle"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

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
                onClick={() => setToast({ show: false, message: "", type: "" })}
              ></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
