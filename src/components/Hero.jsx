import { motion } from "framer-motion";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { PROFILE } from "../data";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-32 md:px-12 md:pt-40">
      {/* Eyebrow */}
      <motion.div
        custom={0}
        variants={reveal}
        initial="hidden"
        animate="show"
        className="mb-10 flex items-center gap-3 font-mono text-meta uppercase tracking-[0.25em] text-muted"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-royal blink" />
        </span>
        Available for work · {PROFILE.location}
      </motion.div>

      {/* Headline */}
      <h1 className="font-serif font-black leading-[0.92] tracking-[-0.02em]">
        <motion.span
          custom={1}
          variants={reveal}
          initial="hidden"
          animate="show"
          className="block text-[clamp(3rem,11vw,8.5rem)] text-ink"
        >
          Backend
        </motion.span>
        <motion.span
          custom={2}
          variants={reveal}
          initial="hidden"
          animate="show"
          className="block text-[clamp(3rem,11vw,8.5rem)] italic text-royal"
        >
          Engineer
        </motion.span>
      </h1>

      {/* Subtext */}
      <motion.p
        custom={3}
        variants={reveal}
        initial="hidden"
        animate="show"
        className="mt-12 max-w-2xl font-mono text-base leading-relaxed text-charcoal md:text-lg"
      >
        Translating complex business logic into scalable backend architectures
        and fluid mobile experiences. EEE graduate turned self-taught
        developer — building real systems for real businesses.
      </motion.p>

      {/* CTAs */}
      <motion.div
        custom={4}
        variants={reveal}
        initial="hidden"
        animate="show"
        className="mt-12 flex flex-wrap items-center gap-3"
      >
        <a
          href="/Kanaparthi-Rahul-CV.pdf"
          download
          data-cursor="Download"
          className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-meta uppercase tracking-[0.18em] text-cream transition-colors hover:bg-royal"
        >
          <ArrowDownToLine className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          Download CV
        </a>
        <a
          href="#work"
          data-cursor="See work"
          className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 font-mono text-meta uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-ink/5"
        >
          See the work
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        custom={5}
        variants={reveal}
        initial="hidden"
        animate="show"
        className="mt-14 flex items-center gap-4 font-mono text-meta uppercase tracking-[0.2em] text-muted"
      >
        <span className="h-px w-12 bg-ink/30" />
        Scroll to explore the work
      </motion.div>

      {/* Retro TV easter egg */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-8 right-6 hidden md:block lg:right-16"
        aria-hidden
      >
        <div className="relative h-28 w-36 rounded-[10px] border-[3px] border-ink bg-charcoal p-2 shadow-[6px_6px_0_0_#1D4ED8]">
          {/* Screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#0a0a0f] tv-flicker">
            <div className="tv-static absolute inset-0 opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-cream/80">
                no signal
              </span>
            </div>
          </div>
          {/* Antenna */}
          <span className="absolute -top-6 left-6 h-6 w-px origin-bottom rotate-[-25deg] bg-ink" />
          <span className="absolute -top-6 right-6 h-6 w-px origin-bottom rotate-[25deg] bg-ink" />
          {/* Knobs */}
          <span className="absolute -right-1 top-3 h-2 w-2 rounded-full bg-ink" />
          <span className="absolute -right-1 top-7 h-2 w-2 rounded-full bg-ink" />
        </div>
      </motion.div>
    </section>
  );
}
