import mongoose from "mongoose";

const PatientSchema = new mongoose.Schema({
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

  age: {
    type: Number,
    required: true,
  },

  gender: {
    type: String,
    enum: ["Male", "Female", "Other"],
    required: true,
  },

  contactNumber: {
    type: String,
    required: true,
  },

  doctorAssigned: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
  },
});

export const Patient = mongoose.model("Patient", PatientSchema);
