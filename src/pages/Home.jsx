
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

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
      <div className="flex flex-col md:flex-row items-center justify-center w-full">
        <div className="md:w-1/2 w-full space-y-6 md:pl-20">
          <div className="inline-flex items-center bg-[#0B1628] text-[#00e6a0] px-4 py-2 rounded-full text-sm font-medium mb-6">
            ● Enrollments open in Vushtrri
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Build Your Future in <br />
            <span className="text-[#00e6a0]">Technology</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl">
            Master the most in-demand skills in software engineering, AI, and digital design with hands‑on projects and expert mentorship.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">

<NavLink
  to="/trainings"
  className="bg-[#00e6a0] hover:bg-[#00bf8f] text-[#041C2E] font-semibold px-6 py-3 rounded-full transition-all"
>
  Explore Courses →
</NavLink>

<NavLink
  to="/contact"
  className="bg-transparent border border-[#00e6a0] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#00e6a0]/10 transition-all"
>
  Join Community
</NavLink>
          </div>
        </div>

        <div className="md:w-1/2 w-full flex justify-center mt-10 md:mt-0">
          <img
            src="/download.webp"
            alt="Technology Illustration"
            className="w-[90%] max-w-lg drop-shadow-2xl rounded-3xl border border-[#13232f]"
          />
        </div>
      </div>

<div className="w-full mt-20 max-w-7xl mx-auto">
  <div className="bg-[#0B1628] rounded-3xl p-10 border border-[#13232f] shadow-lg">
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
      <StatItem end={98} label="Job Placement" suffix="%" />
      <StatItem end={450} label="Tech Partners" suffix="+" />
      <StatItem end={25} label="Graduates" suffix="k" />
      <StatItem end={150} label="Expert Mentors" suffix="+" />
    </div>
  </div>
</div>

      <div className="max-w-7xl mx-auto py-24 px-6">
  <div className="mb-16 text-left">
    <span className="uppercase tracking-widest text-[#00bf8f] font-semibold">
      Course Catalog
    </span>
    <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mt-3">
      Learn What <span className="text-[#00bf8f]">Matters.</span>
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className="md:col-span-2 relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
  <img
    src="test.png"
    alt="Frontend Basics"
    className="object-cover w-full h-80 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

  <div className="absolute bottom-0 p-8">
    <h3 className="text-3xl font-bold text-white mb-3">Frontend Basics</h3>
    <p className="text-gray-300 text-base md:text-lg max-w-xl">
      HTML · CSS · JavaScript <br/>
      6 months · Level: Beginner → Advanced.<br/>
      Build complete web applications from scratch to advanced.
    </p>
  </div>
</div>

<div className="relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
  <img
    src="test.png"
    alt="React.js"
    className="object-cover w-full h-72 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

  <div className="absolute bottom-0 p-6">
    <h3 className="text-2xl font-bold text-white mb-2">React.js</h3>
    <p className="text-gray-300 text-sm md:text-base mb-3">
      Component-based UI · SPAs
    </p>
    <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
      <span>4 months - Intermediate</span>
    </div>
    <span className="text-[#00e6a0] font-bold text-sm mb-4 block">€75</span>
  </div>
</div>

<div className="relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
  <img
    src="test.png"
    alt="Python + React.js"
    className="object-cover w-full h-72 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

  <div className="absolute bottom-0 p-6">
    <h3 className="text-2xl font-bold text-white mb-2">Python + React.js</h3>
    <p className="text-gray-300 text-sm md:text-base mb-3">
      Django · REST API · React Components
    </p>
    <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
      <span>6 months - Intermediate</span>
    </div>
    <span className="text-[#00e6a0] font-bold text-sm mb-4 block">€405</span>
  </div>
</div>

<div className="relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
  <img
    src="test.png"
    alt="UI/UX Design"
    className="object-cover w-full h-72 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
  
  <div className="absolute bottom-0 p-6">
    <h3 className="text-2xl font-bold text-white mb-2">UI/UX Design</h3>
    <p className="text-gray-300 text-sm md:text-base mb-3">
      Figma · Prototyping · User Research
    </p>
    <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
      <span>3 months - Beginner</span>
    </div>
    <span className="text-[#00e6a0] font-bold text-sm mb-4 block">€55</span>
  </div>
</div>

<div className="relative rounded-[2rem] overflow-hidden border border-[#1a2a3a] shadow-xl hover:shadow-[#00bf8f]/20 group">
  <img
    src="test.png"
    alt="Cybersecurity Fundamentals"
    className="object-cover w-full h-72 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
  />
  
  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
  
  <div className="absolute bottom-0 p-6">
    <h3 className="text-2xl font-bold text-white mb-2">Cybersecurity Fundamentals</h3>
    <p className="text-gray-300 text-sm md:text-base mb-3">
      Network Security · Ethical Hacking · Risk Management
    </p>
    <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
      <span>4 months - Beginner</span>
    </div>
    <span className="text-[#00e6a0] font-bold text-sm mb-4 block">€69</span>
  </div>
