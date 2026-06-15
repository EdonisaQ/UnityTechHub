import React, { useState, useEffect } from "react";

export default function Contact() {
  const [activeForm, setActiveForm] = useState("message");
  const [sent, setSent] = useState(false);
  const [courses, setCourses] = useState([]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    course: "",
  });

   // Load courses from localStorage
  useEffect(() => {
    const savedCourses = localStorage.getItem("courses");
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    } else {
      // Default courses if none exist
      const defaultCourses = [
        { title: "Web Development", price: "$199" },
        { title: "React Basics", price: "$149" },
        { title: "JavaScript Advanced", price: "$179" },
        { title: "UI/UX Design", price: "$159" },
        { title: "Python for Beginners", price: "$129" },
      ];
      setCourses(defaultCourses);
      localStorage.setItem("courses", JSON.stringify(defaultCourses));
    }
  }, []);
 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitMessage = (e) => {
    e.preventDefault();
    
    const existingMessages = localStorage.getItem("messages");
    const messages = existingMessages ? JSON.parse(existingMessages) : [];
    
    messages.push({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      date: new Date().toLocaleDateString(),
    });
    
    localStorage.setItem("messages", JSON.stringify(messages));
    setFormData({ name: "", email: "", phone: "", subject: "", message: "", course: "" });
    setSent(true);
    
    setTimeout(() => setSent(false), 3000);
  };

  const handleSubmitEnroll = (e) => {
    e.preventDefault();
    
    if (!termsAccepted) {
      alert("Please accept the Terms and Privacy Policy to continue");
      return;
    }
    
    const existingEnrollments = localStorage.getItem("enrollments");
    const enrollments = existingEnrollments ? JSON.parse(existingEnrollments) : [];
    
    enrollments.push({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      course: formData.course,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    });
    
    localStorage.setItem("enrollments", JSON.stringify(enrollments));
    setFormData({ name: "", email: "", phone: "", subject: "", message: "", course: "" });
    setTermsAccepted(false);
    setSent(true);
    
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="bg-gradient-to-br from-[#0B1628] via-[#13232f] to-[#041C2E] text-white py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 rounded-[36px]">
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

        <div className="bg-[#0B1628] rounded-[36px] p-10 border border-[#13232f] shadow-[0_0_25px_rgba(0,0,0,0.25)] flex flex-col">
          {!sent ? (
            <>
              <div className="flex-1">
                {activeForm === "message" && (
                  <>
                    <h2 className="text-3xl font-bold mb-2">Send us a message</h2>
                    <p className="text-gray-400 mb-8">
                      General inquiries, partnership requests, or just want to say hello.
                    </p>

                    <form onSubmit={handleSubmitMessage} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Name <span className="text-[#00bf8f]">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={handleChange}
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
                            name="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Subject</label>
                        <input
                          type="text"
                          name="subject"
                          placeholder="What's this about?"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Message <span className="text-[#00bf8f]">*</span>
                        </label>
                        <textarea
                          rows="5"
                          name="message"
                          placeholder="Your message..."
                          value={formData.message}
                          onChange={handleChange}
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
                )}

                {activeForm === "enroll" && (
                  <>
                    <h2 className="text-3xl font-bold mb-2">Enroll Now</h2>
                    <p className="text-gray-400 mb-8">
                      Choose a course and start your learning journey today.
                    </p>

                    <form onSubmit={handleSubmitEnroll} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Name <span className="text-[#00bf8f]">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={handleChange}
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
                            name="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Phone <span className="text-[#00bf8f]">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+383 48 235 166"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Choose Course <span className="text-[#00bf8f]">*</span>
                        </label>
                        <select
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#041C2E] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-[#00bf8f] border border-gray-700"
                        >
                          <option value="">Select a course</option>
                          {courses.map((course, index) => (
                            <option key={index} value={course.title}>
                              {course.title} - {course.price}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-start gap-3 mb-6">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={termsAccepted}
                          onChange={(e) => setTermsAccepted(e.target.checked)}
                          className="mt-1 w-4 h-4 accent-[#00bf8f] cursor-pointer"
                        />
                        <label htmlFor="terms" className="text-sm text-gray-400 cursor-pointer">
                          By continuing, you accept our{" "}
                          <a href="#" className="text-[#00bf8f] hover:text-[#00e6a0] transition">
                            Terms
                          </a>{" "}
                          and{" "}
                          <a href="#" className="text-[#00bf8f] hover:text-[#00e6a0] transition">
                            Privacy Policy
                          </a>
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={!termsAccepted}
                        className={`w-full font-semibold py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 ${
                          termsAccepted
                            ? "bg-gradient-to-r from-[#00bf8f] to-[#00e6a0] text-black hover:brightness-110"
                            : "bg-gray-600 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        Enroll Now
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
                )}
              </div>
{/* Navigation as text */}
<div className="flex flex-col items-start gap-4 mt-8 pt-8 border-t border-gray-700">

  {activeForm === "message" && (
    <div
      onClick={() => setActiveForm("enroll")}
      className="text-lg font-semibold cursor-pointer transition text-[#00bf8f]"
    >
      Enroll Now
    </div>
  )}

  {activeForm === "enroll" && (
    <div
      onClick={() => setActiveForm("message")}
      className="text-lg font-semibold cursor-pointer transition text-[#00bf8f]"
    >
      Message Us
    </div>
  )}

</div>

            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20">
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
              <h3 className="text-xl font-bold mb-2">
                {activeForm === "message" ? "Message Sent!" : "Enrollment Submitted!"}
              </h3>
              <p className="text-gray-400 mb-6">
                {activeForm === "message"
                  ? "We'll get back to you within 24 hours."
                  : "We'll review your application and contact you soon."}
              </p>
              
              {activeForm === "enroll" && (
                <button
                  onClick={() => setActiveForm("message")}
                  className="text-[#00bf8f] hover:text-[#00e6a0] font-semibold transition"
                >
                  Message Us →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}