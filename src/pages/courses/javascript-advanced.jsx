
import { useState, useEffect, useRef } from 'react';

const levelIcons = {
  Beginner: 'M3 17l4-8 4 4 4-6 4 10',
  Intermediate: 'M3 17l4-6 4 3 4-5 4 8',
  Advanced: 'M3 17l4-10 4 5 4-8 4 12',
  Kids: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
};

const allCourses = [
  {
    id: 'js-advanced',
    title: 'JavaScript Advanced',
    category: 'Web Dev',
    level: 'Advanced',
    tag: 'Advanced',
    description: 'Deep dive into ES6+, async programming, and real-world projects.',
    duration: '4 months',
    sessions: '2x/week',
    instructor: 'Egzon Uka',
    price: '€60/month',
    curriculum: [
      'ES6+ Features',
      'Async/Await & Promises',
      'Advanced DOM Manipulation',
      'Modules & Bundlers',
      'Design Patterns',
      'Testing & Debugging',
      'Real-world Projects',
    ],
  },
];

export default function CourseCatalog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);

  const filtered = activeCategory === 'All'
    ? allCourses
    : allCourses.filter((c) => c.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.04 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="catalog"
        className="py-20 lg:py-28 px-6 bg-gradient-to-br from-[#0B1628] via-[#0F1A2C] to-[#003322] text-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="uppercase text-sm tracking-widest text-[#00bf8f]">Full Catalog</span>
                <h2 className="font-bold tracking-tight text-4xl md:text-5xl">
                  JavaScript Advanced<br />
                  <span className="text-[#00bf8f]">One goal: your career.</span>
                </h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((course, i) => (
              <div
                key={course.id}
                className="reveal bg-[#0F1A2C] border border-gray-700 rounded-3xl overflow-hidden transition-all duration-500 md:col-span-2"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="w-full text-left p-6 flex items-start gap-5 group">
              

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-bold">{course.title}</h3>
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#00bf8f]/20 text-[#00bf8f]">
                          {course.tag}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-full bg-[#00bf8f]/20 text-[#00bf8f]">
                        {course.price}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-8 border-t border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-7">
                    <div className="md:col-span-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-5">
                        What You&apos;ll Learn
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {course.curriculum.map((item, idx) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 bg-gray-800 rounded-xl px-4 py-3"
                          >
                            <span className="text-xs font-bold text-[#00bf8f] w-5 shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="text-sm text-gray-200">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className="rounded-2xl p-5 bg-[#00bf8f]/10 border border-[#00bf8f]/40">
                        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                          Course Details
                        </p>
                        <div className="space-y-3">
                          {[
                            { label: 'Duration', value: course.duration },
                            { label: 'Sessions', value: course.sessions },
                            { label: 'Level', value: course.level },
                            { label: 'Instructor', value: course.instructor },
                          ].map((d) => (
                            <div key={d.label} className="flex justify-between items-center">
                              <span className="text-xs text-gray-400">{d.label}</span>
                              <span className="text-sm text-gray-200">{d.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <a
                        href="/contact"
                        className="bg-[#00bf8f] text-[#020C1B] font-semibold px-6 py-3 rounded-xl hover:bg-[#00dba3] transition"
                      >
                        Enroll Now →
                      </a>
                    </div>
                  </div>

    
                </div>
              </div>
            ))}
            
          </div>
                        {/* Instructor section */}
                  <div className="mt-10 bg-[#0F1A2C] border border-gray-700 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-10">
                    <img
                      src="/ourteamimg/egzon.webp" // vendos foton e Egzonit
                      alt="Egzon Uka"
                      className="w-72 h-96 rounded-3xl object-cover object-top border-2 border-[#00bf8f]"
                    />
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold text-[#00bf8f] mb-3">Egzon Uka</h4>
                      <p className="text-gray-300 text-base leading-relaxed mb-4">
                        Egzon Uka is a dynamic front-end developer with a strong focus on 
                        <span className="text-[#00bf8f] font-semibold"> JavaScript</span> as a core technology, alongside expertise in 
                        <span className="text-[#00bf8f] font-semibold"> Angular</span> and 
                        <span className="text-[#00bf8f] font-semibold"> React</span>. His portfolio spans industries such as 
                        e-commerce, regulatory compliance, maritime, and medical sectors.
                      </p>                      <p className="text-gray-300 text-base leading-relaxed mb-4">
                        With proficiency in modern frameworks like 
                        <span className="text-[#00bf8f] font-semibold"> SCSS</span>, 
                        <span className="text-[#00bf8f] font-semibold"> Tailwind CSS</span>, 
                        <span className="text-[#00bf8f] font-semibold"> Bootstrap</span>, and advanced CMS integrations, 
                        Egzon consistently delivers seamless, high-performance digital solutions.
                      </p>
                      <p className="text-gray-300 text-base leading-relaxed mb-4">
                        As a programming instructor for several years, he has honed his communication and problem-solving skills. 
                        His passion for crafting polished, responsive, and user-centric experiences makes him a valuable asset 
                        to any tech-driven project.
                      </p>
                    </div>
                  </div>
        </div>
      </section>
    </>
  );
}
