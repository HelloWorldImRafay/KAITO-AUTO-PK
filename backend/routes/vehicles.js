import express from 'express';
import Vehicle from '../models/Vehicles.js';

const router = express.Router();

// GET all vehicles
router.get('/', async (req, res) => {
  const vehicles = await Vehicle.find({});
  res.json(vehicles);
});

// POST add a vehicle (for admin)
router.post('/', async (req, res) => {
  const newVehicle = new Vehicle(req.body);
  await newVehicle.save();
  res.status(201).json(newVehicle);
});

export default router;
