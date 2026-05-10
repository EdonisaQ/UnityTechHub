import {} from "react";
import { NavLink } from "react-router-dom";

export default function About() {
  return (
    <section className="bg-020C1B text-white py-20 px-6 space-y-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-green-400 font-semibold mb-3 tracking-widest">
            CHAPTER 01 — WHY WE EXIST
          </p>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
            We're not <span className="text-green-400 italic">a school.</span>
            <br />
            We're a workshop with a coffee machine.
          </h1>
        </div>
        <div>
          <p className="text-gray-300 text-lg mb-8">
            Unity Tech HUB is a coworking floor, a training program and a
            stubborn little community in Vushtrri, Kosovo — trying to prove that
            you can become a real developer without leaving home.
          </p>
          <div className="flex flex-wrap gap-4">
            <NavLink
              to="/Trainings"
              className="bg-green-400 text-black font-semibold px-8 py-3 rounded-full hover:bg-green-300 transition-all duration-300 shadow-lg hover:scale-105"
            >
              See programs
            </NavLink>
            <NavLink
              to="/Contact"
              className="bg-transparent border border-green-400 text-green-400 font-semibold px-8 py-3 rounded-full hover:bg-green-400 hover:text-black transition-all duration-300 shadow-lg hover:scale-105"
            >
              Visit the hub
            </NavLink>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <p className="text-green-400 font-semibold mb-3 tracking-widest">
            CHAPTER 02
          </p>
          <h2 className="text-4xl font-extrabold mb-6">
            From a kitchen table to 320m².
          </h2>
          <img
            src="tr.webp"
            alt="Unity Tech HUB workspace"
            className="rounded-3xl shadow-lg w-full object-cover mb-6"
          />
        </div>
        <div className="text-gray-300 leading-relaxed space-y-6">
          <p>
            In 2024, four developers sat around a kitchen table in Vushtrri and
            complained for two hours straight. The complaint was always the
            same: every kid in town wanted to learn to code, and every "course"
            online was either gatekept, overpriced, or so disconnected from real
            work that it produced graduates who couldn't ship a contact form.
          </p>
          <p>
            By the end of the night, the complaint had turned into a whiteboard.
            By the end of the month, the whiteboard had turned into a lease. The
            first cohort was eight students, three folding chairs, and a Wi-Fi
            router we honestly couldn't afford.
          </p>
          <p>
            Only one year later we have a 320m² hub, two classrooms, a podcast
            room, an espresso machine that has probably paid for itself in
            retention alone, and the original whiteboard is{" "}
            still on the wall — we just refuse to clean it.
          </p>
          <p className=" bg-[#041C2E] border-l-4 border-green-400 pl-4 italic text-white mt-6">
            "If you can't get a job in tech in Vushtrri, we haven't done our
            job. So we keep doing the job."
            <br />
            <span className=" text-gray-400 text-sm">
              — Egzon, founder, probably for the 100th time this year
            </span>
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">
          CHAPTER 03 — HOW WE TEACH
        </p>
        <h2 className="text-4xl font-extrabold mb-10">
          Four principles we refuse to compromise on.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              num: "01",
              title: "Build, then read",
              text: "We start with a project, not a 400-page book. Theory shows up exactly when you need it.",
            },
            {
              num: "02",
              title: "Ship in public",
              text: "Every cohort presents demos. If it doesn't run on a real browser, it doesn't count.",
            },
            {
              num: "03",
              title: "Mentors, not lecturers",
              text: "Working developers review your code line by line — like at a real job.",
            },
            {
              num: "04",
              title: "Community first",
              text: "Alumni stay, mentor the next cohort, and hire each other. The hub keeps growing inward.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition"
            >
              <p className="text-green-400 font-semibold mb-2">{item.num}</p>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">
          CHAPTER 04
        </p>
        <h2 className="text-4xl font-extrabold mb-10">
          A day at the hub, hour by hour.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { time: "08:30", title: "Doors open", text: "Espresso machine warms up, early birds claim window seats." },
            { time: "10:00", title: "Cohort stand-up", text: "Each student says yesterday's win and today's blocker." },
            { time: "12:30", title: "Lunch & code review", text: "Mentors walk through a real PR on the projector." },
            { time: "15:00", title: "Build blocks", text: "Quiet hours. Headphones on. Ship something today." },
            { time: "18:00", title: "Open hub", text: "Freelancers, alumni, kids' programming class — the door stays open." },
            { time: "21:00", title: "Last commit", text: "We close when the last laptop closes. (Yes, it happens.)" },
          ].map((item, i) => (
            <div key={i} className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
              <p className="text-green-400 font-semibold mb-2">{item.time}</p>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <p className="text-green-400 font-semibold mb-3 tracking-widest">
          CHAPTER 05 — MYTHS WE HATE
        </p>
        <h2 className="text-4xl font-extrabold mb-10">
          Three things people get wrong about us.
        </h2>
        <div className="space-y-6">
          {[
            {
              myth: "You need a CS degree to start.",
              truth: "Half our students come from totally different fields. Curiosity beats credentials.",
            },
            {
              myth: "Coding is a solo activity.",
              truth: "It's the most collaborative thing we do. You'll pair, review and present every week.",
            },
            {
              myth: "Kosovo is too small for tech.",
              truth: "Talent is everywhere. The hub proves you can ship from Vushtrri to the world.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#0B1628] rounded-3xl p-6 shadow-lg hover:shadow-green-400/20 transition"
            >
              <h3 className="text-green-400 font-semibold mb-2">Myth: {item.myth}</h3>
              <p className="text-gray-400">Truth: {item.truth}</p>
            </div>
          ))}
        </div>
      </div>
<div className="max-w-7xl mx-auto">
  <p className="text-green-400 font-semibold mb-3 tracking-widest">
    CHAPTER 06 — HUMANS
  </p>
  <h2 className="text-4xl font-extrabold mb-10">
    The people who'll annoy you into becoming better.
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
    {[
      {
        initials: "EU",
        name: "Egzon Uka",
        role: "Ceo & Software Engineer",
        quote:
          "Once shipped a side project at 3am and called it 'production-ready'.",
      },
      {
        initials: "KD",
        name: "Korab D.",
        role: "Full-stack developer",
        quote: "Has opinions about CSS. Strong ones. Mostly correct.",
      },
      {
        initials: "EP",
        name: "Egzona P.",
        role: "Programming for Ages 10-14",
        quote:
          "Knows every café in Vushtrri. Picks them by Wi-Fi quality.",
      },
      {
        initials: "AM",
        name: "Albion M.",
        role: "Back-End Developer",
        quote:
          "Believes 'it works on my machine' is a personal failure.",
      },
    ].map((person, i) => (
      <div
        key={i}
        className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition text-center lg:text-left"
      >
        <div className="flex justify-center lg:justify-start mb-6">
          <div className="bg-gradient-to-b from-green-700 to-green-900 text-green-400 font-bold text-2xl rounded-2xl w-24 h-24 flex items-center justify-center">
            {person.initials}
          </div>
        </div>
        <h3 className="font-semibold text-lg mb-1">{person.name}</h3>
        <p className="text-green-400 text-sm mb-3">{person.role}</p>
        <p className="text-gray-400 italic text-sm">"{person.quote}"</p>
      </div>
    ))}
  </div>
</div>

<div className="max-w-7xl mx-auto">
  <p className="text-green-400 font-semibold mb-3 tracking-widest">
    CHAPTER 07 — FIND US
  </p>
  <h2 className="text-4xl font-extrabold mb-10">
    A small street, a big door, a green sign.
  </h2>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
      <h3 className="text-green-400 font-semibold mb-3">ADDRESS</h3>
      <p className="text-white font-medium mb-1">
        Rruga Dëshmorët e Kombit
      </p>
      <p className="text-gray-400 mb-4">42000 Vushtrri, Kosovo</p>
      <a
        href="https://maps.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-400 font-medium hover:text-green-300 transition"
      >
        Open in Google Maps →
      </a>
    </div>

    <div className="bg-[#0B1628] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
      <h3 className="text-green-400 font-semibold mb-3">HOURS</h3>
      <p className="text-white font-medium mb-1">Mon - Fri</p>
      <p className="text-gray-400 mb-3">09:00 - 19:00</p>
      <p className="text-white font-medium mb-1">Saturday</p>
      <p className="text-gray-400 mb-3">10:00 - 14:00</p>
      <p className="text-white font-medium mb-1">Sunday</p>
      <p className="text-gray-400 mb-3">By event</p>
      <p className="text-gray-400 text-sm">
        During cohort weeks we close when the last person leaves. Honestly.
      </p>
    </div>
    <div className="bg-gradient-to-b from-[#0B1628] to-[#041C2E] rounded-3xl p-8 shadow-lg hover:shadow-green-400/20 transition">
      <h3 className="text-green-400 font-semibold mb-3">GETTING HERE</h3>
      <div className="space-y-2 text-gray-300">
        <div className="flex justify-between">
          <span>City center</span>
          <span className="text-gray-400">5 min walk</span>
        </div>
        <div className="flex justify-between">
          <span>Clock Tower</span>
          <span className="text-gray-400">7 min walk</span>
        </div>
        <div className="flex justify-between">
          <span>Train station</span>
          <span className="text-gray-400">12 min walk</span>
        </div>
        <div className="flex justify-between">
          <span>Pristina (capital)</span>
          <span className="text-gray-400">25 min by car</span>
        </div>
        <div className="flex justify-between">
          <span>Pristina Airport</span>
          <span className="text-gray-400">40 min by car</span>
        </div>
      </div>
    </div>
  </div>
  <p className="text-gray-400 mt-10 leading-relaxed">
    The hub sits between a gym and a café called Manate. If you
    smell the espresso before you see the green sign, you're already there.
    and yes — the door is unlocked during open hours, just walk in.
  </p>
</div>
    </section>
  );
}
