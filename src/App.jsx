import { useState, useEffect } from "react";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import MetricsStrip from "./components/MetricsStrip";
import StampCarousel from "./components/StampCarousel";
import StackGrid from "./components/StackGrid";
import Footer from "./components/Footer";
import CaseStudy from "./components/CaseStudy";

export default function App() {
  const [active, setActive] = useState(null);

  // Lock body scroll while a case study is open
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  // Esc closes the case study
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-cream">
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <MetricsStrip />
        <StampCarousel onOpen={setActive} />
        <StackGrid />
      </main>
      <Footer />
      <CaseStudy project={active} onClose={() => setActive(null)} />
    </div>
  );
}
