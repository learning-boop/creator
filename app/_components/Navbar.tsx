"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import MenuOverlay from "./MenuOverlay";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
          background: "transparent",
          backdropFilter: "none",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center" }}>
          <Image
            src="/assets/images/logo.png"
            alt="Creators Touch"
            width={150}
            height={44}
            style={{ height: "36px", width: "auto", objectFit: "contain" }}
            priority
          />
        </Link>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Hire us */}
          <Link
            href="/contact"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 22px",
              background: "#111",
              color: "#fff",
              borderRadius: "100px",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Hire us <span style={{ fontSize: "16px" }}>→</span>
          </Link>

          {/* Hamburger — two lines in a circle */}
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              border: "1.5px solid rgba(0,0,0,0.2)",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              flexShrink: 0,
            }}
          >
            <span style={{ display: "block", width: "18px", height: "1.5px", background: "#111", borderRadius: "2px" }} />
            <span style={{ display: "block", width: "18px", height: "1.5px", background: "#111", borderRadius: "2px" }} />
          </button>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
