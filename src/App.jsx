
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Cursor from "./Components/Cursor";
import Home from "./Pages/Home";

function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = hash.replace("#", "");
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-red-950 text-stone-100 relative overflow-x-hidden md:cursor-none">
      <Cursor />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/iam" element={<Home />} />
        <Route path="/aboutme" element={<Home />} />
        <Route path="/skills" element={<Home />} />
        <Route path="/work" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

