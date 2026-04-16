"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const CDN = "https://cdn.prod.website-files.com/6921d2c2bd3b56136200df62";

const STAGES = [
  {
    num: "STAGE 01",
    title: "Certification",
    desc: "Complete Brodie Referee Training through Brodie University — fully paid, no cost to you. Learn our rules, our culture, and our standards. Shadow a senior ambassador for your first 2 games.",
    img: `${CDN}/69cbef0985556db42a69ab16_toronto.jpg`,
  },
  {
    num: "STAGE 02",
    title: "Your Community",
    desc: "Get matched to your home city and start leading games. You're not just a referee — you're the face of the league in your community. Build real relationships with athletes, captains, and staff.",
    img: `${CDN}/69cc15e6b0f194dc009700ed_yxoiai9key435papbdd9.avif`,
  },
  {
    num: "STAGE 03",
    title: "Leadership",
    desc: "Become a Head Referee, City Lead, or join the training team at Brodie University. Run championship nights. Mentor new ambassadors. This is a career path — not a dead end.",
    img: `${CDN}/69cc15cb1b295018b4bf1c6f_vrvfvfswm9e8qqgzokek.avif`,
  },
];

function StepBeat({ step, onEnter }: { step: typeof STAGES[0]; onEnter: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  if (inView) onEnter();

  return (
    <div ref={ref} style={{ minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.06em", display: "block", marginBottom: 14 }}>{step.num}</span>
      <h3 style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", marginBottom: 12 }}>{step.title}</h3>
      <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--text-sub)", margin: 0, maxWidth: 420 }}>{step.desc}</p>
    </div>
  );
}

export default function ThreePath() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="path" ref={ref} className="section" style={{ background: "var(--bg)" }}>
      <div className="container-wide">
        <div style={{ marginBottom: 56 }}>
          <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="eyebrow" style={{ marginBottom: 16, display: "block" }}>
            Brodie Referee Program
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} style={{ fontSize: "clamp(32px, 4.4vw, 56px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.05, margin: 0, maxWidth: 600 }}>
            Your Path to the Whistle. Built in Three Stages.
          </motion.h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            {STAGES.map((s, i) => (
              <StepBeat key={s.num} step={s} onEnter={() => setActiveIndex(i)} />
            ))}
          </div>
          <div style={{ position: "sticky", top: 120, height: 440, borderRadius: 24, overflow: "hidden" }}>
            {STAGES.map((s, i) => (
              <motion.img key={i} src={s.img} alt="" animate={{ opacity: activeIndex === i ? 1 : 0 }} transition={{ duration: 0.5 }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", borderRadius: 24 }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
