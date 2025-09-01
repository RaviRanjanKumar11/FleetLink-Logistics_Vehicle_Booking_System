import Vehicle from '../src/models/Vehicle.js';
import { setupDB, teardownDB, app, request } from './_setup.js';

beforeAll(setupDB);
afterAll(teardownDB);

it('POST /api/bookings creates booking when free, 409 when conflict', async () => {
  const v = await Vehicle.create({ name: 'Truck B', capacityKg: 1500, tyres: 6 });

  let res = await request(app).post('/api/bookings').send({
    vehicleId: v._id.toString(),
    fromPincode: '560001',
    toPincode: '560010',
    startTime: '2023-10-27T08:00:00Z',
    customerId: 'CUST1'
  });
  expect(res.status).toBe(201);

  res = await request(app).post('/api/bookings').send({
    vehicleId: v._id.toString(),
    fromPincode: '560001',
    toPincode: '560010',
    startTime: '2023-10-27T12:00:00Z',
    customerId: 'CUST2'
  });
  expect(res.status).toBe(409);
});
