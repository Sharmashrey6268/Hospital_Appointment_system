import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../utils/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "patient",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/users/register", form);
      alert("Registration successful. Please login.");
      navigate("/login", { replace: true });
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left branding */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-blue-400 text-white items-center justify-center p-10">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Join Hospital Appointment System
          </h1>
          <p className="text-lg opacity-90">
            Register as a patient or doctor and manage appointments easily.
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            Create Account
          </h2>

          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full mb-4 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="w-full mb-4 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          {/* Role */}
          <select
            className="w-full mb-6 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="patient">Register as Patient</option>
            <option value="doctor">Register as Doctor</option>
          </select>

          <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
            Register
          </button>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
