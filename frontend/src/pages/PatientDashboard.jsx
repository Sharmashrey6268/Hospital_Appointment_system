import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/api";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const name = localStorage.getItem("name");

  useEffect(() => {
    loadAppointments();
  }, []);

  // Load patient appointments
  const loadAppointments = async () => {
    try {
      const res = await api.get("/appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?"))
      return;

    try {
      await api.delete(`/appointments/${id}`);
      loadAppointments(); // refresh list
    } catch (err) {
      alert("Appointment cannot be cancelled");
    }
  };

  // Check if appointment can be cancelled (date + time logic)
  const canCancel = (date, time) => {
    const appointmentDateTime = new Date(`${date}T${time}`);
    return new Date() < appointmentDateTime;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-6">
          Welcome, {name} 😊
        </h1>

        {/* PATIENT INFO */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-bold mb-2">
            Patient Information
          </h2>
          <p><b>Name:</b> {name}</p>
          <p><b>Role:</b> Patient</p>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <StatCard
            title="Total Appointments"
            value={appointments.length}
          />
          <StatCard title="Role" value="Patient" />
        </div>

        {/* BOOK BUTTON */}
        <a
          href="/book-appointment"
          className="inline-block mb-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          + Book Appointment
        </a>

        {/* APPOINTMENTS */}
        <h2 className="text-xl font-semibold mb-4">
          My Appointments
        </h2>

        {appointments.length === 0 && (
          <p className="text-gray-500">
            No appointments booked yet
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {appointments.map((a) => (
            <div
              key={a._id}
              className="bg-white rounded-xl shadow p-6"
            >
              <h3 className="font-bold text-lg text-blue-700">
                Dr. {a.doctorName}
              </h3>

              <p className="text-sm text-gray-500">
                {a.doctorSpecialization}
              </p>

              <div className="mt-3 text-sm">
                <p><b>Date:</b> {a.date}</p>
                <p><b>Time:</b> {a.time}</p>
                <p><b>Reason:</b> {a.reason}</p>
              </div>

              {/* STATUS */}
              <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                  a.status === "APPROVED"
                    ? "bg-green-100 text-green-700"
                    : a.status === "REJECTED"
                    ? "bg-red-100 text-red-700"
                    : a.status === "CANCELLED"
                    ? "bg-gray-200 text-gray-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {a.status}
              </span>

              {/* CANCEL BUTTON */}
              {a.status === "PENDING" && canCancel(a.date, a.time) && (
                <button
                  onClick={() => cancelAppointment(a._id)}
                  className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
                >
                  Cancel Appointment
                </button>
              )}

              {/* TIME PASSED MESSAGE */}
              {!canCancel(a.date, a.time) && a.status === "PENDING" && (
                <p className="text-sm text-gray-500 mt-3">
                  Appointment time passed — cannot cancel
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== SMALL COMPONENT ===== */

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-blue-600">
        {value}
      </h3>
    </div>
  );
}
