"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CITIES = [
  "Toronto", "Brooklyn", "Chicago", "Boston", "Montreal",
  "Calgary", "Edmonton", "Ottawa", "Burlington", "Markham",
  "Vaughan", "Mississauga", "Brampton", "Hamilton", "London",
  "Kitchener", "Barrie", "Oshawa", "Whitby", "Ajax",
];

export default function OpenMarkets() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="section" style={{ background: "#f5f5f7" }}>
      <div className="container-x">
        <div style={{ marginBottom: 48 }}>
          <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="eyebrow" style={{ marginBottom: 16, display: "block" }}>
            Now recruiting
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ fontSize: "clamp(32px, 4.4vw, 56px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05, margin: 0, maxWidth: 500 }}>
            Open Markets. Find Your City.
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 10 }}
        >
          {CITIES.map((city) => (
            <span key={city} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid var(--hairline-strong)", fontSize: 15, fontWeight: 500, color: "var(--text)", letterSpacing: "-0.01em" }}>
              {city}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
