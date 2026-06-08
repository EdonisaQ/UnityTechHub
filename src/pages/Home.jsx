import { NavLink } from "react-router-dom";

import React, { useState, useEffect } from "react";

function StatItem({ end, label, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2500;
    const stepTime = Math.abs(Math.floor(duration / end));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center">
      <h3 className="text-4xl font-extrabold text-[#00e6a0]">
        {count}{suffix}
      </h3>
      <p className="text-gray-300 uppercase tracking-widest text-sm mt-2">
        {label}
      </p>
    </div>
  );
}

const Home = () => {
  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-[#041C2E] via-[#0B1628] to-[#003322] flex flex-col items-center justify-center px-16 py-32 text-white">
      
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-center w-full">
        {/* Left */}
        <div className="md:w-1/2 w-full space-y-6 md:pl-20">
          <div className="inline-flex items-center bg-[#0B1628] text-[#00e6a0] px-4 py-2 rounded-full text-sm font-medium mb-6">
            ● Enrollments open in Vushtrri
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Build Your Future in <br />
            <span className="text-[#00e6a0]">Technology</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl">
            Master the most in-demand skills in software engineering, AI, and
            digital design with hands-on projects and expert mentorship.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-[#00e6a0] hover:bg-[#00bf8f] text-[#041C2E] font-semibold px-6 py-3 rounded-full transition-all">
              Explore Courses →
            </button>
            <button className="bg-transparent border border-[#00e6a0] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#00e6a0]/10 transition-all">
              Join Community
            </button>
          </div>

          <div className="flex items-center gap-3 pt-6">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-purple-500"></div>
              <div className="w-8 h-8 rounded-full bg-blue-500"></div>
              <div className="w-8 h-8 rounded-full bg-cyan-500"></div>
              <div className="w-8 h-8 rounded-full bg-orange-500"></div>
            </div>
            <p className="text-gray-400 text-sm">
              Joined by <span className="font-semibold text-white">1200+</span>{" "}
              ambitious developers
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="md:w-1/2 w-full flex justify-center mt-10 md:mt-0">
          <img
            src="/download.webp"
            alt="Technology Illustration"
            className="w-[90%] max-w-lg drop-shadow-2xl rounded-3xl border border-[#13232f]"
          />
        </div>
      </div>

      {/* Stats Section */}
      <div className="w-full mt-20 bg-[#0B1628]/70 rounded-3xl p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-center backdrop-blur-sm max-w-7xl mx-auto">
        <StatItem end={98} label="Job Placement" suffix="%" />
        <StatItem end={450} label="Tech Partners" suffix="+" />
        <StatItem end={25} label="Graduates" suffix="k" />
        <StatItem end={150} label="Expert Mentors" suffix="+" />
      </div>

      {/* Courses Section */}
      <div className="mt-32 px-20 text-white">
        <p className="text-[#00e6a0] font-semibold mb-3 tracking-widest">OUR COURSES</p>
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-5xl font-extrabold">
            Skills that get <span className="text-[#00e6a0]">you hired.</span>
          </h2>
            <NavLink
      to="/trainings"
      className="border border-gray-600 text-white px-6 py-3 rounded-full hover:bg-[#00e6a0] hover:text-[#041C2E] transition-all"
    >
      See our courses -
    </NavLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              level: "BEGINNER",
              title: "Frontend Basics",
              desc: "From zero to advanced front-end. HTML, CSS, JavaScript — 6 projects plus a final capstone.",
              tags: ["HTML", "CSS", "JavaScript"],
              months: "6 months",
            },
            {
              level: "INTERMEDIATE",
              title: "JavaScript",
              desc: "Build modern web apps, server-side with Node.js, and mobile apps. Become a full-fledged developer.",
              tags: ["ES6+", "Node.js", "APIs"],
              months: "4 months",
            },
            {
              level: "INTERMEDIATE",
              title: "React",
              desc: "Master Facebook's UI library. Component architecture, Virtual DOM, and declarative UI patterns.",
              tags: ["React", "Hooks", "Redux"],
              months: "4 months",
            },
          ].map((course, i) => (
            <div
              key={i}
              className="bg-[#0B1628] rounded-[24px] p-8 border border-[#13232f] shadow-lg hover:shadow-[#00e6a0]/30 transition-all duration-300 flex flex-col justify-between h-[260px]"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#00e6a0] text-xs font-semibold uppercase tracking-widest">
                    {course.level}
                  </span>
                  {course.months && (
                    <span className="text-gray-400 text-xs bg-[#13232f] px-3 py-1 rounded-full">
                      {course.months}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-xl mb-3 text-white">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-3">
                  {course.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {course.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-gray-300 text-xs bg-[#13232f] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

{/* Our Instructors Section */}
<div className="mt-32 px-20 text-white">
  <div className="flex items-center justify-between mb-6">
    <div>
      <p className="text-[#00e6a0] font-semibold tracking-widest">OUR INSTRUCTORS</p>
      <h2 className="text-5xl font-extrabold">
        Professionals who <span className="text-[#00e6a0]">mentor you.</span>
      </h2>
    </div>

    {/* Link lart me NavLink */}
    <NavLink
      to="/ourteam"
      className="border border-gray-600 text-white px-6 py-3 rounded-full hover:bg-[#00e6a0] hover:text-[#041C2E] transition-all"
    >
      See all team -
    </NavLink>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {[
      {
        name: "Egzon Uka",
        role: "Software Engineer",
        bio: "Dynamic front-end developer focused on JavaScript, Angular, React. Portfolio spans e-commerce, maritime, and medical sectors.",
        tags: ["Html", "Css", "Javascript", "Angular", "React Js", "Wordpress"],
        img: "/ourteamimg/egzon.webp",
      },
      {
        name: "Korab Duklini",
        role: "Full-Stack Developer",
        bio: "High-impact instructor mastering JavaScript and Python. Trains students to build professional-grade applications with clear, hands-on lessons.",
        tags: ["Html", "Javascript", "TypeScript", "Python", "Tailwind"],
        img: "/ourteamimg/korab.jpg",
      },
      {
        name: "Drin Fejzullahu",
        role: "Frontend Engineer",
        bio: "Software developer with 4+ years of experience. Team lead with strong mentoring and communication skills, expert in React and Node.js.",
        tags: ["React", "Html", "Css", "Javascript", "Tailwind css", "Node Js"],
        img: "/ourteamimg/drin.jpg",
      },
    ].map((member, i) => (
      <NavLink
        key={i}
        to="/our-team"
        className="bg-[#0B1628] rounded-2xl p-8 border border-[#13232f] shadow-lg hover:shadow-[#00e6a0]/30 transition-all duration-300 flex flex-col items-center text-center"
      >
        {/* Foto */}
        <img
          src={member.img}
          alt={member.name}
          className={`w-24 h-24 rounded-full object-cover border-4 border-[#00e6a0] shadow-md mb-4 
            ${member.name === "Egzon Uka" ? "object-top mt-2" : "object-center"}`}
        />

        {/* Info */}
        <h3 className="text-xl font-bold text-white">{member.name}</h3>
        <p className="text-[#00e6a0] text-sm mb-3">{member.role}</p>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed">{member.bio}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 justify-center">
          {member.tags.map((tag, j) => (
            <span
              key={j}
              className="text-gray-300 text-xs bg-[#13232f] px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </NavLink>
    ))}
  </div>
</div>

{/* Footer Section */}
<div className="mt-32 px-20 py-10 text-center border-t border-gray-700 text-white">
  <p className="text-lg italic mb-3">
    "Learning today, leading tomorrow."
  </p>
  <p className="text-sm text-gray-400">
    Contact us: 
    <a href="tel:+355691234567" className="text-[#00e6a0] hover:underline ml-1">
      +355 69 123 4567
    </a>
  </p>
</div>

    </section>
  );
};

export default Home;
