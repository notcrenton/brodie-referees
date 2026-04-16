"use client";
import TextReveal from "./TextReveal";

export default function Manifesto() {
  return (
    <section className="section" style={{ background: "#f5f5f7" }}>
      <div className="container-x">
        <TextReveal
          className="reveal-body"
          style={{ margin: 0, maxWidth: 1068, fontSize: "clamp(32px, 4.8vw, 64px)", fontWeight: 600, lineHeight: 1.12, letterSpacing: "-0.035em", color: "var(--text)" }}
          fromOpacity={0.15}
        >
          Every Brodie game is someone's best night of the week. The person who sets the tone, holds the energy, and makes everyone feel like they belong — that's a Brodie Referee. We train leaders, not line judges.
        </TextReveal>
      </div>
    </section>
  );
}
