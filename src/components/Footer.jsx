import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import { PROFILE } from "../data";

const links = [
  {
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    Icon: Mail,
    cursor: "Mail",
  },
  {
    label: "GitHub",
    value: PROFILE.github,
    href: PROFILE.githubUrl,
    Icon: Github,
    cursor: "Open",
  },
  {
    label: "LinkedIn",
    value: "in/" + PROFILE.linkedin,
    href: PROFILE.linkedinUrl,
    Icon: Linkedin,
    cursor: "Open",
  },
  {
    label: "Phone",
    value: PROFILE.phone,
    href: `tel:${PROFILE.phoneRaw}`,
    Icon: Phone,
    cursor: "Call",
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-ink/15 bg-ink px-6 py-24 text-cream md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <span className="font-mono text-meta uppercase tracking-[0.25em] text-cream/50">
          Contact
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-serif text-[clamp(2.8rem,9vw,7rem)] font-black leading-[0.92]"
        >
          Let's build
          <br />
          <span className="italic text-royal">something.</span>
        </motion.h2>

        <p className="mt-8 max-w-xl font-mono text-sm leading-relaxed text-cream/70 md:text-base">
          Actively seeking Java / React Native developer roles in Hyderabad —
          open to remote worldwide.
        </p>

        {/* Pill links */}
        <div className="mt-14 flex flex-wrap gap-3">
          {links.map(({ label, value, href, Icon, cursor }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-cursor={cursor}
              className="group flex items-center gap-3 rounded-full border border-cream/25 px-5 py-3 transition-colors duration-200 hover:border-royal hover:bg-royal"
            >
              <Icon className="h-4 w-4 text-cream/70 transition-colors group-hover:text-cream" />
              <span className="font-mono text-sm text-cream/90 group-hover:text-cream">
                {value}
              </span>
            </a>
          ))}
        </div>

        {/* Baseline */}
        <div className="mt-20 flex flex-col gap-4 border-t border-cream/15 pt-8 font-mono text-meta uppercase tracking-[0.15em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Built with React · Framer Motion · {PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
