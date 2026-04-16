"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight } from "./Icons";

const BRODIE_RED = "#e63327";

const inputStyle: React.CSSProperties = {
  width: "100%", height: 48, padding: "0 16px", borderRadius: 10,
  border: "1px solid var(--hairline-strong)", background: "#fff",
  color: "var(--text)", fontSize: 15, fontFamily: "inherit", outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
  textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8,
};

const focusIn = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.target.style.borderColor = "var(--text)"; };
const focusOut = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => { e.target.style.borderColor = "var(--hairline-strong)"; };

export default function Final() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/referees/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), city: fd.get("city"), experience: fd.get("experience") }),
      });
      setFormStatus(res.ok ? "sent" : "error");
    } catch { setFormStatus("error"); }
  };

  return (
    <section id="apply" ref={ref} className="section" style={{ background: "var(--bg)" }}>
      <div className="container-x" style={{ textAlign: "center", marginBottom: 56 }}>
        <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="eyebrow" style={{ marginBottom: 16, display: "block" }}>
          Ready to join the community?
        </motion.span>
        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }} style={{ fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1.02, margin: "0 auto" }}>
          Lead the Game. Build Your Legacy.
        </motion.h2>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }} className="container-narrow">
        {formStatus === "sent" ? (
          <div style={{ padding: "60px 36px", background: "#f5f5f7", border: `1px solid ${BRODIE_RED}`, borderRadius: 16, textAlign: "center" }}>
            <div style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 600, letterSpacing: "-0.03em", marginBottom: 8 }}>Welcome to the team.</div>
            <p style={{ margin: 0, fontSize: 15, color: "var(--text-sub)" }}>We&apos;ll reach out within 48 hours with next steps for Brodie University.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20, maxWidth: 560, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div><label style={labelStyle}>Name</label><input name="name" type="text" required placeholder="Your name" style={inputStyle} onFocus={focusIn} onBlur={focusOut} /></div>
              <div><label style={labelStyle}>Email</label><input name="email" type="email" required placeholder="you@email.com" style={inputStyle} onFocus={focusIn} onBlur={focusOut} /></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div><label style={labelStyle}>City</label><input name="city" type="text" required placeholder="Your city" style={inputStyle} onFocus={focusIn} onBlur={focusOut} /></div>
              <div><label style={labelStyle}>Experience</label><input name="experience" type="text" placeholder="Basketball / ref experience" style={inputStyle} onFocus={focusIn} onBlur={focusOut} /></div>
            </div>
            {formStatus === "error" && <p style={{ margin: 0, fontSize: 14, color: "#c42a20" }}>Something went wrong. Try again or email referees@brodierec.com.</p>}
            <button type="submit" disabled={formStatus === "sending"} className="btn" style={{ background: BRODIE_RED, color: "#fff", border: "none", fontFamily: "inherit", opacity: formStatus === "sending" ? 0.7 : 1, cursor: formStatus === "sending" ? "wait" : "pointer" }}>
              {formStatus === "sending" ? "Sending\u2026" : "Apply Now"}
              {formStatus !== "sending" && <ArrowRight />}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
