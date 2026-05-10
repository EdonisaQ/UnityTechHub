import {} from "react";

export default function Coworking() {
  return (
    <section className="bg-020C1B text-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-green-400 font-semibold mb-4">COWORKING</p>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            A space built for <span className="text-green-400">builders</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg">
            Whether you're studying, freelancing, or building your next product
            — work alongside a community that shares your ambition.
          </p>

          <ul className="space-y-4 text-gray-300 mb-10">
            <li className="flex items-center gap-3">
              <span className="text-green-400 text-xl">•</span>
              Fast Wi-Fi & ergonomic desks
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 text-xl">•</span>
              Quiet zones and meeting rooms
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 text-xl">•</span>
              Coffee, snacks & community events
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 text-xl">•</span>
              Mentors and developers around you
            </li>
          </ul>

          <button className="bg-green-400 text-black font-semibold px-8 py-3 rounded-full hover:bg-green-300 transition-all duration-300">
            Book a tour
          </button>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src="coworking.webp"
            alt="Coworking space at Unity Tech HUB"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
