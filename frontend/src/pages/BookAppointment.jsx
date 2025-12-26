import React, { useEffect, useState } from "react";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    doctorName: "",
    doctorSpecialization: "General",
    patientEmail: "",
    patientPhone: "",
    date: "",
    time: "",
    reason: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/users/doctor").then((res) => setDoctors(res.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/appointments/book", form);
    alert("Appointment booked");
    navigate("/patient");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-xl mx-auto p-6">
        <form
          onSubmit={submit}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <h2 className="text-xl font-bold">Book Appointment</h2>

          <select
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, doctorName: e.target.value })
            }
            required
          >
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d._id}>{d.name}</option>
            ))}
          </select>

          <input
            placeholder="Email"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, patientEmail: e.target.value })
            }
            required
          />

          <input
            placeholder="Phone"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, patientPhone: e.target.value })
            }
            required
          />

          <input
            type="date"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            required
          />

          <input
            type="time"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, time: e.target.value })
            }
            required
          />

          <textarea
            placeholder="Reason"
            className="w-full border p-2 rounded"
            onChange={(e) =>
              setForm({ ...form, reason: e.target.value })
            }
            required
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded">
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
