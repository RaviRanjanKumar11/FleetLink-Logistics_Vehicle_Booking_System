import { body, query, param } from 'express-validator';

export const createVehicleRules = [
  body('name').isString().trim().notEmpty(),
  body('capacityKg').isInt({ min: 1 }).toInt(),
  body('tyres').isInt({ min: 2 }).toInt(),
];

export const availabilityRules = [
  query('capacityRequired').isInt({ min: 1 }).toInt(),
  query('fromPincode').isString().trim().notEmpty(),
  query('toPincode').isString().trim().notEmpty(),
  query('startTime').isISO8601(),
];

export const createBookingRules = [
  body('vehicleId').isString().trim().notEmpty(),
  body('fromPincode').isString().trim().notEmpty(),
  body('toPincode').isString().trim().notEmpty(),
  body('startTime').isISO8601(),
  body('customerId').isString().trim().notEmpty(),
];

export const deleteBookingRules = [
  param('id').isString().trim().notEmpty(),
];
