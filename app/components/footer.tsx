"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-8 text-center text-sm sm:text-base px-4">
      <p className="mb-2">
        © {new Date().getFullYear()} Bikemet. All rights reserved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="#" className="hover:text-red-500">
          About
        </a>
        <span>|</span>
        <a href="#" className="hover:text-red-500">
          Contact
        </a>
        <span>|</span>
        <a href="#" className="hover:text-red-500">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
};

export default Footer;
