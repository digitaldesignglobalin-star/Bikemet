import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel";
import Mechanic from "../models/mechanicModel";
import Admin from "../models/adminModel";

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// ✅ REGISTER Controller
export const registerController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { role } = req.params;
    const { name, email, phone, password } = req.body;

    let Model;
    if (role === "user") Model = User;
    else if (role === "mechanic") Model = Mechanic;
    else if (role === "admin") Model = Admin;
    else {
      res.status(400).json({ success: false, error: "Invalid role" });
      return;
    }

    const existing = await Model.findOne({ email });
    if (existing) {
      res
        .status(400)
        .json({ success: false, error: "Email already registered" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Model.create({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: `${role} registered successfully`,
      data: newUser,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ LOGIN Controller
export const loginController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { role } = req.params;
    const { email, password } = req.body;

    let Model;
    if (role === "user") Model = User;
    else if (role === "mechanic") Model = Mechanic;
    else if (role === "admin") Model = Admin;
    else {
      res.status(400).json({ success: false, error: "Invalid role" });
      return;
    }

    const user = await Model.findOne({ email });
    if (!user) {
      res.status(404).json({ success: false, error: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ success: false, error: "Invalid credentials" });
      return;
    }

    // 🔹 Generate JWT token
    const token = jwt.sign({ id: user._id, role, email }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      success: true,
      message: `${role} login successful`,
      token,
      role,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
