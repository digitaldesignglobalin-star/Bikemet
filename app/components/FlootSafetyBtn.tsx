"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";

const EmergencyWhatsAppButton: React.FC = () => {
  const emergencyNumber = "918420600137";

  const handleSOS = async () => {
    if (!navigator.geolocation) {
      alert("Location access is not supported on your device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const message = `🚨 *EMERGENCY ALERT!*
I need help immediately.
📍 My current location: https://maps.google.com/?q=${latitude},${longitude}
Please send help now!`;

        const whatsappUrl = `https://wa.me/${emergencyNumber}?text=${encodeURIComponent(
          message
        )}`;
        window.open(whatsappUrl, "_blank");
      },
      (error) => {
        console.error(error);
        alert(
          "Unable to access your location. Please enable GPS and try again."
        );
      }
    );
  };

  return (
    <button
      onClick={handleSOS}
      className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center z-50 transition-transform hover:scale-110 cursor-pointer"
      aria-label="Emergency WhatsApp SOS"
    >
      <AlertTriangle size={26} />
    </button>
  );
};

export default EmergencyWhatsAppButton;
