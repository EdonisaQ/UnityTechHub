import React, { useState } from "react";

export default function OurTeam() {
  const instructors = [
  {
    name: "Egzon Uka",
    role: "Software Engineer",
    description:
      "Egzon Uka is a dynamic front-end developer with a strong focus on JavaScript as a core technology, alongside expertise in Angular, React. His portfolio spans industries such as e-commerce, regulatory compliance, maritime, and medical sectors. With proficiency in modern frameworks like SCSS, Tailwind CSS, Bootstrap, and advanced CMS integrations, Egzon consistently delivers seamless, high-performance digital solutions.",
    skills: ["Html", "Css", "Javascript", "Angular", "React Js", "WordPress"],
    img: "/ourteamimg/egzon.webp",
  },
  {
    name: "Korab Duklini",
    role: "Full-Stack Developer",
    description:
      "Korab is a high-impact programming instructor with deep expertise in modern web development and backend technologies. Mastering JavaScript and Python, he trains students to build professional-grade applications and think like real software engineers. With solid industry experience, he delivers clear, structured, and hands-on lessons that turn complex concepts into practical skills.",
    skills: ["Html", "Javascript", "TypeScript", "Python", "Django", "Css", "Tailwind"],
    img: "/ourteamimg/korab.jpg",
  },
  {
    name: "Drin Fejzullahu",
    role: "Frontend Engineer",
    description:
      "Drini is a software developer with over 4 years of experience. He has worked on a wide range of applications, in collaboration with local and international clients. His current role as a team lead has influenced not only the development of technical skills, but also interpersonal skills, such as mentoring and communication.",
    skills: ["React", "Html", "Css", "Javascript", "Tailwind css", "Node Js"],
    img: "/ourteamimg/drin.jpg",
  },
  {
    name: "Egzona Pantina",
    role: "Programming for Ages 10–14",
    description:
      "Egzona Pantina is a professional with a strong academic background and extensive experience in the field of technology. She has completed her Bachelor’s degree in Telecommunications and her Master’s degree in Data Science. With dedication and passion for teaching, she has successfully led trainings for young people, helping them develop practical skills in the most contemporary technologies.",
    skills: ["Html", "Css", "Javascript", "Vue Js", "Python", "Coding for kids", "Data Science"],
    img: "/ourteamimg/egzona.webp",
  },
  {
    name: "Albion Merovci",
    role: "Back-End Developer",
    description:
      "Albion Merovci is a .NET developer with deep expertise in C#, ASP.NET Core, and cloud-based application architecture. He specializes in building scalable, high-performance .NET systems using modern development practices. With a strong focus on clean code and real-world problem solving, Albion shares his knowledge and experience through technical content aimed at helping developers grow.",
    skills: [".NET", "Html", "Css", "Javascript", "Mobile"],
    img: "/ourteamimg/albion.webp",
  },
  {
    name: "Fidan Ymeri",
    role: "Full-Stack Developer",
    description:
      "Fidan Ymeri is a Full-Stack Developer with 7+ years of experience building modern, scalable software for private companies and public institutions. He focuses on Angular, .NET, and Laravel, with additional experience in ReactJS and Node.js. Skilled in system architecture, clean code, and cloud deployments on Azure and AWS.",
    skills: ["Laravel", "WordPress", ".NET", "React Js", "Angular"],
    img: "/ourteamimg/fidan.webp",
  },
  {
    name: "Liridon Miftari",
    role: "JAVA Back-End Developer",
    description:
      "Liridon Miftari is a skilled backend developer with 6+ years of experience in Java technologies. He specializes in building scalable, maintainable systems using architecture, with expertise in Spring Boot and Quarkus. Known for clean code and problem-solving skills, Liridon delivers high-performance solutions that align with business and technical needs.",
    skills: ["JAVA"],
    img: "/ourteamimg/liridon.webp",
  },
  {
    name: "Pellumb Rashica",
    role: "Full-Stack Developer",
    description:
      "Pëllumb Rashica is 20 years old, works at BrandOne Marketing GmbH and is a second-year Computer Science student at Universum College. He has gained experience in web development and project management, constantly developing professionally.",
    skills: ["React", "Angular", "TypeScript", "WordPress"],
    img: "/ourteamimg/pellumb.webp",
  },
];


  const [index, setIndex] = useState(0);
  const next = () => setIndex((index + 1) % instructors.length);
  const prev = () => setIndex((index - 1 + instructors.length) % instructors.length);

  const inst = instructors[index];

  return (
    <main>
      {/* Div Meet Our Team */}
      <div className="bg-[#041C2E] text-white py-24 px-6">
        <div className="max-w-6xl mx-auto mb-16 text-left">
          <p className="text-[#00bf8f] font-semibold tracking-[0.25em] uppercase mb-4">
            Meet Our Team
          </p>
          <h1 className="text-5xl font-extrabold leading-tight">
            Instructors who <span className="text-[#00bf8f]">actually build.</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-2xl">
            A passionate team of developers, designers, and innovators shaping the future of digital experiences.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Foto majtas */}
          <div className="rounded-[36px] overflow-hidden w-full h-[520px] lg:h-[560px] flex items-center justify-center">
            <img
              src={inst.img}
              alt={inst.name}
              className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>

          {/* Teksti djathtas */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold">{inst.name}</h1>
            <p className="text-gray-300 text-lg font-medium">{inst.role}</p>
            <p className="text-gray-400 leading-relaxed max-w-md">{inst.description}</p>

            <div className="flex flex-wrap gap-3">
              {inst.skills.map((skill, i) => (
                <span
                  key={i}
                  className="bg-[#0B1628] text-gray-200 px-3 py-1 rounded-full text-sm border border-[#1a2a3a]"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-6 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-[#1a2a3a] flex items-center justify-center hover:border-[#00bf8f] transition">
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button onClick={next} className="w-10 h-10 rounded-full border border-[#1a2a3a] flex items-center justify-center hover:border-[#00bf8f] transition">
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

{/* Div Coworking */}
<div className="bg-[#041C2E] text-white py-28 px-8">
  {/* Header majtas */}
  <div className="max-w-6xl mx-auto mb-20 text-left">
    <p className="text-[#00bf8f] font-semibold tracking-[0.25em] uppercase mb-4">
      Coworking
    </p>
    <h1 className="text-5xl font-extrabold leading-tight mb-6">
      A space built for <span className="text-[#00bf8f]">builders</span>
    </h1>
    <p className="text-gray-300 text-lg max-w-3xl">
      Our coworking hub offers flexible options for every type of creator —
      whether you thrive in an open collaborative environment or prefer the
      focus of a private office. Choose the plan that fits your workflow and
      join a community that shares your ambition.
    </p>
  </div>

  {/* Foto majtas + tekst djathtas */}
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
    {/* Foto majtas */}
    <div className="lg:w-1/2 w-full rounded-3xl overflow-hidden shadow-[0_0_25px_rgba(0,191,143,0.25)] border border-[#1a2a3a]">
      <img
        src="coworking.webp"
        alt="Coworking space at Unity Tech HUB"
        className="w-full h-[480px] object-cover object-center"
      />
    </div>

    {/* Teksti djathtas */}
    <div className="lg:w-1/2 w-full space-y-6">
      <h2 className="text-3xl font-bold text-[#00bf8f] mb-4">Why Choose Us</h2>
      <p className="text-gray-300 text-lg leading-relaxed">
        Work in a space that inspires creativity and collaboration. Whether you
        need a quiet corner to focus or a lively environment to share ideas,
        our coworking area adapts to your needs.
      </p>
      <ul className="space-y-4 text-gray-400">
        <li className="flex items-center gap-3"><span className="text-[#00bf8f] text-xl">•</span>Fast Wi‑Fi & ergonomic desks</li>
        <li className="flex items-center gap-3"><span className="text-[#00bf8f] text-xl">•</span>Quiet zones and meeting rooms</li>
        <li className="flex items-center gap-3"><span className="text-[#00bf8f] text-xl">•</span>Coffee, snacks & community events</li>
        <li className="flex items-center gap-3"><span className="text-[#00bf8f] text-xl">•</span>Mentors and developers around you</li>
      </ul>
    </div>
  </div>

  {/* Tabela e çmimeve */}
  <div className="max-w-6xl mx-auto mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
    {/* Open Space */}
    <div className="bg-[#0A1422] rounded-3xl p-8 border border-[#1a2a3a] shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-[#00bf8f]">Open Space Price</h2>
      <ul className="space-y-3 text-gray-300">
        <li className="flex justify-between"><span>1 day</span> <span>8.40 €</span></li>
        <li className="flex justify-between"><span>1 Week</span> <span>21 €</span></li>
        <li className="flex justify-between"><span>1 Month</span> <span>63 €</span></li>
        <li className="flex justify-between"><span>3 Months</span><span className="text-[#00bf8f]">5% Discount · 179 €</span></li>
        <li className="flex justify-between"><span>6 Months</span><span className="text-[#00bf8f]">8% Discount · 347 €</span></li>
        <li className="flex justify-between"><span>12 Months</span><span className="text-[#00bf8f]">10% Discount · 680 €</span></li>
      </ul>
    </div>

    {/* Private Space */}
    <div className="bg-[#0A1422] rounded-3xl p-8 border border-[#1a2a3a] shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-[#00bf8f]">Private Space Price</h2>
      <ul className="space-y-3 text-gray-300">
        <li className="flex justify-between"><span>1 day</span> <span>18.20 €</span></li>
        <li className="flex justify-between"><span>1 Week</span> <span>42 €</span></li>
        <li className="flex justify-between"><span>1 Month</span> <span>140 €</span></li>
        <li className="flex justify-between"><span>3 Months</span><span className="text-[#00bf8f]">5% Discount · 399 €</span></li>
        <li className="flex justify-between"><span>6 Months</span><span className="text-[#00bf8f]">8% Discount · 772 €</span></li>
        <li className="flex justify-between"><span>12 Months</span><span className="text-[#00bf8f]">10% Discount · 1512 €</span></li>
      </ul>
    </div>
  </div>
</div>

















    </main>
  );
}

