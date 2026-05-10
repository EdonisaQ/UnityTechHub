import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <section className="bg-020C1B text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center bg-[#0B1628] text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            ● Enrollments open · Vushtrri
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
            Explore our <span className="text-green-400">tech</span> training programs
          </h1>
          <p className="text-gray-300 text-lg mb-8">
            Unity Tech HUB is the tech school of the future. We teach students and early-career developers the right skills to be ready for tomorrow.
          </p>
          <div className="flex flex-wrap gap-4">
            <NavLink
              to="/Trainings"
              className="bg-green-400 text-black font-semibold px-8 py-3 rounded-full hover:bg-green-300 transition-all duration-300 shadow-lg hover:scale-105"
            >
              See our courses
            </NavLink>
            <NavLink
              to="/Contact"
              className="bg-transparent border border-green-400 text-green-400 font-semibold px-8 py-3 rounded-full hover:bg-green-400 hover:text-black transition-all duration-300 shadow-lg hover:scale-105"
            >
              Book a visit
            </NavLink>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <img
            src="download.webp"
            alt="Unity Tech HUB classroom"
            className="rounded-3xl shadow-lg w-full max-w-lg object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
      <div className="mt-20 bg-gradient-to-r from-[#041C2E] to-[#0B1628] rounded-3xl p-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
        <StatItem end={200} label="Students trained" suffix="+" />
        <StatItem end={7} label="Courses offered" suffix="+" />
        <StatItem end={15} label="Active mentors" suffix="+" />
        <StatItem end={100} label="Project-based" suffix="%" />
      </div>
      <div className="mt-20">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">WHY US</p>
        <h2 className="text-4xl font-extrabold mb-10">Built like a studio. <span className="text-green-400">Taught like a craft.</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Practical Training", text: "Hands-on courses where you ship real projects, not just watch lectures." },
            { title: "1:1 Mentorship", text: "Working developers guide you through every milestone — code reviews included." },
            { title: "Modern Coworking", text: "A bright, collaborative space designed for builders and innovators." },
          ].map((item, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <div className="text-green-400 text-3xl mb-4">◆</div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">TRACKS</p>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-extrabold">What you can become</h2>
          <a href="/Trainings" className="text-green-400 font-medium hover:text-green-300 transition">All trainings →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { tag: "WEB", title: "Become a Frontend Developer", text: "HTML, CSS, JavaScript, React — from first pixel to deployed app." },
            { tag: "CODE", title: "Master Modern JavaScript", text: "ES2024, async patterns, modules, testing, and clean architecture." },
            { tag: "KIDS", title: "Programming for Kids", text: "Logic, creativity and Scratch-to-JavaScript pathways for ages 9–14." },
          ].map((track, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <span className="bg-green-900 text-green-400 text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block">{track.tag}</span>
              <h3 className="font-semibold text-lg mb-2">{track.title}</h3>
              <p className="text-gray-400 mb-4">{track.text}</p>
              <a href="#" className="text-green-400 font-medium hover:text-green-300 transition">Explore track →</a>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">HOW IT WORKS</p>
        <h2 className="text-4xl font-extrabold mb-4">From curious to hired in <span className="text-green-400">4 steps</span></h2>
        <p className="text-gray-400 mb-12">A structured path built around shipping, not memorizing.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { num: "01", title: "Apply", text: "Tell us your goals in a 5-minute application." },
            { num: "02", title: "Onboard", text: "Meet your mentor, set up your tools, join the cohort." },
            { num: "03", title: "Build", text: "Ship 4–6 real projects, reviewed line by line." },
            { num: "04", title: "Launch", text: "Polish your portfolio and land your first dev role." },
          ].map((step, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <h3 className="text-green-400 text-3xl font-extrabold mb-2">{step.num}</h3>
              <h4 className="font-semibold text-lg mb-2">{step.title}</h4>
              <p className="text-gray-400">{step.text}</p>
            </div>
          ))}
        </div>
      </div> 
      <div className="mt-20">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">CATALOG</p>
        <h2 className="text-4xl font-extrabold mb-10">Our courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { months: "6 months", level: "BEGINNER", title: "Frontend Basics", price: "45 €/mo" },
            { months: "5 months", level: "INTERMEDIATE", title: "Frontend Advanced", price: "67 €/mo" },
            { months: "4 months", level: "INTERMEDIATE", title: "JavaScript Advanced", price: "67 €/mo" },
            { months: "4 months", level: "ADVANCED", title: "ReactJS", price: "67 €/mo" },
          ].map((course, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <div className="flex justify-between items-center mb-4">
                <span className="text-green-400 text-sm font-semibold">{course.months}</span>
                <span className="text-gray-400 text-xs border border-gray-700 px-3 py-1 rounded-full">{course.level}</span>
              </div>
              <h3 className="font-semibold text-lg mb-4">{course.title}</h3>
              <h4 className="text-3xl font-extrabold text-green-400 mb-2">{course.price}</h4>
              <p className="text-gray-400 text-sm">10% off →</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">VOICES</p>
        <h2 className="text-4xl font-extrabold mb-10">Students, in their own words</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { quote: "I came in not knowing what a function was. Six months later I deployed my first app to real users.", name: "Erza M.", course: "Frontend Basics" },
            { quote: "The mentors actually code for a living. Every review made my projects sharper.", name: "Edonisa Q.", course: "ReactJS" },
            { quote: "The coworking space turned classmates into a real team. We still build together.", name: "Albion B.", course: "JS Advanced" },
          ].map((voice, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <p className="text-green-400 text-3xl mb-4">“</p>
              <p className="text-gray-300 mb-6">{voice.quote}</p>
              <p className="font-semibold text-white">{voice.name} <span className="text-gray-400">· {voice.course}</span></p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-green-400 font-semibold mb-3 tracking-widest">FAQ</p>
          <h2 className="text-4xl font-extrabold mb-4">Quick answers before you <span className="text-green-400">apply</span></h2>
          <p className="text-gray-400 mb-8">Still curious? Drop us a message — we usually reply within a day.</p>
<NavLink
  to="/Contact"
  className="bg-transparent border border-green-400 text-green-400 font-semibold px-6 py-3 rounded-full hover:bg-green-400 hover:text-black transition-all duration-300 shadow-lg hover:scale-105"
>
  Ask a question here
</NavLink>
        </div>
        <div className="space-y-6">
          {[
            { q: "Do I need experience to start?", a: "No. Frontend Basics assumes zero coding background — we start from the very first line of HTML." },
            { q: "How are classes delivered?", a: "In-person at our Vushtrri campus, with a hybrid option for select cohorts. Always small groups." },
            { q: "What do I leave with?", a: "A portfolio of 4–6 deployed projects, a polished CV, and a mentor network you can keep tapping." },
          ].map((item, i) => (
            <FAQItem key={i} question={item.q} answer={item.a} />
          ))}
        </div>
      </div>

      <div className="mt-20 max-w-7xl mx-auto bg-gradient-to-r from-[#041C2E] to-[#0B1628] rounded-3xl p-12 shadow-lg text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to define your <span className="text-green-400">future?</span></h2>
        <p className="text-gray-400 mb-8">Join the next cohort and start your journey from beginner to professional developer.</p>
<div className="flex flex-wrap justify-center gap-4">
  <NavLink
    to="/Trainings"
    className="bg-green-400 text-black font-semibold px-8 py-3 rounded-full hover:bg-green-300 transition-all duration-300 shadow-lg hover:scale-105"
  >
    Enroll now
  </NavLink>

  <NavLink
    to="/AboutUs"
    className="bg-transparent border border-green-400 text-green-400 font-semibold px-8 py-3 rounded-full hover:bg-green-400 hover:text-black transition-all duration-300 shadow-lg hover:scale-105"
  >
    About us
  </NavLink>
</div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="bg-[#0B1628] rounded-3xl p-6 cursor-pointer transition hover:bg-[#041C2E]"
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">{question}</h3>
        <span className="text-green-400 text-xl font-bold">{open ? "-" : "+"}</span>
      </div>
      {open && (
        <p className="text-gray-400 mt-4 transition-all duration-300">{answer}</p>
      )}
    </div>
  );
}
function StatItem({ end, label, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 3500; 
    const stepTime = Math.abs(Math.floor(duration / end));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div>
      <h3 className="text-4xl font-extrabold text-green-400">
        {count}
        {suffix}
      </h3>
      <p className="text-gray-400">{label}</p>
    </div>
  );
}
