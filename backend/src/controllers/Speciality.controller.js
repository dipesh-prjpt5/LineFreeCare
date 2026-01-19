import { Speciality } from "../models/Speciality.model.js";

export const HandleCreateSpeciality = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "All Fields are required",
      });
    }

    const existingSpeciality = await Speciality.findOne({
      name: name.trim(),
    });

    if (existingSpeciality) {
      return res.status(409).json({
        success: false,
        message: "Speciality already exists",
      });
    }

    const newSpeciality = await Speciality.create({
      name: name.trim(),
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Speciality created successfully",
      data: newSpeciality,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const HandleAllSpeciality = async (req, res) => {
  try {
    const specialities = await Speciality.find();
    return res.status(200).json({
      success: true,
      message: "All Specialities Found Successfully",
      data: specialities,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
