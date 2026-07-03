import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// A small dot that lerps after the pointer. On hovering interactive elements
// it bulges into a soft disc and shows whatever label that element advertises
// via a data-cursor attribute (e.g. "View", "Open", ":)").
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Two different spring weights: the ring lags more for a weighty feel.
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 700, damping: 35, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 700, damping: 35, mass: 0.3 });

  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Skip entirely on touch / coarse pointers.
    if (!window.matchMedia("(pointer: fine)").matches) {
      setHidden(true);
      return;
    }

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        setActive(true);
        setLabel(target.getAttribute("data-cursor") || "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const leaveWindow = () => setHidden(true);
    const enterWindow = () => setHidden(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leaveWindow);
    document.addEventListener("mouseenter", enterWindow);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leaveWindow);
      document.removeEventListener("mouseenter", enterWindow);
    };
  }, [x, y]);

  if (hidden) return null;

  return (
    <>
      {/* The lagging ring / bulge */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: active ? "normal" : "difference",
        }}
        animate={{
          width: active ? 84 : 34,
          height: active ? 84 : 34,
          backgroundColor: active ? "#1D4ED8" : "rgba(255,255,255,1)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="select-none font-mono text-[11px] font-semibold tracking-wide text-cream"
          >
            {label}
          </motion.span>
        )}
      </motion.div>

      {/* The snappy center dot — hidden while a label shows */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-royal"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: active ? 0 : 1 }}
      />
    </>
  );
}
