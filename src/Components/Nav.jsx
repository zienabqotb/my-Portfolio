
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const navItems = [
  { label: "About Me", targetId: "about" },
  { label: "skills", targetId: "skills" },
  { label: "My work", targetId: "work" },
  { label: "Contact", targetId: "contact" },
];

export default function Nav() {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-pill", {
        y: -26,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".nav-stagger", {
        y: -10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.16,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToSection = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={navRef} className="w-full pt-5 px-4 sticky top-0 z-40">
      <header className="w-full flex justify-center items-center">
        <div
          className="
            nav-pill group/nav relative flex flex-wrap sm:flex-nowrap justify-between items-center
            w-full max-w-3xl px-5 sm:px-6 py-3.5 gap-3 sm:gap-6
            text-red-950 bg-amber-200/95 backdrop-blur-md
            rounded-3xl border border-amber-300/80
            shadow-[0_12px_35px_rgba(69,10,10,0.45)]
            transition-all duration-300 ease-out
            hover:-translate-y-0.5 hover:bg-amber-100
            hover:shadow-[0_16px_42px_rgba(69,10,10,0.35),0_0_0_1px_rgba(69,10,10,0.25)]
          "
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
          >
            <span className="block w-1/2 h-full -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover/nav:translate-x-[260%]" />
          </span>

          <Link
            to="/#hero"
            onClick={(e) => handleScrollToSection(e, "hero")}
            className="nav-stagger relative z-10 inline-flex items-center gap-2 text-xl sm:text-2xl font-bold tracking-tight text-red-950 hover:text-red-950 transition-transform duration-200 hover:scale-[1.03] active:scale-95 shrink-0"
          >
            <span className="px-2.5 py-0.5 text-xs sm:text-sm font-extrabold rounded-full bg-red-950 text-amber-200 tracking-wider shadow-sm transition-transform duration-300 group-hover/nav:scale-105">
              DEV
            </span>
            <span>Zienab Qotb</span>
          </Link>

          <nav aria-label="Main Navigation" className="relative z-10">
            <ul className="flex flex-wrap items-center font-bold capitalize gap-3.5 sm:gap-6 text-sm sm:text-lg">
              {navItems.map((item) => (
                <li key={item.targetId} className="nav-stagger shrink-0">
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => handleScrollToSection(e, item.targetId)}
                    className="
                      group relative inline-block py-1
                      text-red-950 hover:text-red-950 transition-transform duration-200
                      hover:-translate-y-0.5 active:translate-y-0 active:scale-95
                    "
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="
                        absolute left-0 -bottom-0.5 h-[2.5px] w-full origin-left scale-x-0
                        rounded-full bg-red-950
                        transition-transform duration-300 ease-out
                        group-hover:scale-x-100
                      "
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}
