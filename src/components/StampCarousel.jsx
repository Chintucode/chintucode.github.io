import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data";

// Perforated paper frame drawn as an SVG that sits behind the content.
// Circles are punched out of the paper rectangle along every edge via a mask,
// so the cream page shows through the bites — a real postage-stamp edge.
function Perforation({ paper = "#F5F0E8" }) {
  const r = 5; // hole radius
  const step = 16; // spacing between holes
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <mask id="perf-mask">
          <rect width="100%" height="100%" fill="white" />
          {/* top + bottom */}
          {Array.from({ length: 60 }).map((_, i) => (
            <g key={"x" + i}>
              <circle cx={i * step} cy="0" r={r} fill="black" />
              <circle cx={i * step} cy="100%" r={r} fill="black" />
            </g>
          ))}
          {/* left + right */}
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={"y" + i}>
              <circle cx="0" cy={i * step} r={r} fill="black" />
              <circle cx="100%" cy={i * step} r={r} fill="black" />
            </g>
          ))}
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={paper}
        mask="url(#perf-mask)"
      />
    </svg>
  );
}

function Stamp({ project, onOpen }) {
  return (
    <motion.button
      data-cursor="View"
      onClick={() => onOpen(project)}
      className="group relative w-[78vw] shrink-0 snap-center text-left sm:w-[420px]"
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, mass: 0.8 }}
    >
      {/* Perforated paper backdrop */}
      <div className="relative drop-shadow-[0_18px_30px_rgba(21,19,15,0.28)] transition-[filter] duration-300 group-hover:drop-shadow-[0_28px_46px_rgba(29,78,216,0.4)]">
        <Perforation />
        {/* Inner content, inset so the perforations frame it */}
        <div className="relative m-2.5 border border-line">
          {/* Inner picture area */}
          <div
            className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-6"
            style={{ background: project.accent }}
          >
            <div className="flex items-start justify-between font-mono text-cream">
              <span className="text-meta uppercase tracking-[0.2em] opacity-80">
                {project.year}
              </span>
              <ArrowUpRight className="h-5 w-5 -translate-y-0.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1.5" />
            </div>

            <div className="font-serif text-[clamp(2rem,5vw,3.2rem)] font-black italic leading-[0.95] text-cream">
              {project.name}
            </div>

            {/* faux postmark ring */}
            <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full border-2 border-cream/25" />
            <div className="pointer-events-none absolute right-3 top-6 font-mono text-2xs uppercase tracking-[0.2em] text-cream/40">
              {project.index} / {String(PROJECTS.length).padStart(2, "0")}
            </div>
          </div>

          {/* Caption strip */}
          <div className="flex items-center justify-between gap-3 bg-cream px-5 py-4">
            <span className="font-mono text-meta uppercase tracking-[0.15em] text-muted">
              {project.meta}
            </span>
            <span className="font-mono text-meta font-semibold uppercase tracking-[0.15em] text-royal opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Open →
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function StampCarousel({ onOpen }) {
  const trackRef = useRef(null);

  return (
    <section id="work" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-12 flex items-end justify-between border-t border-ink/15 pt-8">
          <h2 className="font-serif text-2xl font-bold text-ink md:text-3xl">
            Selected Work
          </h2>
          <span className="hidden font-mono text-meta uppercase tracking-[0.2em] text-muted md:block">
            Drag · scroll →
          </span>
        </div>
      </div>

      {/* Horizontal track */}
      <motion.div
        ref={trackRef}
        className="no-scrollbar flex gap-8 overflow-x-auto scroll-smooth px-6 pb-10 md:px-12"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {PROJECTS.map((p) => (
          <Stamp key={p.id} project={p} onOpen={onOpen} />
        ))}
        {/* trailing spacer so the last stamp can center */}
        <div className="w-2 shrink-0 sm:w-40" aria-hidden />
      </motion.div>
    </section>
  );
}
