import React , { useState } from "react";

export default function Trainings() {
  const courses = [
    {
      code: "FE-101",
      title: "Frontend Basics",
      level: "Beginner",
      months: "6 months",
      price: "45 € / month",
      description: "Learn HTML, CSS, and JavaScript foundations to build modern websites.",
      outcomes: [
        "Build & deploy 6 real sites",
        "Read & write clean JS",
        "Collaborate with Git",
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
        "Read large codebases",
        "Work like a junior dev",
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
        "Reason about async code",
        "Refactor with patterns",
        "Profile real apps",
      ],
    },
    {
      code: "RE-401",
      title: "ReactJS",
      level: "Advanced",
      months: "4 months",
      price: "65 € / month",
      description: "Build dynamic web apps with React, hooks, and state management.",
      outcomes: [
        "Build production React apps",
        "Handle real data flows",
        "Interview-ready",
      ],
    },
    {
      code: "KD-101",
      title: "Programming for Kids",
      level: "Ages 7-10",
      months: "2 years",
      price: "30 € / month",
      description: "Fun, visual programming with Scratch and beginner-friendly tools.",
      outcomes: [
        "12 finished projects",
        "Confidence with computers",
        "Love for problem solving",
      ],
    },
    {
      code: "TN-201",
      title: "Programming for Teens",
      level: "Ages 10-12",
      months: "2 years",
      price: "35 € / month",
      description: "Step into real coding with JavaScript and Python basics.",
      outcomes: [
        "Code their first website",
        "Make their own games",
        "Portfolio of 12 builds",
      ],
    },
  ];

  const [selectedCourse, setSelectedCourse] = useState(courses[0]);

  return (
    <section className="bg-020C1B text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-left">
          <p className="text-green-400 font-semibold mb-4 tracking-[0.3em] uppercase">
            Catalog · 2026
          </p>
          <h1 className="text-5xl font-extrabold mb-4">Trainings</h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Six project-based courses. Pick one and start building.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            {courses.map((course, index) => (
              <div
                key={index}
                onClick={() => setSelectedCourse(course)}
                className={`cursor-pointer rounded-lg px-4 py-3 transition-all duration-300
                  ${selectedCourse.code === course.code
                    ? "bg-[#0B1628] border-l-4 border-green-400 text-white"
                    : "bg-[#0A1422] border-l-4 border-gray-700 text-gray-400 hover:border-green-400 hover:text-white hover:bg-[#0B1628]"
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

          <div className="bg-[#0B1628] rounded-3xl p-10 shadow-lg border border-gray-800">
            <h3 className="text-2xl font-bold mb-4">{selectedCourse.title}</h3>
            <p className="text-gray-400 text-sm mb-2">
              {selectedCourse.code} · {selectedCourse.level} · {selectedCourse.months}
            </p>
            <p className="text-gray-300 mb-6">{selectedCourse.description}</p>
            <h4 className="text-green-400 font-semibold mb-3">You'll leave able to:</h4>
            <ul className="list-disc list-inside text-gray-400 mb-6 space-y-1">
              {selectedCourse.outcomes.map((outcome, i) => (
                <li key={i}>{outcome}</li>
              ))}
            </ul>
            <p className="text-3xl font-extrabold text-green-400 mb-6">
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
    href={`/enroll/${selectedCourse.code}`}
    className="bg-green-400 text-black font-semibold px-6 py-2 rounded-md hover:bg-green-300 transition"
  >
    Enroll →
  </a>
</div>

          </div>
        </div>
      </div>
    </section>
  );
}
