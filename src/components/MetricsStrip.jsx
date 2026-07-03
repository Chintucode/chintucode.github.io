import { motion } from "framer-motion";

const METRICS = [
  { value: "17", label: "REST Controllers", sub: "Life OS backend" },
  { value: "21", label: "JPA Entities", sub: "3NF MySQL schema" },
  { value: "2", label: "Production Apps", sub: "shipped end-to-end" },
  { value: "400+", label: "Training Hours", sub: "Java · Spring · SQL" },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function MetricsStrip() {
  return (
    <section
      aria-label="By the numbers"
      className="border-y border-ink/10 bg-cream/60"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-10 px-6 py-12 md:grid-cols-4 md:gap-0 md:px-12 md:py-14">
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            custom={i}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative flex flex-col md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-ink/10"
          >
            <span className="font-serif text-5xl font-black leading-none tracking-[-0.02em] text-ink md:text-6xl">
              {m.value}
              <span className="text-royal">.</span>
            </span>
            <span className="mt-4 font-mono text-meta uppercase tracking-[0.2em] text-charcoal">
              {m.label}
            </span>
            <span className="mt-1 font-mono text-xs text-muted">{m.sub}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
