"Use Cliete;";

// src/pages/Home.tsx (or app/page.tsx for Next.js)
import Header from "./components/header";
import Footer from "./components/footer";
import HomeSticker from "./components/HomeSticker";
import FlootSafetyBtn from "./components/FlootSafetyBtn";
import React from "react";

import {
  MapPin,
  PhoneCall,
  Shield,
  Wrench,
  AlertTriangle,
  Fuel,
  Hospital,
  Pill,
  Bike,
} from "lucide-react";
import Link from "next/link";

const Home: React.FC = () => {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="text-center py-14 px-4 bg-gradient-to-r from-black via-gray-800 to-black text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ride Safe. Stay Connected.
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <Link href="/sticker">
            <button className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg font-semibold text-sm sm:text-base cursor-pointer">
              Create Your Sticker
            </button>
          </Link>

          <Link href="/sticker">
            <button className="bg-gray-700 hover:bg-gray-800 px-5 py-3 rounded-lg font-semibold text-sm sm:text-base cursor-pointer">
              Find Nearby Mechanic
            </button>
          </Link>
        </div>
      </section>

      {/* Sticker Generator Preview */}
      <HomeSticker />

      {/* Map Snapshot */}
      <section
        className="py-12 bg-gray-100 text-center px-4"
        id="find-mechanic"
      >
        <h3 className="text-xl sm:text-2xl font-bold mb-4">Nearby Services</h3>
        <p className="text-gray-600 mb-4 text-sm sm:text-base">
          Find repair, towing, or fuel services near you.
        </p>
        <div className="h-64 sm:h-72 bg-gray-300 rounded-xl flex items-center justify-center text-gray-700 text-sm sm:text-base">
          <MapPin className="mr-2" /> Map Preview (Google Maps Integration)
        </div>
      </section>

      {/* Safety Alerts */}
      <FlootSafetyBtn />

      {/* Emergency Help Section */}
      <section
        id="emergency"
        className="py-12 bg-gray-100 text-center px-4 sm:px-8"
      >
        <h3 className="text-xl sm:text-2xl font-bold mb-8">Emergency Help</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Hospital className="mx-auto text-red-600 mb-2" size={32} />
            <h4 className="font-semibold text-base">Hospitals</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Fuel className="mx-auto text-red-600 mb-2" size={32} />
            <h4 className="font-semibold text-base">Fuel Pumps</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <Pill className="mx-auto text-red-600 mb-2" size={32} />
            <h4 className="font-semibold text-base">Pharmacies</h4>
          </div>
        </div>
      </section>

      {/* Why Bikemet */}
      <section className="py-16 bg-white text-center px-4 sm:px-8">
        <h3 className="text-xl sm:text-2xl font-bold mb-8">Why Bikemet?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <Bike className="mx-auto text-red-600 mb-2" size={36} />
            <h4 className="font-semibold mb-2 text-base">Safety</h4>
            <p className="text-sm sm:text-base">
              Instant SOS & women safety alerts ensure your security anytime.
            </p>
          </div>
          <div>
            <Wrench className="mx-auto text-red-600 mb-2" size={36} />
            <h4 className="font-semibold mb-2 text-base">Speed</h4>
            <p className="text-sm sm:text-base">
              Locate nearby mechanics and services within seconds.
            </p>
          </div>
          <div>
            <Shield className="mx-auto text-red-600 mb-2" size={36} />
            <h4 className="font-semibold mb-2 text-base">Simplicity</h4>
            <p className="text-sm sm:text-base">
              Easy to use — from creating stickers to finding help fast.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
