import React from "react";
import FirstMobile from "../assets/Images/FirstMobile.png";
import OverlapImg from "../assets/Images/OverlapImg.png";
import Smobile from "../assets/Images/Smobile.png";

const HeroSection = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8 lg:mt-20 pb-20">
      {/* Left Column: Text Content */}
      <img
        src={FirstMobile}
        alt="First Mobile"
        className="hidden lg:block absolute left-[750px] top-[142px] w-[325px] h-[693.33px] object-fit rounded-[50px]"
      />

      <img
        src={OverlapImg}
        alt="First Overlap"
        className="hidden lg:block absolute left-[665px] top-[328.46px] w-[430px] h-[326.54px]"
      />

      <img
        src={Smobile}
        alt="Second Mobile"
        className="hidden lg:block absolute left-[1110px] top-[142px] w-[325px] h-[693.33px] object-fit rounded-[50px]"
      />
      <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-2">
          <span className="h-0.5 w-6 bg-[#9E2349]"></span>
          <span className="text-[#9E2349] font-medium font-['Lexend'] leading-1.5 tracking-wide text-xl">
            Welcome to the
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-7xl font-[DM_Serif_Display] text-gray-900 leading-tight">
          Unprecedented <br />
          Era of <span className="text-[#9E2349]">Real Estate</span> <br />
          <span className="text-[#9E2349]">Investing</span>
        </h1>

        <p className="w-[548px] h-[52px] font-['Lexend'] font-medium text-[16px] leading-[1.6] text-[#2F3130] opacity-50 order-1 flex-none mx-auto lg:mx-0">
          Lilypads uses sophisticated technologies for data-driven decisions in
          investing, managing and funding commercial real estate assets
        </p>

        <div className="flex justify-center max-w-[271px] lg:justify-start mx-auto lg:mx-0">
          <button className=" group flex items-center gap-2 bg-[#7D59C3] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
            <span className="font-semibold">Start Investing Now</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center font-[Lexend] lg:justify-start gap-12 lg:gap-15 pt-10">
          <div className="text-center lg:text-left ">
            <h3 className="text-4xl lg:text-5xl font-bold text-[#7C5AC7]">
              658+
            </h3>
            <p className="text-gray-900 text-base lg:text-lg font-medium mt-2">
              Properties Registered
            </p>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-4xl lg:text-5xl font-bold text-[#7C5AC7]">
              685+
            </h3>
            <p className="text-gray-900 text-base lg:text-lg font-medium mt-2">
              Deals Cracked
            </p>
          </div>
          <div className="text-center lg:text-left">
            <h3 className="text-4xl lg:text-5xl font-bold text-[#7C5AC7]">
              255+
            </h3>
            <p className="text-gray-900 text-base lg:text-lg font-medium mt-2">
              Investors
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
