import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const doctors = [
  {
    name: "Dr. Amit Sharma",
    specialty: "Cardiologist",
    img: "https://images.unsplash.com/photo-1606813902914-3e17cfae5c79",
  },
  {
    name: "Dr. Neha Verma",
    specialty: "Dermatologist",
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54",
  },
  {
    name: "Dr. Rahul Mehta",
    specialty: "General Physician",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);

  // Auto carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % doctors.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              M
            </div>
            <span className="text-xl font-bold text-blue-700">
              MedCare
            </span>
          </div>

          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-4 py-2 rounded-lg text-blue-600 font-medium hover:bg-blue-50"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Find the Best Doctors <br /> & Book Appointments
            </h1>
            <p className="text-lg opacity-90 mb-8">
              A modern hospital appointment system with trusted doctors,
              secure data and fast booking.
            </p>

            <div className="flex gap-4">
              <Link
                to="/register"
                className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-100"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 border border-white rounded-xl font-semibold hover:bg-white hover:text-blue-600"
              >
                Login
              </Link>
            </div>
          </div>

          {/* RIGHT – DOCTOR CAROUSEL */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-xl p-6 text-center">
              <img
                src={doctors[index].img}
                alt="doctor"
                className="w-48 h-48 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-800">
                {doctors[index].name}
              </h3>
              <p className="text-blue-600 font-medium">
                {doctors[index].specialty}
              </p>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {doctors.map((_, i) => (
                <span
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i === index ? "bg-white" : "bg-white/50"
                  }`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose MedCare?
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: "📅", title: "Easy Booking" },
            { icon: "👨‍⚕️", title: "Expert Doctors" },
            { icon: "🔒", title: "Secure Records" },
            { icon: "⚡", title: "Fast Service" },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h4 className="font-semibold text-lg">{f.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-6">
            Start Your Healthcare Journey Today
          </h2>
          <p className="opacity-90 mb-8">
            Join thousands of patients and doctors using MedCare.
          </p>
          <Link
            to="/register"
            className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-100"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        © 2025 MedCare. All rights reserved.
      </footer>
    </div>
  );
}
