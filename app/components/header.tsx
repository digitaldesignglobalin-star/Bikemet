"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/sticker", label: "Sticker" },
    { href: "/mechanic", label: "Mechanic" },
    { href: "/emergency", label: "Emergency" },
    { href: "/register", label: "Register" },
    { href: "/login", label: "Login" },
  ];

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-black text-white relative">
      {/* Logo */}
      <div className="flex items-center">
        <a href="#">
          <img
            src="/fulllogo.png"
            alt="Bikemet Logo"
            className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] object-contain rounded-lg"
          />
        </a>

        <h1 className="text-xl sm:text-2xl font-bold ms-2">Bikemet</h1>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className="md:hidden p-2 text-white focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Navigation */}
      <nav
        className={`${
          isOpen ? "flex" : "hidden"
        } flex-col absolute top-full left-0 w-full bg-black md:bg-transparent md:static md:flex md:flex-row md:items-center md:justify-end md:gap-8 text-sm sm:text-base transition-all duration-300 z-50`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 text-center md:inline md:px-0 md:py-0 md:hover:text-red-500 font-medium"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
