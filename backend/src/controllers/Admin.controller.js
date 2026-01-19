import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.model.js";
import { User } from "../models/User.model.js";

export const HandleCreateAdmin = async (req, res) => {
  try {
    const { email, password, firstname, lastname, gender, phone } = req.body;

    if (!email || !password || !firstname || !lastname || !gender || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      email: normalizedEmail,
      password: hashedPassword,
      role: "Admin",
    });

    const newAdmin = await Admin.create({
      user: newUser._id,
      firstname,
      lastname,
      gender,
      phone,
    });

    return res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: newAdmin,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
