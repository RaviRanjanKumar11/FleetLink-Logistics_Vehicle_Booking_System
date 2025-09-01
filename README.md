# FleetLink — MERN Logistics Booking System

Quickstart (local):
- Start MongoDB (Docker or local)
- `cd backend && cp .env.example .env && npm i && npm run dev`
- `cd ../frontend && npm i && npm run dev`
- Open http://localhost:5173

API:
- POST /api/vehicles { name, capacityKg, tyres }
- GET /api/vehicles/available?capacityRequired&fromPincode&toPincode&startTime
- POST /api/bookings { vehicleId, fromPincode, toPincode, startTime, customerId }
- DELETE /api/bookings/:id (bonus)

Tests:
- `cd backend && npm test` (uses in-memory Mongo)

Disclaimer: Ride time is a placeholder: |to - from| % 24 hours.
"# FleetLink-Logistics_Vehicle_Booking_System" 
