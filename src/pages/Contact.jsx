import {} from "react";

export default function Contact() {
  return (
  <section className="bg-020C1B text-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <p className="text-green-400 font-semibold mb-4">CONTACT</p>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Let's talk
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            Tell us about your goals and we'll guide you to the right course or
            coworking plan.
          </p>

          <div className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-green-400 font-semibold">Location</h3>
              <p>Rruga Dëshmorët e Kombit</p>
              <p>Vushtrri, Kosovo</p>
              <a
                href="https://www.google.com/maps/place/Vushtrri"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 font-medium hover:text-green-300 transition"
              >
                View on Google Maps →
              </a>
            </div>

            <div>
              <h3 className="text-green-400 font-semibold">Phone</h3>
              <p>+383 48 235 166</p>
            </div>

            <div>
              <h3 className="text-green-400 font-semibold">Hours</h3>
              <p>Mon - Fri: 9:00 - 20:00</p>
              <p>Sat: 10:00 - 16:00</p>
            </div>

            <div className="mt-8 rounded-3xl overflow-hidden shadow-lg">
              <iframe
                title="Unity Tech HUB Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2933.764!2d20.967!3d42.823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1353f1b4b4b4b4b4%3A0x123456789abcdef!2sVushtrri!5e0!3m2!1sen!2x!4v1680000000000"
                width="100%"
                height="250"
                allowFullScreen=""
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>
          </div>
        </div>
        <div className="bg-[#0B1628] rounded-3xl p-8 border border-gray-800 shadow-lg">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Name <span className="text-green-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 border border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email <span className="text-green-400">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 border border-gray-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="+383 ..."
                  className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 border border-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Interested in
                </label>
                <select className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 border border-gray-700">
                  <option>Frontend Basics</option>
                  <option>ReactJS</option>
                  <option>JavaScript Advanced</option>
                  <option>Kids Programming</option>
                  <option>Coworking Space</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Tell us a bit about your goals..."
                className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-400 border border-gray-700"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-400 text-black font-semibold py-4 rounded-full hover:bg-green-300 transition-all duration-300"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
    
  );
}
