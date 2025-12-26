import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    doctorName: String,
    doctorSpecialization: String,

    patientName: String,
    patientEmail: String,
    patientPhone: String,

    date: String,
    time: String,
    reason: String,

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING",
    },

    approvedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
