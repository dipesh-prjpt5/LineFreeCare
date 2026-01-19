import bcrypt from "bcryptjs";
import { Doctor } from "../models/Doctor.model.js";
import { User } from "../models/User.model.js";

export const HandleCreateDoctor = async (req, res) => {
  try {
    const { email, password, firstname, lastname, gender, phone, speciality } =
      req.body;

    if (
      !email ||
      !password ||
      !firstname ||
      !lastname ||
      !gender ||
      !phone ||
      !speciality
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      email,
      password: hashedPassword,
      role: "Doctor",
    });

    const newDoctor = await Doctor.create({
      user: newUser._id,
      firstname,
      lastname,
      gender,
      phone,
      speciality,
    });

    return res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      data: newDoctor,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
