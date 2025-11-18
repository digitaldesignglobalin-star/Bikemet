"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface MechanicData {
  id: string;
  name: string;
  email: string;
  specialization: string;
  experience: number;
  rating: number;
}

interface Job {
  id: string;
  customerName: string;
  vehicleType: string;
  issue: string;
  status: "pending" | "in-progress" | "completed";
  createdAt: string;
}

export default function MechanicDashboard() {
  const [mechanic, setMechanic] = useState<MechanicData | null>(null);
  const [activeJobs, setActiveJobs] = useState<Job[]>([]);
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    completedJobs: 0,
    pendingJobs: 0,
    earnings: 0,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuthenticationAndLoadData();
  }, [router]);

  const checkAuthenticationAndLoadData = async () => {
    try {
      const token = localStorage.getItem("token");
      const mechanicData = localStorage.getItem("mechanicData");

      if (!token) {
        router.push("/mechanic/login");
        return;
      }

      // If mechanicData exists and is valid, parse it
      if (mechanicData && mechanicData !== "undefined") {
        try {
          const parsedData: MechanicData = JSON.parse(mechanicData);
          setMechanic(parsedData);
        } catch (parseError) {
          console.error("Error parsing mechanic data:", parseError);
          await fetchMechanicProfile(token);
        }
      } else {
        // If no mechanic data, fetch from API
        await fetchMechanicProfile(token);
      }

      loadDashboardData();
    } catch (error) {
      console.error("Authentication check failed:", error);
      router.push("/mechanic/login");
    } finally {
      setLoading(false);
    }
  };

  const fetchMechanicProfile = async (token: string) => {
    try {
      // Fetch mechanic profile from your API
      const res = await fetch("http://localhost:5000/api/mechanic/profile", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        const profileData = await res.json();
        setMechanic(profileData);
        localStorage.setItem("mechanicData", JSON.stringify(profileData));
      } else {
        // If profile fetch fails, create minimal data
        const minimalMechanicData: MechanicData = {
          id: "unknown",
          name: "Mechanic",
          email: "unknown@example.com",
          specialization: "General Mechanic",
          experience: 0,
          rating: 0
        };
        setMechanic(minimalMechanicData);
        localStorage.setItem("mechanicData", JSON.stringify(minimalMechanicData));
      }
    } catch (error) {
      console.error("Error fetching mechanic profile:", error);
      // Create minimal data as fallback
      const minimalMechanicData: MechanicData = {
        id: "unknown",
        name: "Mechanic",
        email: "unknown@example.com",
        specialization: "General Mechanic",
        experience: 0,
        rating: 0
      };
      setMechanic(minimalMechanicData);
      localStorage.setItem("mechanicData", JSON.stringify(minimalMechanicData));
    }
  };

  const loadDashboardData = () => {
    // Mock data - replace with actual API calls
    const mockActiveJobs: Job[] = [
      {
        id: "1",
        customerName: "John Doe",
        vehicleType: "Toyota Camry 2020",
        issue: "Brake pad replacement",
        status: "in-progress",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        customerName: "Sarah Smith",
        vehicleType: "Honda Civic 2019",
        issue: "Oil change and filter",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
    ];

    const mockRecentJobs: Job[] = [
      {
        id: "3",
        customerName: "Mike Johnson",
        vehicleType: "Ford F-150 2021",
        issue: "Tire rotation",
        status: "completed",
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
      },
    ];

    setActiveJobs(mockActiveJobs);
    setRecentJobs(mockRecentJobs);
    setStats({
      totalJobs: 45,
      completedJobs: 38,
      pendingJobs: 2,
      earnings: 12500,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("mechanicData");
    router.push("/mechanic/login");
  };

  const updateJobStatus = (jobId: string, newStatus: Job["status"]) => {
    setActiveJobs(prev =>
      prev.map(job =>
        job.id === jobId ? { ...job, status: newStatus } : job
      )
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    );
  }

  if (!mechanic) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-red-600">Failed to load mechanic data</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Mechanic Dashboard
              </h1>
              <p className="text-gray-600">Welcome back, {mechanic.name}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">{mechanic.specialization}</span>
              <div className="flex items-center space-x-2">
                <span className="text-yellow-500">⭐ {mechanic.rating}</span>
                <span className="text-gray-500">|</span>
                <span className="text-blue-500">{mechanic.experience} yrs</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-700">Total Jobs</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalJobs}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-700">Completed</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.completedJobs}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
            <h3 className="text-lg font-semibold text-gray-700">Pending</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats.pendingJobs}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-purple-500">
            <h3 className="text-lg font-semibold text-gray-700">Earnings</h3>
            <p className="text-3xl font-bold text-purple-600">${stats.earnings.toLocaleString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Jobs */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Active Jobs</h2>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                {activeJobs.length} jobs
              </span>
            </div>
            <div className="space-y-4">
              {activeJobs.length > 0 ? (
                activeJobs.map(job => (
                  <div key={job.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{job.customerName}</h3>
                      <span className={`px-2 py-1 rounded text-xs ${
                        job.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                        job.status === "in-progress" ? "bg-blue-100 text-blue-800" :
                        "bg-green-100 text-green-800"
                      }`}>
                        {job.status.replace("-", " ")}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{job.vehicleType}</p>
                    <p className="text-gray-800 mb-3">{job.issue}</p>
                    <div className="flex space-x-2">
                      {job.status === "pending" && (
                        <button
                          onClick={() => updateJobStatus(job.id, "in-progress")}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition duration-200"
                        >
                          Start Job
                        </button>
                      )}
                      {job.status === "in-progress" && (
                        <button
                          onClick={() => updateJobStatus(job.id, "completed")}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition duration-200"
                        >
                          Complete
                        </button>
                      )}
                      <button className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700 transition duration-200">
                        Details
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No active jobs</p>
              )}
            </div>
          </div>

          {/* Recent Jobs */}
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Recent Jobs</h2>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                {recentJobs.length} completed
              </span>
            </div>
            <div className="space-y-3">
              {recentJobs.length > 0 ? (
                recentJobs.map(job => (
                  <div key={job.id} className="border-b pb-3 last:border-b-0 hover:bg-gray-50 p-2 rounded">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{job.customerName}</h3>
                        <p className="text-gray-600 text-sm">{job.vehicleType}</p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                        Completed
                      </span>
                    </div>
                    <p className="text-gray-800 text-sm mt-1">{job.issue}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No recent jobs</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition duration-200">
              Add New Service
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200">
              Update Availability
            </button>
            <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition duration-200">
              View Schedule
            </button>
            <button className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition duration-200">
              Manage Inventory
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}