import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    tag: "01",
    title: "Clean & Modern UI",
    description:
      "Structuring interfaces with semantic HTML, modular CSS, Tailwind CSS, and reusable React components.",
  },
  {
    tag: "02",
    title: "Motion & Micro-Interactions",
    description:
      "Using GSAP to craft smooth entrances, subtle hover feedback, and engaging scroll-driven transitions.",
  },
  {
    tag: "03",
    title: "Responsive Across Devices",
    description:
      "Building layouts that adapt cleanly from mobile screens to wide desktops without sacrificing performance.",
  },
];

const coreTools = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React",
  "Tailwind CSS",
  "GSAP",
];

export default function AboutMe() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-card", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-cards-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-20 sm:py-24 px-4 sm:px-8 overflow-hidden bg-red-950 text-amber-50"
    >
      {/* إضاءة خافتة في الخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-amber-200/10 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto space-y-12">
        {/* رأس القسم */}
        <div className="about-reveal flex flex-col items-start space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase bg-amber-200/10 text-amber-200 border border-amber-200/30">
            <span className="w-2 h-2 rounded-full bg-amber-200" />
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-50">
            Turning Ideas Into{" "}
            <span className="text-amber-200">Interactive Interfaces</span>
          </h2>
        </div>

        {/* الكارت الرئيسي للتعريف */}
        <div className="about-reveal rounded-3xl p-6 sm:p-9 bg-amber-200 text-red-950 border border-amber-300 shadow-[0_20px_50px_rgba(0,0,0,0.4)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-red-950/15">
            <div className="inline-flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-extrabold rounded-full bg-red-950 text-amber-200">
                DEV
              </span>
              <span className="font-extrabold text-base sm:text-lg">
                Zienab Qotb — Front-End Developer
              </span>
            </div>
            <span className="text-xs sm:text-sm font-bold text-red-950/75">
              UI • Motion • Web Experiences
            </span>
          </div>

          <div className="space-y-4 text-sm sm:text-base lg:text-lg leading-relaxed font-medium text-red-950/90">
            <p>
              I&apos;m a Front-End Developer focused on creating clear, modern,
              and engaging web experiences. I enjoy bridging visual design and
              front-end engineering so every layout feels intentional, balanced,
              and alive.
            </p>
            <p>
              My workflow combines strong fundamentals in{" "}
              <strong className="font-extrabold text-red-950">HTML</strong>,{" "}
              <strong className="font-extrabold text-red-950">CSS</strong>, and{" "}
              <strong className="font-extrabold text-red-950">
                JavaScript
              </strong>{" "}
              with{" "}
              <strong className="font-extrabold text-red-950">React</strong>,{" "}
              <strong className="font-extrabold text-red-950">
                Tailwind CSS
              </strong>
              , and{" "}
              <strong className="font-extrabold text-red-950">GSAP</strong> to
              deliver responsive interfaces with smooth, purposeful motion.
            </p>
          </div>

          {/* شرائط الأدوات الأساسية */}
          <div className="pt-2 flex flex-wrap gap-2">
            {coreTools.map((tool) => (
              <span
                key={tool}
                className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-red-950 text-amber-200 shadow-xs"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* ثلاث بطاقات توضح أسلوب العمل */}
        <div className="about-cards-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((item) => (
            <div
              key={item.tag}
              className="
                about-card group rounded-3xl p-6
                bg-red-900/35 border border-amber-200/25
                transition-all duration-300 ease-out
                hover:-translate-y-1 hover:bg-amber-200/10 hover:border-amber-200/60
              "
            >
              <span className="inline-block text-xs font-extrabold tracking-widest px-2.5 py-1 rounded-full bg-amber-200 text-red-950 mb-4">
                {item.tag}
              </span>
              <h3 className="text-xl font-bold text-amber-200 mb-2">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
