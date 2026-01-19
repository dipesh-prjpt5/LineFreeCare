import mongoose from "mongoose";

const TokenSchema = new mongoose.Schema(
  {
    tokenNumber: {
      type: Number,
      required: true,
    },

    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
    },

    status: {
      type: String,
      enum: ["Waiting", "In-Progress", "Done", "Skipped"],
      default: "Waiting",
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
);

export const Token = mongoose.model("Token", TokenSchema);
