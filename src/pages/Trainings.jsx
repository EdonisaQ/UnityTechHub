import React, { useState, useEffect } from "react";

export default function Trainings() {
  // Kurset default
  const defaultCourses = [
    {
      code: "FE-101",
      title: "Frontend Basics",
      level: "Beginner",
      months: "6 months",
      price: "45 € / month",
      description: "Learn HTML, CSS, and JavaScript foundations to build modern websites.",
      outcomes: [
        "Build and deploy 6 real websites",
        "Write clean, readable JavaScript",
        "Collaborate confidently with Git",
      ],
    },
    {
      code: "FE-201",
      title: "Frontend Advanced",
      level: "Intermediate",
      months: "5 months",
      price: "55 € / month",
      description: "Responsive design, animations, and frameworks like Tailwind CSS.",
      outcomes: [
        "Ship a typed, tested app",
        "Understand large codebases",
        "Work like a junior developer",
      ],
    },
    {
      code: "JS-301",
      title: "JavaScript Advanced",
      level: "Advanced",
      months: "4 months",
      price: "60 € / month",
      description: "Deep dive into ES6+, async programming, and real-world projects.",
      outcomes: [
        "Master asynchronous logic",
        "Refactor using design patterns",
        "Profile and optimize real apps",
      ],
    },
  ];

  // Merr kurset e ruajtura nga Admin (nëse ekzistojnë)
  const savedCourses = JSON.parse(localStorage.getItem("courses")) || [];

  // Bashko kurset default me ato të reja
  const courses = [...defaultCourses, ...savedCourses];
  const [selectedCourse, setSelectedCourse] = useState(courses[0]);

  useEffect(() => {
    if (courses.length > 0 && !selectedCourse) {
      setSelectedCourse(courses[0]);
    }
  }, [courses]);

  return (
    <section className="bg-gradient-to-br from-[#0B1628] via-[#0F1A2C] to-[#003322] text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-left">
          <h1 className="text-5xl font-extrabold mb-4">Trainings</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Pick one and start building your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Lista e kurseve */}
          <div className="space-y-4">
            {courses.map((course, index) => (
              <div
                key={index}
                onClick={() => setSelectedCourse(course)}
                className={`cursor-pointer rounded-lg px-4 py-3 transition-all duration-300 ${
                  selectedCourse.code === course.code
                    ? "bg-[#0B1628] border-l-4 border-[#00bf8f] text-white"
                    : "bg-[#0A1422] border-l-4 border-gray-700 text-gray-400 hover:border-[#00bf8f] hover:text-white hover:bg-[#0B1628]"
                }`}
              >
                <h3 className="text-lg font-bold">
                  {String(index + 1).padStart(2, "0")} · {course.title}
                </h3>
                <p className="text-sm">
                  {course.level} · {course.months}
                </p>
              </div>
            ))}
          </div>

          {/* Detajet e kursit */}
          {selectedCourse && (
            <div className="bg-[#0B1628] rounded-3xl p-10 shadow-lg border border-[#13232f] hover:shadow-[0_0_25px_rgba(0,191,143,0.25)] transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">{selectedCourse.title}</h3>
              <p className="text-gray-400 text-sm mb-2">
                {selectedCourse.code} · {selectedCourse.level} · {selectedCourse.months}
              </p>
              <p className="text-gray-300 mb-6">{selectedCourse.description}</p>
              <h4 className="text-[#00bf8f] font-semibold mb-3">You'll leave able to:</h4>
              <ul className="list-disc list-inside text-gray-400 mb-6 space-y-1">
                {selectedCourse.outcomes?.map((outcome, i) => (
                  <li key={i}>{outcome}</li>
                ))}
              </ul>
              <p className="text-3xl font-extrabold text-[#00bf8f] mb-6">
                {selectedCourse.price}
              </p>

              <div className="flex gap-4">
                <a
                  href="/contact"
                  className="bg-gray-700 text-white font-semibold px-6 py-2 rounded-md hover:bg-gray-600 transition"
                >
                  Ask a question
                </a>
                <a
                  href="/enroll"
                  className="bg-[#00bf8f] text-[#020C1B] font-semibold px-6 py-2 rounded-md hover:bg-[#00dba3] transition"
                >
                  Enroll now
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
