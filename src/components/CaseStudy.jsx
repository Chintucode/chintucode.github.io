import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

export default function CaseStudy({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[200] overflow-y-auto bg-cream"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Top-right actions */}
          <div className="fixed right-6 top-6 z-[210] flex items-center gap-3 md:right-10 md:top-10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="flex items-center gap-2 border border-ink/20 bg-cream/90 px-4 py-2 font-mono text-meta uppercase tracking-[0.2em] text-ink backdrop-blur transition-colors hover:bg-ink hover:text-cream"
              >
                View code <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <button
              data-cursor="Close"
              onClick={onClose}
              className="flex items-center gap-2 border border-ink/20 bg-cream/90 px-4 py-2 font-mono text-meta uppercase tracking-[0.2em] text-ink backdrop-blur transition-colors hover:bg-ink hover:text-cream"
            >
              Close <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
            {/* LEFT — typography + architecture */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between px-6 py-24 text-cream md:px-12 lg:py-28"
              style={{ background: project.accent }}
            >
              <div>
                <span className="font-mono text-meta uppercase tracking-[0.25em] text-cream/70">
                  {project.index} — {project.meta}
                </span>
                <h2 className="mt-6 font-serif text-[clamp(2.8rem,7vw,5.5rem)] font-black italic leading-[0.9]">
                  {project.name}
                </h2>
                <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-cream/85">
                  {project.tagline}
                </p>
              </div>

              {/* Architecture overview table */}
              <div className="mt-16">
                <h3 className="mb-5 font-mono text-meta uppercase tracking-[0.25em] text-cream/60">
                  Architecture Overview
                </h3>
                <dl className="divide-y divide-cream/20 border-t border-cream/20">
                  {project.architecture.map((row) => (
                    <div
                      key={row.k}
                      className="grid grid-cols-[110px_1fr] gap-4 py-4"
                    >
                      <dt className="font-mono text-meta uppercase tracking-[0.1em] text-cream/60">
                        {row.k}
                      </dt>
                      <dd className="font-mono text-sm leading-snug text-cream">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>

            {/* RIGHT — description + tags */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center px-6 py-20 md:px-14 lg:py-28"
            >
              <h3 className="font-serif text-xl font-bold text-ink">
                What it does
              </h3>
              <p className="mt-6 font-mono text-base leading-loose text-charcoal">
                {project.description}
              </p>

              <div className="mt-12">
                <h4 className="mb-4 font-mono text-meta uppercase tracking-[0.25em] text-muted">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-ink/15 px-3 py-1.5 font-mono text-meta text-ink transition-colors hover:border-royal hover:text-royal"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* PREVIEW gallery */}
          {project.screenshots?.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-ink/10 bg-cream px-6 py-24 md:px-12 md:py-28"
            >
              <div className="mx-auto max-w-[1400px]">
                <div className="mb-12 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-meta uppercase tracking-[0.25em] text-muted">
                      — Preview
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-ink md:text-3xl">
                      Screens from production
                    </h3>
                  </div>
                  <span className="hidden font-mono text-meta uppercase tracking-[0.2em] text-muted md:block">
                    Scroll →
                  </span>
                </div>

                <div className="no-scrollbar flex gap-6 overflow-x-auto pb-4">
                  {project.screenshots.map((s, i) => (
                    <figure
                      key={s.src}
                      className={`shrink-0 ${
                        s.type === "phone"
                          ? "w-[240px] md:w-[260px]"
                          : "w-[560px] md:w-[720px]"
                      }`}
                    >
                      <div
                        className={`overflow-hidden bg-ink shadow-[0_20px_60px_-20px_rgba(21,19,15,0.45)] ring-1 ring-ink/10 ${
                          s.type === "phone"
                            ? "rounded-[28px] border-[6px] border-ink"
                            : "rounded-[10px] border border-ink/15"
                        }`}
                      >
                        <img
                          src={s.src}
                          alt={s.caption}
                          className="block h-auto w-full"
                          loading="lazy"
                        />
                      </div>
                      <figcaption className="mt-4 font-mono text-meta uppercase tracking-[0.2em] text-muted">
                        {String(i + 1).padStart(2, "0")} — {s.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
