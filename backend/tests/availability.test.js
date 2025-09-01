import Vehicle from '../src/models/Vehicle.js';
import Booking from '../src/models/Booking.js';
import { setupDB, teardownDB, app, request } from './_setup.js';

beforeAll(setupDB);
afterAll(teardownDB);

function iso(date) { return new Date(date).toISOString(); }

it('GET /api/vehicles/available excludes overlapping bookings', async () => {
  const v = await Vehicle.create({ name: 'Truck A', capacityKg: 1000, tyres: 6 });

  const start = new Date('2023-10-27T10:00:00Z');
  const end = new Date(start.getTime() + 10 * 3600 * 1000);

  await Booking.create({
    vehicleId: v._id,
    fromPincode: '700000',
    toPincode: '700010',
    startTime: start,
    endTime: end,
    customerId: 'C1',
  });

  const res = await request(app).get('/api/vehicles/available')
    .query({ capacityRequired: 500, fromPincode: '700000', toPincode: '700010', startTime: iso('2023-10-27T12:00:00Z') });

  expect(res.status).toBe(200);
  expect(res.body.vehicles.length).toBe(0);
});
