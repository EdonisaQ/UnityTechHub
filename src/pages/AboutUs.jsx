import React from 'react';
export default function AboutUs() {
  return (
    <section className="bg-[#041C2E] text-white py-28 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold leading-tight">
            About <span className="text-[#00bf8f]">Unity Tech HUB</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            We are more than just a tech school — we are a community of builders,
            dreamers, and innovators. Our mission is to empower the next generation
            with skills in coding, design, and entrepreneurship, right here in Vushtrri.
          </p>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <span className="text-[#00bf8f] text-xl">•</span> Hands-on trainings with real projects
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#00bf8f] text-xl">•</span> Coworking space for collaboration
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#00bf8f] text-xl">•</span> Mentorship from industry experts
            </li>
            <li className="flex items-center gap-3">
              <span className="text-[#00bf8f] text-xl">•</span> Community events & hackathons
            </li>
          </ul>
          <div className="mt-6">
            <a
              href="/Trainings"
              className="inline-block bg-[#00bf8f] text-[#041C2E] font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-[#00d9a3] transition"
            >
              Explore Trainings →
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(0,191,143,0.25)] border border-[#1a2a3a]">
          <img
            src="tr.webp"
            alt="Unity Tech Hub Office"
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md rounded-xl p-4 flex justify-around items-center">
            <div className="text-center ml-5">
              <p className="text-[#00bf8f] font-bold text-lg">500+</p>
              <p className="text-xs text-gray-200">Graduates</p>
            </div>
            <div className="text-center">
              <p className="text-[#00bf8f] font-bold text-lg">Kosovo</p>
              <p className="text-xs text-gray-200">Based in</p>
            </div>
            <div className="text-center">
              <p className="text-[#00bf8f] font-bold text-lg">2020</p>
              <p className="text-xs text-gray-200">Founded</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-20 mt-20">
        <h1 className="text-5xl font-extrabold text-left mb-12">
          Our <span className="text-[#00bf8f]">Journey</span>
        </h1>
        <div className="space-y-12">
          {[
            { year: '2023', text: 'Hackathons and meetups transformed our hub into a buzzing ecosystem of collaboration and creativity.' },
            { year: '2024', text: 'Expansion of our coworking space brought together freelancers, startups, and students under one roof — united by ambition.' },
            { year: '2025', text: 'Partnerships with mentors gave our learners access to global knowledge and opportunities.' },
            { year: '2026', text: 'Today, Unity Tech HUB stands as a symbol of growth, resilience, and innovation — a place where tomorrow’s leaders are built.' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-6">
              <span className="text-[#00bf8f] font-bold text-xl">{item.year}</span>
              <p className="text-gray-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
<div className="max-w-7xl mx-auto py-24 px-6">
  <div className="mb-16 text-left">
    <span className="uppercase tracking-widest text-[#00bf8f] font-semibold">
      Our Space
    </span>
    <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mt-3">
      More than a <span className="text-[#00bf8f]">classroom.</span>
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="md:col-span-2 relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
      <img
        src="tr.webp"
        alt="Coworking Space"
        className="object-cover w-full h-80 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#041C2E]/90 via-[#041C2E]/40 to-transparent" />
      <div className="absolute bottom-0 p-8">
        <h3 className="text-3xl font-bold text-white mb-3">Coworking Space</h3>
        <p className="text-gray-300 text-base md:text-lg max-w-xl">
          Modern, peaceful, and contemporary. Maximum flexibility with cutting-edge technology and a supportive community. Perfect for freelancers, entrepreneurs, and small teams.
        </p>
      </div>
    </div>
    <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 flex flex-col justify-between">
      <h3 className="text-2xl font-bold text-white mb-4">1-on-1 Mentoring</h3>
      <p className="text-gray-300 text-base md:text-lg leading-relaxed">
        Every student gets access to direct mentoring from instructors. Get unstuck faster, grow your skills, and build real confidence.
      </p>
    </div>
    <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 flex flex-col justify-between">
      <h3 className="text-2xl font-bold text-white mb-4">Live Classroom</h3>
      <p className="text-gray-300 text-base md:text-lg leading-relaxed">
        Real-time instruction in a physical classroom. Ask questions, collaborate with peers, and learn from instructors who are active in the industry.
      </p>
    </div>
    <div className="md:col-span-2 relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
      <img
        src="k.jpg"
        alt="Supportive Community"
        className="object-cover w-full h-80 opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#041C2E]/90 via-[#041C2E]/40 to-transparent" />
      <div className="absolute bottom-0 p-8">
        <h3 className="text-3xl font-bold text-white mb-3">Supportive Community</h3>
        <p className="text-gray-300 text-base md:text-lg max-w-xl">
          Join thousands of students and alumni building their careers together. Network, collaborate on projects, and grow alongside Kosovo's next generation of tech talent.
        </p>
      </div>
    </div>
  </div>
</div>
<div className="max-w-7xl mx-auto py-24 px-6">
   <h2 className="text-5xl font-extrabold mb-14 text-left leading-tight">
    People who'll annoy you <br /> into becoming <span className="text-[#00bf8f]">better</span>.
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
    {[
      {
        img: "/ourteamimg/egzon.webp",
        name: "Egzon Uka",
        role: "CEO & Software Engineer",
        quote: "“If you can’t get a job in tech in Vushtrri, we haven’t done our job.”",
      },
      {
        img: "/ourteamimg/korab.jpg",
        name: "Korab D.",
        role: "Full-stack Developer",
        quote: "“CSS is not just styling — it’s architecture.”",
      },
      {
        img: "/ourteamimg/egzona.webp",
        name: "Egzona P.",
        role: "Programming for Ages 10-14",
        quote: "“Kids code faster when the Wi-Fi is strong.”",
      },
      {
        img: "/ourteamimg/albion.webp",
        name: "Albion M.",
        role: "Back-End Developer",
        quote: "“If it only works on your machine, it doesn’t work.”",
      },
    ].map((person, i) => (
      <div
        key={i}
        className="bg-[#0B1628] rounded-3xl p-10 shadow-xl hover:shadow-[#00bf8f]/30 transition text-center"
      >
        <div className="flex justify-center mb-6">
          <img
            src={person.img}
            alt={person.name}
            loading="lazy"
            className="w-32 h-40 rounded-full object-cover object-top shadow-md hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="font-semibold text-lg mb-1">{person.name}</h3>
        <p className="text-[#00bf8f] text-sm mb-3">{person.role}</p>
        <p className="text-gray-400 italic text-sm">{person.quote}</p>
      </div>
    ))}
  </div>
</div>
<div className="max-w-4xl mx-auto mt-24 text-center bg-[#0B1628] rounded-3xl p-12 shadow-xl">
  <h2 className="text-4xl font-extrabold mb-6 text-white">
    Ready to <span className="text-[#00bf8f]">start your journey?</span>
  </h2>
  <p className="text-gray-300 mb-8 text-lg">
    Join our community of innovators and builders. Explore trainings, meet mentors, and grow your career.
  </p>
  <a
    href="/contact"
    className="inline-block bg-[#00bf8f] text-[#041C2E] font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-[#00d9a3] transition"
  >
    Get Started →
  </a>
</div>


</section>
);
}
