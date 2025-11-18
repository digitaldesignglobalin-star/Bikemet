// mechanicModel.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IMechanic extends Document {
  name: string;
  email: string;
  phone: string;
  workshopName: string;
  experience: number;
  password?: string;
  otp?: string;
  isVerified: boolean;
}

const MechanicSchema = new Schema<IMechanic>({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  workshopName: String,
  experience: Number,
  password: String,
  otp: String,
  isVerified: { type: Boolean, default: false },
});

export default mongoose.models.Mechanic ||
  mongoose.model<IMechanic>("Mechanic", MechanicSchema);
