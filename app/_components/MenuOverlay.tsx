"use client";

import Link from "next/link";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services +" },
  { href: "/contact", label: "Contact" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ open, onClose }: Props) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`menu-backdrop`}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          background: "rgba(0,0,0,0.18)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity 0.45s ease",
        }}
        onClick={onClose}
      />

      {/* Sliding panel */}
      <div
        style={{
          position: "fixed",
          top: "16px",
          right: "16px",
          bottom: "16px",
          width: "min(500px, calc(100vw - 32px))",
          background: "#fff",
          borderRadius: "20px",
          zIndex: 201,
          padding: "28px 36px 36px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 24px 80px rgba(0,0,0,0.12)",
          transform: open ? "translateX(0)" : "translateX(110%)",
          transition: "transform 0.45s cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        {/* Close button */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: "1.5px solid rgba(0,0,0,0.15)",
              background: "transparent",
              cursor: "pointer",
              fontSize: "16px",
              color: "#111",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Nav links */}
        <nav
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "4px",
            paddingLeft: "8px",
          }}
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="menu-link"
              style={{
                fontSize: "clamp(36px, 6vw, 52px)",
                fontWeight: 700,
                color: "#111",
                textDecoration: "none",
                lineHeight: 1.25,
                letterSpacing: "-0.03em",
                display: "block",
                paddingBottom: "12px",
                borderBottom: i < navLinks.length - 1 ? "1px solid rgba(0,0,0,0.06)" : "none",
                marginBottom: "4px",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/contact"
          onClick={onClose}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 24px",
            border: "1.5px solid #111",
            borderRadius: "100px",
            textDecoration: "none",
            color: "#111",
            fontSize: "15px",
            fontWeight: 500,
            transition: "background 0.2s, color 0.2s",
            marginTop: "8px",
          }}
        >
          Start your project
          <span style={{ fontSize: "18px" }}>→</span>
        </Link>
      </div>
    </>
  );
}
