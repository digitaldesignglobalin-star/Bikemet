"use client";

import React from "react";
import Link from "next/link";

const HomeSticker: React.FC = () => {
  return (
    <section
      id="sticker"
      className="py-4 bg-gradient-to-r from-black via-gray-800 to-black text-white px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Create Your Custom Sticker
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Generate personalized stickers instantly with your information.
            Perfect for bikes, helmets, and more.
          </p>
        </div>

        {/* Preview & Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Live Preview */}
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-6">Live Preview</h3>

            <div className="flex justify-center">
              <div
                className="relative w-[350px] h-[200px] sm:w-[400px] sm:h-[220px] rounded-xl overflow-hidden shadow-lg border border-gray-300"
                style={{
                  backgroundImage:
                    "url('/82232d30-6cd3-48c1-ba86-5b55cd250e29.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div className="absolute inset-0 bg-white/70"></div>
                <div className="relative flex flex-col items-center justify-center h-full px-4 text-center">
                  <p className="text-lg sm:text-xl font-bold text-black">
                    Name
                  </p>
                  <p className="text-sm sm:text-base text-gray-800 font-semibold mt-1">
                    +91 XXXXX XXXXX
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Your Address
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold mb-6">
                Why Choose Our Stickers?
              </h3>

              <div className="space-y-4">
                {[
                  {
                    iconColor: "text-green-400",
                    title: "Instant Generation",
                    desc: "Create stickers in seconds with real-time preview",
                  },
                  {
                    iconColor: "text-blue-400",
                    title: "Fully Customizable",
                    desc: "Choose colors, layouts, and information to display",
                  },
                  {
                    iconColor: "text-purple-400",
                    title: "Weather Resistant",
                    desc: "High-quality materials that last in all conditions",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 justify-center lg:justify-start"
                  >
                    <div className="bg-gray-700 p-2 rounded-full mt-1">
                      <svg
                        className={`w-5 h-5 ${item.iconColor}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {index === 0 && (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        )}
                        {index === 1 && (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"
                          />
                        )}
                        {index === 2 && (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        )}
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-gray-300 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center lg:text-left">
              <Link href="/sticker">
                <button className="bg-gradient-to-r from-gray-700 to-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:from-gray-600 hover:to-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg border border-gray-600 cursor-pointer">
                  Generate Your Sticker Now
                </button>
              </Link>
              <p className="text-sm text-gray-400 mt-3">
                No signup required • Free preview
              </p>
            </div>
          </div>
        </div>

        {/* Steps Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            {
              step: 1,
              title: "Enter Details",
              desc: "Fill in your name, contact, and other information",
            },
            {
              step: 2,
              title: "Customize Design",
              desc: "Choose colors, layout, and styling options",
            },
            {
              step: 3,
              title: "Download & Print",
              desc: "Get high-quality file ready for printing",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-gray-900 p-6 rounded-xl shadow-md border border-gray-700"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-black via-gray-800 to-black text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg border border-gray-600">
                {item.step}
              </div>
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-gray-300 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSticker;
