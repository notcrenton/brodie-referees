"use client";

const STATS = [
  { num: "480+", label: "Community Ambassadors" },
  { num: "$22", label: "Starting Rate/Hour" },
  { num: "2 Weeks", label: "To Certification" },
  { num: "20+", label: "Cities" },
  { num: "94%", label: "Ref Retention" },
  { num: "$0", label: "Cost to Join" },
];

export default function Marquee() {
  const items = [...STATS, ...STATS];
  return (
    <div style={{ background: "#f5f5f7", padding: "28px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
      <div style={{ display: "inline-flex", gap: 64, animation: "marquee 30s linear infinite" }}>
        {items.map((s, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 700, letterSpacing: "-0.04em", color: "var(--text)" }}>{s.num}</span>
            <span style={{ fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 400, fontStyle: "italic", color: "var(--text-muted)", letterSpacing: "-0.02em" }}>{s.label}</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
