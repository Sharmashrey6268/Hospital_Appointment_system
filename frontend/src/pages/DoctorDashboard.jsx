import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../utils/api";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const name = localStorage.getItem("name");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    const res = await api.get("/appointments");
    setAppointments(res.data);
  };

  const approveAppointment = async (id) => {
    await api.put(`/appointments/approve/${id}`);
    loadAppointments();
  };

  const rejectAppointment = async (id) => {
    await api.put(`/appointments/reject/${id}`);
    loadAppointments();
  };

  // unique patients
  const uniquePatients = [
    ...new Map(
      appointments.map((a) => [
        a.patientEmail,
        {
          name: a.patientName,
          email: a.patientEmail,
          phone: a.patientPhone,
        },
      ])
    ).values(),
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">
          Welcome Dr. {name} 👨‍⚕️
        </h1>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Appointments" value={appointments.length} />
          <StatCard title="Total Patients" value={uniquePatients.length} />
          <StatCard title="Role" value="Doctor" />
        </div>

        {/* PATIENT LIST */}
        <h2 className="text-xl font-semibold mb-4">Patients</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {uniquePatients.map((p, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow">
              <h3 className="font-bold">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.email}</p>
              <p className="text-sm text-gray-600">{p.phone}</p>
            </div>
          ))}
        </div>

        {/* APPOINTMENTS */}
        <h2 className="text-xl font-semibold mb-4">Appointments</h2>

        <div className="space-y-4">
          {appointments.map((a) => (
            <div
              key={a._id}
              className="bg-white p-6 rounded-xl shadow flex justify-between"
            >
              <div>
                <h3 className="font-bold text-lg">{a.patientName}</h3>
                <p className="text-sm text-gray-600">
                  {a.patientEmail} • {a.patientPhone}
                </p>

                <p className="text-sm mt-1">
                  <b>Date:</b> {a.date} | <b>Time:</b> {a.time}
                </p>

                <p className="text-sm">
                  <b>Reason:</b> {a.reason}
                </p>
              </div>

              <div className="text-right space-y-2">
                <StatusBadge status={a.status} />

                {a.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => approveAppointment(a._id)}
                      className="block w-full bg-green-600 text-white px-4 py-1 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => rejectAppointment(a._id)}
                      className="block w-full bg-red-600 text-white px-4 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== Components ===== */

function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-blue-600">{value}</h3>
    </div>
  );
}

function StatusBadge({ status }) {
  const color =
    status === "APPROVED"
      ? "bg-green-100 text-green-700"
      : status === "REJECTED"
      ? "bg-red-100 text-red-700"
      : status === "CANCELLED"
      ? "bg-gray-200 text-gray-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm ${color}`}>
      {status}
    </span>
  );
}
