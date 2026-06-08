import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "backdrop-blur-md bg-white/10 border-b border-white/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="/images.png"
            alt="UnityTechHub Logo"
            className="h-10 w-10 rounded-md"
          />
          <div className="flex flex-col">
            <span className="text-xl font-semibold text-white">
              UnityTechHub
            </span>
            <span className="text-sm text-gray-300">Vushtrri, Kosovo</span>
          </div>
        </Link>

        <ul className="hidden md:flex space-x-8 font-medium text-white">
          <li>
            <Link to="/aboutus" className="hover:text-[#00bf8f] transition">
              About Us
            </Link>
          </li>
          <li>
            <Link to="/ourteam" className="hover:text-[#00bf8f] transition">
              Our Team
            </Link>
          </li>
          <li>
            <Link to="/trainings" className="hover:text-[#00bf8f] transition">
              Trainings
            </Link>
          </li>
        
        </ul>

        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-200">+383 48 235 166</span>
          <Link
            to="/contact"
            className="bg-[#00bf8f] hover:bg-[#00e6a0] text-black px-4 py-2 rounded-lg font-semibold transition duration-300 flex items-center space-x-2"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
