import express from "express";
import Appointment from "../models/Appointment.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =======================
   GET APPOINTMENTS
======================= */
router.get("/", verifyToken, async (req, res) => {
  const appointments =
    req.user.role === "doctor"
      ? await Appointment.find({ doctorName: req.user.name })
      : await Appointment.find({ patientName: req.user.name });

  res.json(appointments);
});

/* =======================
   BOOK APPOINTMENT
======================= */
router.post("/book", verifyToken, async (req, res) => {
  const appointment = await Appointment.create({
    ...req.body,
    patientName: req.user.name,
  });

  res.json(appointment);
});

/* =======================
   APPROVE APPOINTMENT (DOCTOR)
======================= */
router.put("/approve/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "doctor") {
    return res.status(403).json({ message: "Access denied" });
  }

  await Appointment.findByIdAndUpdate(req.params.id, {
    status: "APPROVED",
    approvedAt: new Date(),
  });

  res.json({ message: "Appointment approved" });
});

/* =======================
   REJECT APPOINTMENT (DOCTOR)
======================= */
router.put("/reject/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "doctor") {
    return res.status(403).json({ message: "Access denied" });
  }

  await Appointment.findByIdAndUpdate(req.params.id, {
    status: "REJECTED",
  });

  res.json({ message: "Appointment rejected" });
});

/* =======================
   CANCEL APPOINTMENT (PATIENT)
   ❌ Disable cancel after date/time
======================= */
router.delete("/:id", verifyToken, async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  const appointmentDateTime = new Date(
    `${appointment.date}T${appointment.time}`
  );

  if (new Date() > appointmentDateTime) {
    return res
      .status(400)
      .json({ message: "Cannot cancel past appointment" });
  }

  await Appointment.findByIdAndUpdate(req.params.id, {
    status: "CANCELLED",
  });

  res.json({ message: "Appointment cancelled" });
});

export default router;
