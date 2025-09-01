import Vehicle from '../models/Vehicle.js';
import Booking from '../models/Booking.js';
import { validationResult } from 'express-validator';
import { estimateRideDurationHours } from '../utils/rideDuration.js';

export async function createVehicle(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const vehicle = await Vehicle.create(req.body);
    res.status(201).json(vehicle);
  } catch (e) {
    next(e);
  }
}

export async function getAvailableVehicles(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    const durationHours = estimateRideDurationHours(fromPincode, toPincode);
    const start = new Date(startTime);
    const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

    const candidates = await Vehicle.find({ capacityKg: { $gte: capacityRequired } });

    const candidateIds = candidates.map(v => v._id);

    const overlaps = await Booking.find({
      vehicleId: { $in: candidateIds },
      startTime: { $lt: end },
      endTime: { $gt: start },
    }).select('vehicleId');

    const busy = new Set(overlaps.map(b => b.vehicleId.toString()));

    const available = candidates.filter(v => !busy.has(v._id.toString()));

    res.json({
      estimatedRideDurationHours: durationHours,
      startTime: start,
      endTime: end,
      vehicles: available,
    });
  } catch (e) {
    next(e);
  }
}
