import {} from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? "text-green-400" : "text-gray-300 hover:text-green-400"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full bg-[#020C1B] z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img
            src="/images.png"
            alt="Unity Tech Hub Logo"
            className="w-8 h-8 rounded-md"
          />
          <h1 className="text-white font-bold text-lg">
            Unity Tech <span className="text-green-400">HUB</span>
          </h1>
        </div>
        <nav className="flex gap-8">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/AboutUs" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/trainings" className={linkClass}>
            Trainings
          </NavLink>
          <NavLink to="/OurTeam" className={linkClass}>
            Coworking
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>
        <NavLink
          to="/contact"
          className="bg-green-400 text-black font-semibold px-6 py-2 rounded-full hover:bg-green-300 transition-all duration-300"
        >
          Get in touch
        </NavLink>
      </div>
    </header>
  );
}

export default Navbar;
