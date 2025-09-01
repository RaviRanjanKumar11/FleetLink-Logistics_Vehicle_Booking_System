import Vehicle from '../src/models/Vehicle.js';
import { setupDB, teardownDB, app, request } from './_setup.js';

beforeAll(setupDB);
afterAll(teardownDB);

test('POST /api/vehicles creates vehicle with validation', async () => {
  const res = await request(app)
    .post('/api/vehicles')
    .send({ name: 'Mini Truck', capacityKg: 800, tyres: 4 });
  expect(res.status).toBe(201);
  expect(res.body._id).toBeDefined();
  const inDb = await Vehicle.findById(res.body._id);
  expect(inDb).not.toBeNull();
});
