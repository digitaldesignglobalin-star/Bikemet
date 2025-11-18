"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // ✅ Check if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role === "admin") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Mock login (replace with real API call)
    if (
      formData.email === "admin@example.com" &&
      formData.password === "admin123"
    ) {
      localStorage.setItem("token", "demoToken123");
      localStorage.setItem("role", "admin");
      localStorage.setItem("email", formData.email);

      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 1000);
    } else {
      setMessage("❌ Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-red-600">
          Admin Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 disabled:bg-red-400 transition duration-200"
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
          {/* <a href="/admin/register" className="text-red-600 hover:underline">
            Create account
          </a>
          {" | "}
          <a href="#" className="text-gray-600 hover:underline">
            Forgot Password?
          </a> */}
          <br />
          <br />
          <p className="text-gray-600 hover:underline">
            Id: admin@example.com & Password: admin123
          </p>
        </div>
      </div>
    </div>
  );
}
