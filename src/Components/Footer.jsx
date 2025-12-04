import React from "react";
import logo from "../assets/Images/Logo.svg";

const Footer = () => {
  return (
    <footer className="bg-[#202221] text-white py-16 lg:py-20 font-[Urbanist]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Section */}
          <div className="lg:w-[40%] space-y-10">
            {/* Newsletter Input */}
            <div className="relative">
              <div className="bg-[#2A2C2B] rounded-2xl p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center border border-[#FFFFFF]/20 gap-2 sm:gap-0">
                <input
                  type="email"
                  placeholder="Enter Your Email Here"
                  className="bg-transparent flex-1 px-6 py-3 text-sm text-gray-300 placeholder-gray-500 focus:outline-none w-full"
                />
                <button className="bg-[#353736] cursor-pointer text-white text-xs font-semibold px-6 py-3.5 rounded-2xl hover:bg-gray-600 transition-colors w-full sm:w-auto whitespace-nowrap">
                  Subscribe To Newsletter
                </button>
              </div>
            </div>

            {/* Heading */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                Signup and start enjoying the benifits today!
              </h2>
            </div>

            {/* Sign Up Button */}
            <div>
              <button className="bg-[#7C5AC7] cursor-pointer text-white font-semibold px-10 py-4 rounded-2xl shadow-lg hover:bg-[#6a4ca8] transition-colors text-sm">
                Sign Up To Lilypads
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              {[
                "facebook",
                "twitter",
                "linkedin",
                "youtube",
                "medium",
                "pinterest",
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#7C5AC7] hover:bg-gray-200 transition-colors"
                >
                  {/* Placeholder icons */}
                  {social === "facebook" && (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                    </svg>
                  )}
                  {social === "twitter" && (
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                    </svg>
                  )}
                  {social === "linkedin" && (
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  )}
                  {social === "youtube" && (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M21.58 5.4a2.8 2.8 0 00-2.2-2.2C17.45 3 12 3 12 3s-5.45 0-7.38.2a2.8 2.8 0 00-2.2 2.2C2.2 7.35 2.2 12 2.2 12s0 4.65.22 6.6a2.8 2.8 0 002.2 2.2c1.93.2 7.38.2 7.38.2s5.45 0 7.38-.2a2.8 2.8 0 002.2-2.2c.22-1.95.22-6.6.22-6.6s0-4.65-.22-6.6zM10 15.5v-7l6 3.5-6 3.5z"></path>
                    </svg>
                  )}
                  {social === "medium" && (
                    <span className="font-serif font-bold text-lg">M</span>
                  )}
                  {social === "pinterest" && (
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2a10 10 0 00-3.6 19.34c-.1-.85-.18-2.16.04-3.09l1.35-5.74s-.35-.7-.35-1.72c0-1.61.94-2.81 2.1-2.81.99 0 1.47.74 1.47 1.63 0 .99-.63 2.47-.96 3.84-.27 1.15.58 2.09 1.71 2.09 2.06 0 3.64-2.17 3.64-5.3 0-2.77-2-4.7-4.85-4.7-3.54 0-5.62 2.65-5.62 5.4 0 1.07.41 2.21.93 2.84.1.13.12.24.09.37l-.35 1.46c-.06.23-.19.28-.43.17-1.6-1.1-2.6-4.55-2.6-7.33 0-5.97 4.34-11.46 12.5-11.46 6.56 0 11.66 4.68 11.66 10.95 0 6.53-4.12 11.79-9.84 11.79-1.92 0-3.73-1-4.35-2.19l-1.18 4.5c-.43 1.66-1.59 3.74-2.37 5a10 10 0 1017.2-5.76z"></path>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Divider Line */}
          <div className="hidden lg:block w-px bg-gray-700/50 self-stretch"></div>

          {/* Right Section */}
          <div className="flex-1">
            <div className="flex flex-col gap-10">
              {/* Top Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
                <div className="col-span-1">
                  <img
                    src={logo}
                    alt="Lilypads Logo"
                    className="h-20 w-auto object-contain"
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <h4 className="text-white font-semibold mb-4">Reach Us At</h4>
                  <address className="not-italic text-gray-400 text-sm leading-relaxed">
                    6751 Columbia Gateway Dr.,
                    <br />
                    3rd floor, Columbia,
                    <br />
                    MD 21046
                  </address>
                </div>
              </div>

              {/* Links Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-8">
                {/* Column 1 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Network</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Community
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Investor
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Broker
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 2 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Product</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Invest
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Discover
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Transact
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Manage
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 3 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Our Story</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Approach
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        AboutUs
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 4 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Technology</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Artificial Intelligence
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Block Chain
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 5 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Highlights</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Impact of COVID-19 on the food and beverage industry and
                        the retail sector
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Commercial lending during COVID-19: navigating the
                        impact
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Column 6 */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Knowledge Center</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Resource
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className="hover:text-[#7C5AC7] transition-colors"
                      >
                        Blog
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
