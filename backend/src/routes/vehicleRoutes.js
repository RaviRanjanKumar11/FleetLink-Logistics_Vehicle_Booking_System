import { Router } from 'express';
import { createVehicle, getAvailableVehicles } from '../controllers/vehicleController.js';
import { createVehicleRules, availabilityRules } from '../validation/schemas.js';

const router = Router();

router.post('/vehicles', createVehicleRules, createVehicle);
router.get('/vehicles/available', availabilityRules, getAvailableVehicles);

export default router;
