import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["work", "stack", "contact"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed left-0 right-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-cream/70 backdrop-blur-md supports-[backdrop-filter]:bg-cream/60"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-12">
        <a
          href="#top"
          data-cursor="Top"
          className="flex items-center gap-2 font-serif text-lg font-black tracking-tight text-ink"
        >
          KR<span className="text-royal">.</span>
        </a>

        <div className="flex items-center gap-6 font-mono text-meta uppercase tracking-[0.18em] text-charcoal">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                data-cursor="↓"
                className={`relative hidden transition-colors sm:inline ${
                  isActive ? "text-ink" : "hover:text-royal"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-royal"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            data-cursor="Say hi"
            className={`border px-4 py-2 transition-colors ${
              active === "contact"
                ? "border-royal bg-royal text-cream"
                : "border-ink/25 hover:border-royal hover:bg-royal hover:text-cream"
            }`}
          >
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
