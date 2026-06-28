"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// ── Config ──────────────────────────────────────────────────────────
const COUNT  = 110;
const MIN_MS = 600;

interface Pixel {
  id:    number;
  x:     number; // %
  y:     number; // %
  size:  number; // px
  color: string;
}

interface Props {
  primaryColor?:    string;
  secondaryColor?:  string;
  backgroundColor?: string;
}

// Resolve a CSS variable value at runtime (client-side only)
function resolveCSSVar(varName: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  const val = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return val || fallback;
}

export default function PixelPreloader({
  primaryColor,
  secondaryColor,
  backgroundColor,
}: Props) {
  const wrapRef      = useRef<HTMLDivElement>(null);
  const pixelRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [visible, setVisible] = useState(true);

  // ── Resolve brand colors (client-side, after mount) ──────────────
  useEffect(() => {
    const primary    = primaryColor    ?? resolveCSSVar("--brand-primary",    "#FF3CAC");
    const secondary  = secondaryColor  ?? resolveCSSVar("--brand-secondary",  "#A855F7");

    // 7-color palette — pink weighted heavily
    const COLORS = [
      primary,
      primary,
      primary,
      primary,
      secondary,
      primary,
      primary,
      primary,
      primary,
      secondary,
      primary,
      primary,
      primary,
      primary,
      secondary,
      "#111111",
      "#d9d9d9",
    ];

    setPixels(
      Array.from({ length: COUNT }, (_, i) => ({
        id:    i,
        x:     Math.random() * 97,
        y:     Math.random() * 97,
        size:  Math.floor(Math.random() * 14) + 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }))
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Animate pixels ───────────────────────────────────────────────
  useEffect(() => {
    if (pixels.length === 0) return;

    pixelRefs.current.forEach((el) => {
      if (!el) return;

      gsap.set(el, { opacity: 0 });

      // Fade pulse
      gsap.to(el, {
        opacity:  Math.random() * 0.65 + 0.2,
        duration: Math.random() * 1.8 + 0.6,
        delay:    Math.random() * 2.2,
        repeat:   -1,
        yoyo:     true,
        ease:     "sine.inOut",
      });

      // Gentle float
      gsap.to(el, {
        x:        (Math.random() - 0.5) * 20,
        y:        (Math.random() - 0.5) * 24,
        duration: Math.random() * 3 + 2,
        delay:    Math.random() * 1.5,
        repeat:   -1,
        yoyo:     true,
        ease:     "sine.inOut",
      });

      // Scale pulse on brand-primary pixels
      const isPrimary =
        el.dataset.isPrimary === "1";
      if (isPrimary) {
        gsap.to(el, {
          scale:    1.45,
          duration: Math.random() * 1.2 + 0.7,
          delay:    Math.random() * 1.8,
          repeat:   -1,
          yoyo:     true,
          ease:     "power1.inOut",
        });
      }
    });
  }, [pixels]);

  // ── Wait for video + minimum time, then fade out ─────────────────
  useEffect(() => {
    const startedAt = Date.now();

    const exit = () => {
      const elapsed   = Date.now() - startedAt;
      const remaining = Math.max(0, MIN_MS - elapsed);

      setTimeout(() => {
        gsap.to(wrapRef.current, {
          opacity:  0,
          duration: 0.7,
          ease:     "power2.inOut",
          onComplete: () => {
            setVisible(false);
            window.dispatchEvent(new CustomEvent("preloader:done"));
          },
        });
      }, remaining);
    };

    const xhr      = new XMLHttpRequest();
    let   fakeRaf  = 0;
    let   fakeVal  = 0;
    let   usedFake = false;

    xhr.open("GET", "/assets/videos/mainvideo.mp4", true);
    xhr.responseType = "blob";

    xhr.onprogress = (e) => {
      if (!e.lengthComputable && !usedFake) {
        usedFake = true;
        const tick = () => {
          fakeVal += (90 - fakeVal) * 0.016;
          if (fakeVal < 89) fakeRaf = requestAnimationFrame(tick);
        };
        fakeRaf = requestAnimationFrame(tick);
      }
    };

    xhr.onload  = exit;
    xhr.onerror = exit;
    xhr.send();

    return () => { xhr.abort(); cancelAnimationFrame(fakeRaf); };
  }, []);

  if (!visible) return null;

  const bg = backgroundColor ?? "var(--brand-bg, #f7f7f5)";

  return (
    <div
      ref={wrapRef}
      style={{
        position:   "fixed",
        inset:       0,
        zIndex:      9999,
        overflow:   "hidden",
        background:  bg,
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }}
    >
      {/* Floating pixel squares */}
      {pixels.map((p, i) => {
        const isPrimary = i % 5 < 2; // first two COLORS entries are primary
        return (
          <div
            key={p.id}
            ref={(el) => { pixelRefs.current[i] = el; }}
            data-is-primary={isPrimary ? "1" : "0"}
            style={{
              position:  "absolute",
              left:      `${p.x}%`,
              top:       `${p.y}%`,
              width:     `${p.size}px`,
              height:    `${p.size}px`,
              background: p.color,
              opacity:   0,
              boxShadow: isPrimary
                ? `0 0 8px 2px ${p.color}66`
                : "none",
            }}
          />
        );
      })}

    </div>
  );
}
