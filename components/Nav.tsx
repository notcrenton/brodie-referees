"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, BMark } from "./Icons";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed inset-x-0 top-0 z-[90] transition-all duration-300"
        style={{
          padding: "14px 0",
          background: scrolled ? "rgba(255,255,255,0.78)" : "transparent",
          backdropFilter: scrolled ? "saturate(180%) blur(22px)" : "none",
          WebkitBackdropFilter: scrolled ? "saturate(180%) blur(22px)" : "none",
          borderBottom: scrolled ? "1px solid var(--hairline)" : "1px solid transparent",
          color: scrolled ? "var(--text)" : "white",
        }}
      >
        <div className="container-x flex items-center justify-between">
          <a href="https://brodierec.com" className="flex items-center gap-2">
            <BMark invert={!scrolled} size={32} />
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em", opacity: scrolled ? 1 : 0.9 }}>Referees</span>
          </a>
          <a href="#apply" className="btn btn-sm" style={{ background: scrolled ? "var(--accent)" : "#ffffff", color: scrolled ? "#ffffff" : "var(--text)" }}>
            <span>Apply Now</span>
            <ArrowRight />
          </a>
        </div>
      </nav>
      <motion.div style={{ scaleX, position: "fixed", top: 0, left: 0, right: 0, height: 2, background: "var(--accent)", transformOrigin: "0%", zIndex: 91, opacity: scrolled ? 1 : 0, transition: "opacity 0.3s" }} />
    </>
  );
}
