import React, { useState } from "react";
import logo from "../assets/Images/Logo.svg";

const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between py-6 relative z-50">
      {/* Left Section: Logo and Links */}
      <div className="flex items-center gap-12 lg:gap-12">
        {/* Logo */}
        <div className="flex items-center justify-center shrink-0">
          <img
            src={logo}
            alt="Lilypads Logo"
            className="h-15 w-auto object-contain"
          />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-600 whitespace-nowrap">
          <a
            href="#"
            className="text-purple-700 font-bold font-[Lexend] relative group"
          >
            Home
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
          </a>
          <a
            href="#"
            className="hover:text-purple-700 transition-colors font-[Lexend]"
          >
            Network
          </a>
          <a
            href="#"
            className="hover:text-purple-700 transition-colors font-[Lexend]"
          >
            Product
          </a>
          <a
            href="#"
            className="hover:text-purple-700 transition-colors font-[Lexend]"
          >
            Technology
          </a>
          <a
            href="#"
            className="hover:text-purple-700 transition-colors font-[Lexend]"
          >
            Our Story
          </a>
          <a
            href="#"
            className="hover:text-purple-700 transition-colors font-[Lexend]"
          >
            Knowledge Center
          </a>
        </div>
      </div>

      {/* Right Section: Action Buttons */}
      <div className="hidden lg:flex items-center gap-4 shrink-0">
        <button className="px-6 py-2.5 text-sm font-medium font-[Lexend] w-[157px] h-[58px] text-white bg-white/20 border border-white/30 rounded-2xl hover:bg-white/30 transition-colors backdrop-blur-md">
          Contact Us
        </button>
        <button className="px-8 py-2.5 text-sm font-bold font-[Lexend] w-[127px] h-[58px] text-purple-700 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
          Log In
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-600 hover:text-purple-700 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl p-4 flex flex-col gap-4 lg:hidden z-50">
          <a href="#" className="text-purple-700 font-semibold">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-purple-700">
            Network
          </a>
          <a href="#" className="text-gray-600 hover:text-purple-700">
            Product
          </a>
          <a href="#" className="text-gray-600 hover:text-purple-700">
            Technology
          </a>
          <a href="#" className="text-gray-600 hover:text-purple-700">
            Our Story
          </a>
          <a href="#" className="text-gray-600 hover:text-purple-700">
            Knowledge Center
          </a>
          <div className="flex flex-col gap-3 mt-2">
            <button className="px-5 py-2 text-sm font-medium text-white bg-purple-600 rounded-full hover:bg-purple-700 transition-colors">
              Contact Us
            </button>
            <button className="px-6 py-2 text-sm font-medium text-purple-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
              Log In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
