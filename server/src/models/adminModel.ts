import mongoose, { Schema, Document } from "mongoose";

export interface IAdmin extends Document {
  name: string;
  email: string;
  phone?: string;
  password?: string;
  otp?: string;
  role: "admin";
  isSuperAdmin: boolean;
  isVerified: boolean;
  createdAt: Date;
}

const AdminSchema = new Schema<IAdmin>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  phone: {
    type: String,
  },
  password: {
    type: String,
  },
  otp: {
    type: String,
  },
  role: {
    type: String,
    enum: ["admin"],
    default: "admin",
  },
  isSuperAdmin: {
    type: Boolean,
    default: false, // set true for top-level admin if needed
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Avoid model overwrite error when using hot reload
export default mongoose.models.Admin ||
  mongoose.model<IAdmin>("Admin", AdminSchema);
