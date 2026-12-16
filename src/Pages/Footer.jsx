
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "My Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const LINKEDIN_URL =
  "https://www.linkedin.com/in/zienab-ahmed-abd-elhamied-80645a409?utm_source=share_via&utm_content=profile&utm_medium=member_ios";
const WHATSAPP_URL = "https://wa.me/201040791479";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="scroll-mt-28 relative w-full max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-12 text-amber-50"
    >
      <div
        className="
          footer-reveal relative overflow-hidden rounded-3xl
          p-7 sm:p-10 bg-red-900/40 border border-amber-200/25
          backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.35)]
        "
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-amber-200/80 to-transparent"
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-amber-200/15">
          <div className="max-w-xl">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-bold bg-amber-200 text-red-950 mb-4 shadow-sm">
              Available for Projects
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-amber-200 mb-2.5">
              Ready to Build Something Standout?
            </h2>
            <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">
              Let&apos;s turn your idea or design into a fast, responsive, and
              interactive React web experience. Reach out directly on WhatsApp or
              connect on LinkedIn.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl
                text-sm sm:text-base font-extrabold bg-amber-200 text-red-950
                shadow-[0_10px_25px_rgba(253,230,138,0.22)]
                transition-all duration-300 hover:bg-amber-100 hover:-translate-y-0.5 active:scale-95
              "
            >
              <span>WhatsApp • 01040791479</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                -&gt;
              </span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl
                text-sm sm:text-base font-bold text-amber-200 bg-red-950/75
                border border-amber-200/35
                transition-all duration-300 hover:border-amber-200 hover:bg-amber-200/15 hover:-translate-y-0.5 active:scale-95
              "
            >
              <span>LinkedIn Profile</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                -&gt;
              </span>
            </a>
          </div>
        </div>

        <div className="footer-reveal pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-lg font-extrabold text-amber-200">
              Zienab Qotb
            </p>
            <p className="text-xs sm:text-sm text-amber-100/75 mt-0.5">
              Front-End Developer • React &amp; GSAP
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="
                  px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold
                  text-amber-100/85 bg-red-950/55 border border-amber-200/20
                  transition-all duration-300 hover:text-amber-200 hover:border-amber-200/50
                "
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-amber-100/80">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-200 transition-colors"
            >
              01040791479
            </a>
            <span aria-hidden="true" className="text-amber-200/30">
              •
            </span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-200 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-reveal mt-7 pt-5 border-t border-amber-200/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-100/65">
          <p>Crafted with React, Tailwind CSS &amp; GSAP.</p>
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
