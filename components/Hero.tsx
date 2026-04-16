"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "./Icons";

export default function Hero() {
  return (
    <section style={{ background: "#000", color: "white", overflow: "hidden" }}>
      <div className="container-x" style={{ paddingTop: 140, paddingBottom: 100 }}>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontSize: "clamp(52px, 9vw, 128px)", fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.95, margin: "0 0 32px" }}
        >
          Lead the Court.
          <br />
          Be the Culture.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ fontSize: "clamp(17px, 1.6vw, 21px)", color: "rgba(255,255,255,0.5)", maxWidth: 600, lineHeight: 1.5, margin: "0 0 32px" }}
        >
          35,000+ athletes across 20+ cities show up every week expecting the best night of their week.
          You&apos;re the person who makes that happen. A Brodie Referee isn&apos;t just running the game — you&apos;re the face of the community, the energy in the room, and the reason people come back.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
        >
          <a href="#apply" className="btn btn-accent">Apply Now <ArrowRight /></a>
          <a href="#path" className="btn btn-ghost" style={{ color: "white", borderColor: "rgba(255,255,255,0.2)" }}>See the program</a>
        </motion.div>
      </div>
    </section>
  );
}