</div>


  </div>
<div className="max-w-7xl mx-auto py-24 px-6">
  <div className="w-full h-[2px] bg-[#1a2a3a] mb-16"></div>

  <div className="mb-12 text-left">
    <span className="uppercase tracking-widest text-[#00bf8f] font-semibold">
      Our Student Stories
    </span>
    <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mt-3">
      Real outcomes, <span className="text-[#00bf8f]">real graduates.</span>
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl flex flex-col justify-between">
      <div>
        <div className="text-[#00e6a0] text-lg mb-4">★★★★★</div>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          “UnityTechHub gave me everything I needed to land my first developer job.
          The instructors don’t just teach — they mentor you through real projects that matter.”
        </p>
        <h4 className="text-white font-semibold text-base">Erza Dallku</h4>
        <p className="text-gray-400 text-xs">Frontend Developer @ TruDev</p>
      </div>
      <p className="text-[#00bf8f] text-xs mt-2">Frontend Basics</p>
    </div>

    <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl flex flex-col justify-between">
      <div>
        <div className="text-[#00e6a0] text-lg mb-4">★★★★★</div>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
            “Python analytics course gave me the confidence to apply for data roles. Within weeks of graduating, I was hired
        as a junior analyst.”
        </p>
        <h4 className="text-white font-semibold text-base">Abit Hyseni</h4>
        <p className="text-gray-400 text-xs">Full-Stack Intern</p>
      </div>
      <p className="text-[#00bf8f] text-xs mt-2">React Js ,Python </p>

    </div>
        <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl flex flex-col justify-between">
      <div>
        <div className="text-[#00e6a0] text-lg mb-4">★★★★★</div>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          “I joined with no design background. After completing the UI/UX track, I landed my first job as a product designer.
        The mentorship was life-changing.”
        </p>
        <h4 className="text-white font-semibold text-base">Viola Hyseni</h4>
        <p className="text-gray-400 text-xs">Graphic , UI/UX Designer</p>
      </div>
        <p className="text-[#00bf8f] text-xs mt-2">UI/UX designer</p>

    </div>
        <div className="bg-[#0B1628] rounded-[2rem] p-8 border border-[#1a2a3a] shadow-xl flex flex-col justify-between">
      <div>
        <div className="text-[#00e6a0] text-lg mb-4">★★★★★</div>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          “Coming from zero coding experience, I was nervous. But within 6 months I built 4 full projects and got hired.
          The community here is incredible.”
        </p>
        <h4 className="text-white font-semibold text-base">Erion Hyseni </h4>
        <p className="text-gray-400 text-xs">Junior Full-Stack Developer</p>
      </div>
       <p className="text-[#00bf8f] text-xs mt-2">Frontend Basics</p>

    </div>
  </div>
</div>
<div className="max-w-7xl mx-auto py-12 px-6">

  <div className="w-full h-[2px] bg-[#1a2a3a] mb-16"></div>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
    <div>
    
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-6">
        Start your journey today
      </h2>
  <p className="text-gray-300 text-base mt-4 max-w-lg leading-loose">
  Have questions about our courses? <br/>
  Curious which program fits your career goals best? <br/>
  Ready to enroll and take the next step? <br/>
  Drop us a message and our team will guide you through the process. <br/>
  We reply within 24 hours and make sure you get all the information you need.
</p>

    </div>

    <div className="bg-[#0B1628] rounded-2xl p-8 border border-[#1a2a3a] shadow-xl space-y-6">
      <div>
        <h4 className="text-[#00bf8f] font-semibold mb-1">Address</h4>
        <p className="text-gray-300 text-sm">Rruga Dëshmorët e Kombit</p>
        <p className="text-gray-300 text-sm">Vushtrri, Kosovo</p>
      </div>
      <div>
        <h4 className="text-[#00bf8f] font-semibold mb-1">Phone</h4>
        <p className="text-gray-300 text-sm">
          <a href="tel:+38348235166" className="hover:text-[#00bf8f]">
            +383 48 235 166
          </a>
        </p>
      </div>
      <div>
        <h4 className="text-[#00bf8f] font-semibold mb-1">Email</h4>
        <p className="text-gray-300 text-sm">
          <a href="mailto:unitytechhub@gmail.com" className="hover:text-[#00bf8f]">
            unitytechhub@gmail.com
          </a>
        </p>
      </div>

      <NavLink
        to="/contact"
        className="inline-block bg-[#00bf8f] hover:bg-[#00e6a0] text-[#041C2E] font-bold px-8 py-3 rounded-full transition-all mt-6"
      >
        Enroll →
      </NavLink>
    </div>
  </div>
</div>




  </div>
    </section>
  );
};

export default Home;