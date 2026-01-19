import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    firstname: {
      type: String,
      required: true,
      trim: true,
    },

    lastname: {
      type: String,
      required: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    phone: {
      type: String,
      trim: true,
    },
    
    speciality: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Speciality",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Doctor = mongoose.model("Doctor", DoctorSchema);
