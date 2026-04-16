"use client";
import { BMark } from "./Icons";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "24px 0 20px",
        background: "#f5f5f7",
        color: "#86868b",
        fontSize: 12,
        lineHeight: 1.5,
      }}
    >
      <div
        className="container-x"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a href="https://brodierec.com" style={{ display: "flex", alignItems: "center", gap: 6, color: "#1d1d1f" }}>
            <BMark size={18} />
          </a>
          <span>Copyright &copy; 2026 Brodie&reg; Rec. League</span>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="https://brodierec.com" style={{ color: "inherit" }}>brodierec.com</a>
          <a href="/privacy" style={{ color: "inherit" }}>Privacy</a>
          <a href="/terms" style={{ color: "inherit" }}>Terms</a>
        </div>
      </div>
    </footer>
  );
}
