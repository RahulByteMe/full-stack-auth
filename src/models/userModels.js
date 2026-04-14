import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true },
  password: { type: String, unique: true },
  isAdmin: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: false },
  forgotPasswordToken: String,
  forgotPasswordExpiry: Date,
  verifyTokenExpiry: Date,    
  verifyToken: String,
}); 

const User =
  mongoose.models.User || mongoose.model("User", userSchema);
export default User;