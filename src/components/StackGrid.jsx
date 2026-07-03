import { motion } from "framer-motion";
import { STACK } from "../data";

export default function StackGrid() {
  return (
    <section id="stack" className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
      <div className="mb-12 flex items-end justify-between border-t border-ink/15 pt-8">
        <h2 className="font-serif text-2xl font-bold text-ink md:text-3xl">
          The Toolkit
        </h2>
        <span className="hidden font-mono text-meta uppercase tracking-[0.2em] text-muted md:block">
          What I build with
        </span>
      </div>

      {/* 1px hairline grid — borders collapse via negative margin trick */}
      <div className="grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">
        {STACK.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.06, duration: 0.4 }}
            data-cursor=":)"
            className="group flex min-h-[120px] items-center justify-center bg-cream px-6 py-10 text-center transition-colors duration-200 hover:bg-royal md:min-h-[150px]"
          >
            <span className="font-mono text-sm tracking-tight text-ink transition-colors duration-200 group-hover:text-cream md:text-base">
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
