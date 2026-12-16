
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Veloce Studio",
    category: "Creative Studio UI",
    description:
      "Sleek modern web showcase designed with bold visual rhythm, responsive layout structure, and smooth interactive polish.",
    stack: ["Front-End UI", "Responsive Design", "Vercel"],
    liveUrl: "https://veloce-studio-nine.vercel.app",
    previewType: "iframe",
  },
  {
    title: "Cafe Rawqan",
    category: "Hospitality & Cafe Web",
    description:
      "Warm, inviting cafe web experience crafted to highlight atmosphere, menu presentation, and effortless browsing across screens.",
    stack: ["Modern UI", "Mobile-First", "Vercel"],
    liveUrl: "https://cafe-rawqan.vercel.app",
    previewType: "iframe",
  },
  {
    title: "Bella Vita",
    category: "Lifestyle & Brand Showcase",
    description:
      "Refined brand presentation focused on clear hierarchy, smooth section flow, and engaging visual storytelling.",
    stack: ["Web Design", "Interactive UI", "Vercel"],
    liveUrl: "https://bella-vita-phi.vercel.app",
    previewType: "iframe",
  },
  {
    title: "Smile Care",
    category: "Healthcare & Dental Web",
    description:
      "Clean, trustworthy dental care web experience structured around service clarity, patient comfort, and responsive usability.",
    stack: ["Clinic UI", "Responsive Layout", "Vercel"],
    liveUrl: "https://smile-care-tasks18.vercel.app",
    previewType: "card-preview",
  },
];

export default function MyWork() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".work-header", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".work-card", {
        y: 38,
        scale: 0.96,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".work-grid",
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".work-glow", {
        scale: 1.12,
        opacity: 0.75,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -7;
    const rotateY = (x / rect.width - 0.5) * 7;

    gsap.to(card, {
      rotateX,
      rotateY,
      y: -6,
      duration: 0.25,
      ease: "power2.out",
      transformPerspective: 900,
    });
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scroll-mt-28 relative w-full max-w-6xl mx-auto px-4 sm:px-8 py-20 text-amber-50 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="work-glow pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-amber-200/10 blur-[120px]"
      />

      <div className="work-header relative z-10 max-w-2xl mb-12">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold bg-amber-200 text-red-950 mb-4 shadow-sm">
          Live Projects
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-amber-200 mb-3">
          My Work
        </h2>
        <p className="text-amber-100/85 text-base sm:text-lg leading-relaxed">
          Click any project card to open its live deployment directly and explore
          the interface in action.
        </p>
      </div>

      <div className="work-grid relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <a
            key={project.liveUrl}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            aria-label={`Open ${project.title} live site`}
            className="
              work-card group relative flex flex-col justify-between
              rounded-3xl p-5 sm:p-6 overflow-hidden cursor-pointer
              bg-red-900/35 border border-amber-200/20
              backdrop-blur-sm shadow-[0_14px_35px_rgba(0,0,0,0.28)]
              transition-colors duration-300
              hover:border-amber-200/60 hover:bg-red-900/50
              focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200
            "
          >
            <span
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg]
                bg-linear-to-r from-transparent via-amber-200/10 to-transparent
                transition-transform duration-700 ease-out
                group-hover:translate-x-[240%]
              "
            />

            <div className="relative z-10">
              <div className="relative h-48 sm:h-52 w-full mb-5 rounded-2xl overflow-hidden bg-red-950/90 border border-amber-200/20">
                {project.previewType === "iframe" ? (
                  <div className="w-[250%] h-[250%] origin-top-left scale-[0.4] pointer-events-none">
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="h-full w-full p-5 flex flex-col justify-between bg-linear-to-br from-red-950 via-red-900/65 to-amber-950/60">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-200/15 text-amber-200 border border-amber-200/25">
                        Dental Clinic Showcase
                      </span>
                      <span className="text-[11px] font-semibold text-amber-200/80">
                        Live Site -&gt;
                      </span>
                    </div>

                    <div className="my-auto">
                      <p className="text-xl sm:text-2xl font-extrabold text-amber-200">
                        Smile Care
                      </p>
                      <p className="text-xs sm:text-sm text-amber-100/80 mt-1">
                        Interactive dental care web app ready to launch
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-amber-200">
                      <span className="px-2.5 py-1 rounded-lg bg-red-950/75 border border-amber-200/20">
                        Patient Care
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-red-950/75 border border-amber-200/20">
                        Responsive UI
                      </span>
                    </div>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-red-950/55 via-transparent to-transparent"
                />
              </div>

              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-200 text-red-950 shadow-sm">
                  0{index + 1} - {project.category}
                </span>

                <span
                  className="
                    inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                    text-xs font-bold text-amber-200 bg-red-950/70
                    border border-amber-200/30
                    transition-all duration-300
                    group-hover:bg-amber-200 group-hover:text-red-950 group-hover:border-amber-200
                  "
                >
                  <span>Visit Live</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    -&gt;
                  </span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-200 mb-2 transition-colors duration-300 group-hover:text-amber-100">
                {project.title}
              </h3>

              <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed mb-5">
                {project.description}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-3 pt-4 border-t border-amber-200/15">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="
                      text-xs font-semibold px-3 py-1 rounded-full
                      bg-amber-200/15 text-amber-200 border border-amber-200/25
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span
                aria-hidden="true"
                className="
                  w-9 h-9 rounded-full flex items-center justify-center shrink-0
                  bg-amber-200/15 text-amber-200 border border-amber-200/30
                  transition-all duration-300
                  group-hover:bg-amber-200 group-hover:text-red-950 group-hover:scale-110
                "
              >
                -&gt;
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
