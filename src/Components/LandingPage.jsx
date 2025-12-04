import React from "react";
import NavBar from "./NavBar";
import HeroSection from "./HeroSection";
import bgImage from "../assets/Images/Rectangle.png";

const LandingPage = () => {
  return (
    <div className="min-h-screen relative overflow-hidden  font-sans text-gray-900">
      {/* Background Image */}
      <div className="absolute top-0 -right-20 w-[42%] h-full hidden lg:block z-0">
        <img
          src={bgImage}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute top-0 left-0 w-full lg:w-[68%] h-full bg-linear-to-br from-purple-100 via-purple-50 to-white z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <NavBar />
        <HeroSection />
      </div>
    </div>
  );
};

export default LandingPage;
