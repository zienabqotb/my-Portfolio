import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 320) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`
        fixed bottom-6 right-6 z-50
        w-12 h-12 rounded-2xl
        flex items-center justify-center
        bg-amber-200 text-red-950 border border-amber-300/90
        shadow-[0_12px_28px_rgba(0,0,0,0.4)]
        transition-all duration-300 ease-out cursor-pointer
        hover:bg-amber-100 hover:-translate-y-1 active:scale-95
        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200
        ${
          isVisible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }
      `}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  );
}
