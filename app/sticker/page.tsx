"use client";

import React, { useState } from "react";
// import domtoimage from "dom-to-image-more";
import Header from "../components/header";
import Footer from "../components/footer";

export default function StickerPage() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    guardian: "",
    guardianPhone: "",
  });

  const [color, setColor] = useState("#000000");
  const [font, setFont] = useState("font-sans");
  const [shape, setShape] = useState("rounded-md");
  const [showModal, setShowModal] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = () => {
    if (!formData.name || !formData.phone) {
      alert("Please fill out at least your name and phone number.");
      return;
    }
    setShowModal(true);
  };

  const handleDownload = async () => {
    const sticker = document.getElementById("sticker-preview");
    if (!sticker) return;

    // 👇 dynamic import ensures it loads only in the browser
    const domtoimage = (await import("dom-to-image-more")).default;

    try {
      const dataUrl = await domtoimage.toPng(sticker, {
        background: "#ffffff",
        quality: 1,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
          backgroundColor: "#ffffff",
        },
      });
      const link = document.createElement("a");
      link.download = "Bikemet-Sticker.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Sticker download failed:", error);
      alert("Sorry, something went wrong while creating your sticker.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 ">
      {/* Header */}
      <Header />

      {/* Body */}
      <div className="max-w-5xl mx-auto pt-3">
        <h1 className="text-3xl font-bold text-center mb-10">
          Create Your Custom Sticker
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Sticker Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Enter your address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Phone *
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="+91 9876543210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Guardian Name
                </label>
                <input
                  type="text"
                  name="guardian"
                  value={formData.guardian}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="Enter guardian name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Guardian Contact
                </label>
                <input
                  type="text"
                  name="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="+91 9876543211"
                />
              </div>

              {/* Design Customization */}
              <div className="border-t pt-4 mt-4">
                <h3 className="text-lg font-semibold mb-2">
                  Design Customization
                </h3>
                <div className="flex flex-wrap gap-4">
                  <div>
                    <label className="block text-sm mb-1">Font Style</label>
                    <select
                      value={font}
                      onChange={(e) => setFont(e.target.value)}
                      className="border rounded-lg p-2"
                    >
                      <option value="font-sans">Sans Serif</option>
                      <option value="font-serif">Serif</option>
                      <option value="font-mono">Monospace</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm mb-1">Color</label>
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-12 h-10 p-1 border rounded-md"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">Shape</label>
                    <select
                      value={shape}
                      onChange={(e) => setShape(e.target.value)}
                      className="border rounded-lg p-2"
                    >
                      <option value="rounded-md">Rounded</option>
                      <option value="rounded-full">Circle</option>
                      <option value="rounded-none">Square</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  onClick={handleGenerate}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold w-full sm:w-auto"
                >
                  Generate Digital Sticker
                </button>

                <button
                  onClick={() => alert("Order Print flow coming soon!")}
                  className="border border-gray-400 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 w-full sm:w-auto"
                >
                  Order Printed Sticker
                </button>
              </div>
            </div>
          </div>

          {/* Live Preview Section */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center justify-center">
            <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
            <div
              id="sticker-preview"
              className={`w-72 h-40 flex flex-col items-center justify-center border-2 ${shape}`}
              style={{
                borderColor: color,
                color: color,
              }}
            >
              <p className={`text-lg font-bold ${font}`}>
                {formData.name || "Your Name"}
              </p>
              <p className={`text-sm ${font}`}>
                {formData.phone || "+91 XXXXX XXXXX"}
              </p>
              <p className={`text-xs text-gray-600 ${font}`}>
                {formData.address || "Your Address"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full text-center">
            <h2 className="text-xl font-bold mb-4">✅ Sticker Ready!</h2>
            <div
              id="sticker-preview"
              className={`w-64 h-36 mx-auto mb-4 flex flex-col items-center justify-center border-2 ${shape}`}
              style={{
                borderColor: color,
                color: color,
              }}
            >
              <p className={`text-lg font-bold ${font}`}>{formData.name}</p>
              <p className={`text-sm ${font}`}>{formData.phone}</p>
              <p className={`text-xs text-gray-600 ${font}`}>
                {formData.address}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownload}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold"
              >
                Download Sticker
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="border border-gray-400 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
