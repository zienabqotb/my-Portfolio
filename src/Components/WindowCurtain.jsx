import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function WindowCurtain() {
  const curtainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.inOut" },
      });

      tl.fromTo(
        ".window-badge",
        { opacity: 0, scale: 0.92, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" }
      )
        .to(".window-badge", {
          opacity: 0,
          scale: 1.05,
          duration: 0.25,
          ease: "power2.in",
        })
        .to(
          ".window-panel-left",
          { xPercent: -100, duration: 0.85 },
          "-=0.08"
        )
        .to(
          ".window-panel-right",
          { xPercent: 100, duration: 0.85 },
          "<"
        )
        .set(curtainRef.current, { display: "none" });
    }, curtainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex pointer-events-none overflow-hidden"
    >
      {/* Left Window Shutter */}
      <div className="window-panel-left relative w-1/2 h-full bg-red-950 border-r border-amber-200/30 shadow-[10px_0_35px_rgba(0,0,0,0.5)]">
        <div
          className="
            absolute inset-0 opacity-15
            bg-[radial-gradient(circle_at_right,rgba(253,230,138,0.35),transparent_65%)]
          "
        />
      </div>

      {/* Right Window Shutter */}
      <div className="window-panel-right relative w-1/2 h-full bg-red-950 border-l border-amber-200/30 shadow-[-10px_0_35px_rgba(0,0,0,0.5)]">
        <div
          className="
            absolute inset-0 opacity-15
            bg-[radial-gradient(circle_at_left,rgba(253,230,138,0.35),transparent_65%)]
          "
        />
      </div>

      {/* Center Brand Badge */}
      <div className="window-badge absolute inset-0 flex items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-amber-200 text-red-950 shadow-[0_14px_35px_rgba(0,0,0,0.45)] border border-amber-300">
          <span className="px-2 py-0.5 text-xs font-extrabold rounded-full bg-red-950 text-amber-200">
            DEV
          </span>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight">
            Zienab Qotb
          </span>
        </div>
      </div>
    </div>
  );
}

