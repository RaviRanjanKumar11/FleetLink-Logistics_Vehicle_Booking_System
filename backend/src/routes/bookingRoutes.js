import { Router } from 'express';
import { createBooking, deleteBooking } from '../controllers/bookingController.js';
import { createBookingRules, deleteBookingRules } from '../validation/schemas.js';

const router = Router();

router.post('/bookings', createBookingRules, createBooking);
router.delete('/bookings/:id', deleteBookingRules, deleteBooking);

export default router;
