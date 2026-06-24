import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, enum: ['Buyer', 'Seller', 'Dealer', 'Admin'] }
});

const User = mongoose.model('User', userSchema);
export default User;
