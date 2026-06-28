import Link from "next/link";
import Image from "next/image";

const pages = ["About", "Services", "Work", "Contact"];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "64px 48px 32px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "40px",
        }}
      >
        {/* Brand */}
        <div style={{ maxWidth: "280px" }}>
          <Image
            src="/assets/images/logo.png"
            alt="Creators Touch"
            width={140}
            height={40}
            style={{ height: "32px", width: "auto", objectFit: "contain", marginBottom: "16px" }}
          />
          <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.7 }}>
            A digital-first agency building powerful web experiences, marketing strategies, and AI-powered solutions.
          </p>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "64px", flexWrap: "wrap" }}>
          <div>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#444",
                marginBottom: "16px",
              }}
            >
              Pages
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {pages.map((p) => (
                <Link
                  key={p}
                  href={`/${p.toLowerCase()}`}
                  style={{ fontSize: "14px", color: "#666", textDecoration: "none" }}
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#444",
                marginBottom: "16px",
              }}
            >
              Services
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Web Development", "Digital Marketing", "AI Automation", "SEO", "Branding"].map((s) => (
                <span key={s} style={{ fontSize: "14px", color: "#666" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#444",
                marginBottom: "16px",
              }}
            >
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontSize: "14px", color: "#666" }}>info@creatorstouchglobal.com</span>
              <Link
                href="/contact"
                style={{
                  marginTop: "8px",
                  display: "inline-block",
                  padding: "10px 20px",
                  background: "var(--accent)",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 500,
                  borderRadius: "100px",
                  textDecoration: "none",
                }}
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "48px auto 0",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <p style={{ fontSize: "12px", color: "#333" }}>
          © {new Date().getFullYear()} Creators Touch Global. All rights reserved.
        </p>
        <p style={{ fontSize: "12px", color: "#333" }}>Web · Marketing · AI</p>
      </div>
    </footer>
  );
}
