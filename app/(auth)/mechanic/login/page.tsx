"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function MechanicLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login/mechanic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("token", data.token);

        // Safely store mechanic data if it exists
        if (data.mechanic) {
          localStorage.setItem("mechanicData", JSON.stringify(data.mechanic));
        } else {
          // Create minimal mechanic data from the form or fetch it
          const minimalMechanicData = {
            id: "temp-id",
            name: formData.email.split("@")[0], // Use email prefix as name
            email: formData.email,
            specialization: "General Mechanic",
            experience: 0,
            rating: 0,
          };
          localStorage.setItem(
            "mechanicData",
            JSON.stringify(minimalMechanicData)
          );
        }

        setMessage("✅ Login successful! Redirecting...");

        // Redirect to dashboard after 1 second
        setTimeout(() => {
          router.push("/mechanic/dashboard");
        }, 1000);
      } else {
        setMessage(`❌ ${data.error || "Login failed"}`);
      }
    } catch (err) {
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Mechanic Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-green-400 transition duration-200"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center ${
              message.includes("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <div className="text-center mt-4 text-sm">
          <a
            href="/mechanic/register"
            className="text-green-600 hover:underline"
          >
            Create account
          </a>
          {" | "}
          <a href="#" className="text-gray-600 hover:underline">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}
