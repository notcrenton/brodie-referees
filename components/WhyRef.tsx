"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ROWS = [
  { title: "Real Pay", desc: "$22/hr starting rate. Championship bonuses. Head Referee premium. Paid training. This isn't volunteer work." },
  { title: "Brodie University", desc: "Full certification program — paid by us. Learn rules, culture, conflict resolution, and game management. 2 weeks to certified." },
  { title: "Community", desc: "480+ ambassadors across 20+ cities. Group chats, city meetups, ref appreciation nights. You're part of something real." },
  { title: "Career Growth", desc: "Head Referee. City Lead. Training staff. Regional Director. We promote from within — 100% of our ref leadership started on the court." },
  { title: "Flexible Schedule", desc: "Pick your nights. Pick your city. Work 1 night a week or 5. You control your schedule through the Brodie app." },
  { title: "Free Brodie Gear", desc: "Official referee kit, Brodie merch, and free season passes for you and your people. You represent the brand — you should look the part." },
];

export default function WhyRef() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="section" style={{ background: "#000", color: "white" }}>
      <div className="container-x">
        <div style={{ marginBottom: 64, maxWidth: 500 }}>
          <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="eyebrow" style={{ color: "rgba(255,255,255,0.4)", marginBottom: 16, display: "block" }}>
            Why ref for Brodie
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ fontSize: "clamp(32px, 4.4vw, 56px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05, margin: 0 }}>
            Not a gig. A career you&apos;re proud of.
          </motion.h2>
        </div>
        <div>
          {ROWS.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.5, delay: 0.08 * i }} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 48, padding: "28px 0", borderTop: "1px solid rgba(255,255,255,0.08)", alignItems: "baseline" }}>
              <h3 style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>{r.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.55, color: "rgba(255,255,255,0.45)", margin: 0, maxWidth: 520 }}>{r.desc}</p>
            </motion.div>
          ))}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }} />
        </div>
      </div>
    </section>
  );
}
