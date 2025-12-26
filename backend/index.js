import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/appointments", appointmentRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/hospital");

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
