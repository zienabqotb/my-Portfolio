import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const container = containerRef.current;
    if (!dot || !ring || !container) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    // دوران مستمر للحلقة الخارجية
    const spin = gsap.to(ring, {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: "none",
    });

    let lastSparkle = 0;

    const createSparkle = (x, y) => {
      const sparkle = document.createElement("span");
      sparkle.className =
        "fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-red-950 border border-red-800/70 pointer-events-none z-50 hidden md:block";
      container.appendChild(sparkle);

      gsap.set(sparkle, { x, y, scale: 1, opacity: 0.9 });
      gsap.to(sparkle, {
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 40,
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => sparkle.remove(),
      });
    };

    const isClickableTarget = (target) =>
      Boolean(
        target?.closest?.(
          "a, button, [role='button'], input, textarea, select, label[for]"
        )
      );

    const handleMouseMove = (e) => {
      dotX(e.clientX - 5);
      dotY(e.clientY - 5);
      ringX(e.clientX - 20);
      ringY(e.clientY - 20);

      const now = Date.now();
      if (now - lastSparkle > 45) {
        createSparkle(e.clientX, e.clientY);
        lastSparkle = now;
      }
    };

    const handleMouseOver = (e) => {
      if (isClickableTarget(e.target)) {
        gsap.to(ring, {
          scale: 1.75,
          borderStyle: "solid",
          borderColor: "#450a0a", // red-950
          backgroundColor: "rgba(69, 10, 10, 0.55)",
          boxShadow: "0 0 18px rgba(69, 10, 10, 0.8)",
          duration: 0.25,
          ease: "back.out(1.7)",
        });
        gsap.to(dot, { scale: 1.4, duration: 0.2 });
      } else {
        gsap.to(ring, {
          scale: 1,
          borderStyle: "dashed",
          borderColor: "#450a0a", // red-950
          backgroundColor: "rgba(69, 10, 10, 0.45)",
          boxShadow: "0 0 12px rgba(69, 10, 10, 0.5)",
          duration: 0.25,
        });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      }
    };

    const handleMouseDown = (e) => {
      const clickable = isClickableTarget(e.target);
      gsap.to(ring, {
        scale: clickable ? 1.35 : 0.75,
        duration: 0.1,
      });
      gsap.to(dot, {
        scale: 0.7,
        duration: 0.1,
      });
    };

    const handleMouseUp = (e) => {
      const clickable = isClickableTarget(e.target);
      gsap.to(ring, {
        scale: clickable ? 1.75 : 1,
        duration: 0.25,
        ease: "elastic.out(1, 0.4)",
      });
      gsap.to(dot, {
        scale: clickable ? 1.4 : 1,
        duration: 0.2,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      spin.kill();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {/* الحلقة الخارجية بلون red-950 */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-dashed border-red-950 bg-red-950/45 pointer-events-none z-50 hidden md:block shadow-[0_0_12px_rgba(69,10,10,0.5)]"
      />
      {/* النقطة المركزية بلون red-950 */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-red-950 border border-red-800/70 pointer-events-none z-50 hidden md:block"
      />
    </div>
  );
}
