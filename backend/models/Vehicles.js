import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  brand: String,
  model: String,
  year: Number,
  price: Number,
  mileage: Number,
  grade: String
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
