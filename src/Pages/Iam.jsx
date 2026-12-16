import myPhoto from "../assets/ME.jpeg";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

export default function Iam() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-card", {
        scale: 0.92,
        y: 24,
        opacity: 0,
        duration: 0.9,
        delay: 0.4,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to(".hero-float", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100vh-5.5rem)] w-full flex items-center justify-center px-4 sm:px-8 py-14 overflow-hidden bg-red-950 text-amber-50"
    >
      {/* إضاءة خلفية ناعمة بلون amber-200 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-130 h-130 rounded-full bg-amber-200/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-72 h-72 rounded-full bg-amber-300/10 blur-[100px]"
      />

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* الجزء الأيسر: التعريف والأزرار */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-amber-200/10 border border-amber-200/30 text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-200 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-200" />
            </span>
            <span>Front-End Developer • HTML, CSS, JavaScript &amp; React</span>
          </div>

          <h1 className="hero-stagger text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-amber-50">
            Hi, I&apos;m{" "}
            <span className="text-amber-200 underline decoration-amber-200/40 decoration-4 underline-offset-8">
              Zienab Qotb
            </span>
            <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-amber-100/90">
              A Front-End Developer Building Modern, Animated Web Apps.
            </span>
          </h1>

          <p className="hero-stagger max-w-xl text-base sm:text-lg text-amber-100/80 leading-relaxed">
            I&apos;m a{" "}
            <span className="text-amber-200 font-semibold">
              Front-End Developer
            </span>{" "}
            skilled in{" "}
            <span className="text-amber-200 font-semibold">HTML</span>,{" "}
            <span className="text-amber-200 font-semibold">CSS</span>, and{" "}
            <span className="text-amber-200 font-semibold">JavaScript</span>,
            crafting clean, responsive interfaces and smooth motion with{" "}
            <span className="text-amber-200 font-semibold">React</span>,{" "}
            <span className="text-amber-200 font-semibold">Tailwind CSS</span>,
            and <span className="text-amber-200 font-semibold">GSAP</span> that
            feel fast and intuitive across every screen.
          </p>

          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/#work"
              onClick={() => handleScrollToSection("work")}
              className="
                group relative overflow-hidden inline-flex items-center gap-2
                px-7 py-3.5 rounded-2xl font-bold text-base sm:text-lg
                bg-amber-200 text-red-950
                shadow-[0_10px_28px_rgba(253,230,138,0.22)]
                transition-all duration-300 ease-out
                hover:-translate-y-0.5 hover:bg-amber-100
                hover:shadow-[0_14px_34px_rgba(253,230,138,0.35)]
                active:scale-95
              "
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-[220%]"
              />
              <span className="relative z-10">See My Work</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              to="/#skills"
              onClick={() => handleScrollToSection("skills")}
              className="
                inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl
                font-bold text-base sm:text-lg
                text-amber-200 bg-red-900/40 border border-amber-200/35
                transition-all duration-300 ease-out
                hover:-translate-y-0.5 hover:bg-amber-200/15 hover:border-amber-200
                active:scale-95
              "
            >
              <span>My Skills</span>
            </Link>
          </div>
        </div>

        {/* الجزء الأيمن: كارت الصورة */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="hero-card hero-float relative w-full max-w-xs sm:max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-4xl bg-amber-200/20 border border-amber-200/40 rotate-3 scale-[1.03] transition-transform duration-500"
            />

            <div
              className="
                group relative rounded-4xl p-3
                bg-amber-200 text-red-950
                border-2 border-amber-300
                shadow-[0_22px_55px_rgba(0,0,0,0.5)]
                transition-transform duration-300 hover:-translate-y-1
              "
            >
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl bg-red-950">
                <img
                  src={myPhoto}
                  alt="Zienab Qotb - Front-End Developer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-red-950/80 via-red-950/20 to-transparent"
                />

                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3.5 py-2 rounded-2xl bg-amber-200/95 backdrop-blur-md text-red-950 shadow-md">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[11px] font-extrabold rounded-full bg-red-950 text-amber-200">
                      DEV
                    </span>
                    <span className="text-xs sm:text-sm font-bold">
                      Front-End Developer
                    </span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-red-950 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
