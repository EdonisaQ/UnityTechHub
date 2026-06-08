import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#020C1B] text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
        
        <div className="rounded-xl p-4">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <img
              src="images.png"
              alt="Unity Tech HUB classroom"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full"
            />
            <h2 className="text-lg font-bold">
              Unity Tech <span className="text-green-400">HUB</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            Learn today. Lead tomorrow. A tech school and coworking community
            in Vushtrri, empowering the next generation of builders.
          </p>

<div className="flex justify-center md:justify-start gap-3 mt-4">
  <a
    href="https://www.facebook.com/UnityTechHub"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-green-400 hover:text-white transition-colors duration-200"
  >
    FB
  </a>
  <a
    href="https://www.instagram.com/UnityTechHub"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-green-400 hover:text-white transition-colors duration-200"
  >
    IG
  </a>
  <a
    href="https://github.com/UnityTechHub"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-green-400 hover:text-white transition-colors duration-200"
  >
    GH
  </a>
  <a
    href="https://www.linkedin.com/company/unity-tech-hub-ks/posts/?feedView=all"
    target="_blank"
    rel="noopener noreferrer"
    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-green-400 hover:text-white transition-colors duration-200"
  >
    IN
  </a>
</div>


        </div>

        <div className="rounded-xl p-4">
          <h3 className="text-green-400 font-semibold mb-3 text-sm">Explore</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><NavLink to="/" className="hover:text-green-400 transition">Home</NavLink></li>
            <li><NavLink to="/AboutUs" className="hover:text-green-400 transition">About</NavLink></li>
            <li><NavLink to="/Trainings" className="hover:text-green-400 transition">Trainings</NavLink></li>
            <li><NavLink to="/OurTeam" className="hover:text-green-400 transition">Coworking</NavLink></li>
            <li><NavLink to="/Contact" className="hover:text-green-400 transition">Contact</NavLink></li>
          </ul>
        </div>

        <div className="rounded-xl p-4">
          <h3 className="text-green-400 font-semibold mb-3 text-sm">Visit us</h3>
          <p className="text-gray-300 text-sm">Rruga Dëshmorët e Kombit</p>
          <p className="text-gray-300 text-sm">Vushtrri 42000, Kosovo</p>
          <p className="text-gray-300 text-sm mt-2">Mon-Fri : 09:00 - 19:00</p>
          <p className="text-gray-300 text-sm">Sat : 10:00 - 14:00</p>
        </div>

        <div className="rounded-xl p-4">
          <h3 className="text-green-400 font-semibold mb-3 text-sm">Contact</h3>
          <p className="text-gray-300 text-sm">+383 48 235 166</p>
          <p className="text-gray-300 text-sm">unitytechhub.com</p>
        </div>
      </div>

      <div className="h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent my-8 rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
        <p>
          © 2026 Unity Tech HUB. Crafted with <span className="text-green-400">💻</span> in Vushtrri.
        </p>
        <p className="flex items-center gap-2 mt-2 md:mt-0">
          <span className="text-green-400 text-base">●</span> Enrollments open for the next cohort
        </p>
      </div>
    </footer>
  );
}
