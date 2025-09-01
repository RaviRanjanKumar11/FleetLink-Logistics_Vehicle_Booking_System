import React from "react";

export default function VehicleCard({ v, durationHours, onBook, loading }) {
  return (
    <div className="card shadow-sm mb-3 border-0">
      <div className="card-body">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0 text-primary fw-bold">{v.name}</h5>
          <span className="badge bg-secondary">
            {v.capacityKg} kg • {v.tyres} tyres
          </span>
        </div>

        {/* Ride duration */}
        <p className="card-text text-muted">
          Estimated ride duration: <b>{durationHours}h</b>
        </p>

        {/* Book button */}
        <button
          className="btn btn-success w-100"
          disabled={loading}
          onClick={() => onBook(v)}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
              Booking…
            </>
          ) : (
            "Book Now"
          )}
        </button>
      </div>
    </div>
  );
}
