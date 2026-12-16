
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const freelancePillars = [
  {
    badge: "01 • Core Development",
    title: "Modern Front-End Engineering",
    pitch:
      "Clean, scalable, and maintainable code that turns your design into a fast, reliable web application.",
    deliverables: [
      {
        name: "React 19 & Single-Page Apps",
        detail: "Dynamic, fast-loading interfaces with smooth client-side routing.",
      },
      {
        name: "JavaScript (ES6+) & Interactive Logic",
        detail: "Custom functionality, form validation, filtering, and dynamic UI states.",
      },
      {
        name: "Semantic HTML5 & Modern CSS3",
        detail: "Well-structured, SEO-friendly markup built to modern web standards.",
      },
    ],
  },
  {
    badge: "02 • UI & Responsiveness",
    title: "Pixel-Accurate & Mobile-First UI",
    pitch:
      "Your website looks sharp and works effortlessly on phones, tablets, and desktops—no broken layouts.",
    deliverables: [
      {
        name: "Tailwind CSS & Custom Design Systems",
        detail: "Consistent branding, typography, and spacing tailored to your business.",
      },
      {
        name: "100% Responsive Cross-Device Layouts",
        detail: "Tested across screen sizes so mobile visitors convert just as easily as desktop users.",
      },
      {
        name: "Figma / Design-to-Code Execution",
        detail: "Faithful translation of wireframes and mockups into live, interactive pages.",
      },
    ],
  },
  {
    badge: "03 • Motion & Engagement",
    title: "High-Impact Animations & UX",
    pitch:
      "Subtle, purposeful motion that captures attention, guides users, and makes your brand stand out.",
    deliverables: [
      {
        name: "GSAP & ScrollTrigger Animations",
        detail: "Smooth scroll reveals, staggered entrances, and interactive storytelling.",
      },
      {
        name: "Micro-Interactions & Hover Polish",
        detail: "Tactile buttons, custom cursors, and transitions that elevate user trust.",
      },
      {
        name: "Performance-Safe Motion",
        detail: "Hardware-accelerated animations that keep your site smooth without lag.",
      },
    ],
  },
  {
    badge: "04 • Freelance Delivery",
    title: "Client-Ready Workflow & Deployment",
    pitch:
      "Clear communication, clean version control, and production deployment ready to share with your audience.",
    deliverables: [
      {
        name: "Git & GitHub Version Control",
        detail: "Organized repository structure and clean, trackable updates.",
      },
      {
        name: "Vite Optimization & Live Deployment",
        detail: "Fast production builds deployed live on Vercel or Netlify with zero hassle.",
      },
      {
        name: "Post-Launch Polish & Bug Fixing",
        detail: "Cross-browser debugging and responsive tweaks until every detail is right.",
      },
    ],
  },
];

const clientHighlights = [
  "Mobile-First & Cross-Browser Ready",
  "Clean, Maintainable React Code",
  "Smooth GSAP Scroll Animations",
  "Live Vercel Deployment Included",
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-header", {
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

      gsap.from(".skill-card", {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToWork = () => {
    const el = document.getElementById("work");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="scroll-mt-28 w-full max-w-6xl mx-auto px-4 sm:px-8 py-20 text-amber-50"
    >
      {/* Header */}
      <div className="skills-header flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold bg-amber-200 text-red-950 mb-4 shadow-sm">
            Services &amp; Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-amber-200 mb-3">
            How I Help Your Brand Stand Out Online
          </h2>
          <p className="text-amber-100/85 text-base sm:text-lg leading-relaxed">
            I combine modern front-end engineering with responsive design and
            GSAP motion to build websites that look distinctive, load fast, and
            engage visitors on every device.
          </p>
        </div>

        <button
          type="button"
          onClick={handleScrollToWork}
          className="
            self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 rounded-2xl
            text-sm sm:text-base font-bold bg-amber-200 text-red-950
            shadow-[0_10px_25px_rgba(253,230,138,0.2)]
            transition-all duration-300 hover:bg-amber-100 hover:-translate-y-0.5 active:scale-95
          "
        >
          <span>Explore Live Projects</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>

      {/* Value Strip */}
      <div className="skills-header flex flex-wrap gap-2.5 mb-10">
        {clientHighlights.map((item) => (
          <span
            key={item}
            className="
              inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
              text-xs sm:text-sm font-semibold
              bg-amber-200/10 text-amber-200 border border-amber-200/25
            "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-200" />
            {item}
          </span>
        ))}
      </div>

      {/* 4 Freelance Capability Cards */}
      <div className="skills-grid grid grid-cols-1 md:grid-cols-2 gap-6">
        {freelancePillars.map((pillar) => (
          <div
            key={pillar.title}
            className="
              skill-card group rounded-3xl p-6 sm:p-7
              bg-red-900/35 border border-amber-200/20
              backdrop-blur-sm shadow-[0_14px_35px_rgba(0,0,0,0.25)]
              transition-all duration-300
              hover:border-amber-200/50 hover:bg-red-900/45 hover:-translate-y-1
            "
          >
            <div className="mb-5">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-200 text-red-950 mb-3">
                {pillar.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-amber-200">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-amber-100/80 mt-1.5 leading-relaxed">
                {pillar.pitch}
              </p>
            </div>

            <ul className="space-y-3.5 pt-4 border-t border-amber-200/15">
              {pillar.deliverables.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="
                      mt-1 shrink-0 w-5 h-5 rounded-full
                      bg-amber-200/15 border border-amber-200/40
                      flex items-center justify-center text-[11px] font-bold text-amber-200
                    "
                  >
                    ✓
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-amber-50">
                      {item.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
