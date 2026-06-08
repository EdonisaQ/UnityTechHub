import React, { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    // këtu mund të shtosh logjikën e vërtetë për dërgim (API, email, etj.)
  };

  return (
    <div className="bg-gradient-to-br from-[#0B1628] via-[#13232f] to-[#041C2E] text-white py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 rounded-[36px]">
        {/* Left side */}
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

        {/* Right side */}
        <div className="bg-[#0B1628] rounded-[36px] p-10 border border-[#13232f] shadow-[0_0_25px_rgba(0,0,0,0.25)]">
          {!sent ? (
            <>
              <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
              <p className="text-gray-400 mb-8">
                General inquiries, partnership requests, or just want to say hello.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name <span className="text-[#00bf8f]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      required
                      className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email <span className="text-[#00bf8f]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="What's this about?"
                    className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message <span className="text-[#00bf8f]">*</span>
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Your message..."
                    required
                    className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#00bf8f] to-[#00e6a0] text-black font-semibold py-4 rounded-full hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 2L11 13" />
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                  </svg>
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20">
              <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
              <p className="text-gray-400 mb-12">
                General inquiries, partnership requests, or just want to say hello.
              </p>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00bf8f"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-6"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
              <p className="text-gray-400">We'll get back to you within 24 hours.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
