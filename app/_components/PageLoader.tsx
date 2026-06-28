"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// ── Particle config ─────────────────────────────────────────────
const COLORS   = ["#9DFF00", "#9DFF00", "#111111", "#d9d9d9", "#d9d9d9"] as const;
const COUNT    = 72;
const MIN_MS   = 2200; // minimum screen time

interface Pixel {
  id:    number;
  x:     number; // %
  y:     number; // %
  size:  number; // px
  color: string;
}

export default function PageLoader() {
  const wrapRef         = useRef<HTMLDivElement>(null);
  const countRef        = useRef<HTMLSpanElement>(null);
  const pixelRefs       = useRef<(HTMLDivElement | null)[]>([]);
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [visible, setVisible] = useState(true);

  // ── Generate pixels client-side only (avoid hydration mismatch) ──
  useEffect(() => {
    setPixels(
      Array.from({ length: COUNT }, (_, i) => ({
        id:    i,
        x:     Math.random() * 98,
        y:     Math.random() * 98,
        size:  Math.floor(Math.random() * 13) + 6, // 6–18 px
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }))
    );
  }, []);

  // ── Animate pixels once they exist ──────────────────────────────
  useEffect(() => {
    if (pixels.length === 0) return;

    pixelRefs.current.forEach((el) => {
      if (!el) return;

      const targetOpacity = Math.random() * 0.6 + 0.2;
      const dur           = Math.random() * 1.8 + 0.7;
      const delay         = Math.random() * 2.5;

      gsap.set(el, { opacity: 0, x: 0, y: 0 });

      // Fade in/out loop
      gsap.to(el, {
        opacity:  targetOpacity,
        duration: dur,
        delay,
        repeat:   -1,
        yoyo:     true,
        ease:     "sine.inOut",
      });

      // Gentle float
      gsap.to(el, {
        x:        (Math.random() - 0.5) * 18,
        y:        (Math.random() - 0.5) * 22,
        duration: Math.random() * 3 + 2,
        delay:    Math.random() * 1.5,
        repeat:   -1,
        yoyo:     true,
        ease:     "sine.inOut",
      });

      // Occasional scale pulse on neon green squares
      if (el.dataset.color === "#9DFF00") {
        gsap.to(el, {
          scale:    1.4,
          duration: Math.random() * 1.2 + 0.8,
          delay:    Math.random() * 2,
          repeat:   -1,
          yoyo:     true,
          ease:     "power1.inOut",
        });
      }
    });
  }, [pixels]);

  // ── Track real video download progress ──────────────────────────
  useEffect(() => {
    const startedAt = Date.now();

    const counter    = { val: 0 };
    const tweenCount = (to: number) => {
      gsap.to(counter, {
        val:      to,
        duration: 0.45,
        ease:     "power2.out",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = `${Math.round(counter.val)}%`;
          }
        },
      });
    };

    const exit = () => {
      tweenCount(100);
      const elapsed   = Date.now() - startedAt;
      const remaining = Math.max(0, MIN_MS - elapsed);

      // Hold at 100% briefly, then fade entire preloader out
      setTimeout(() => {
        gsap.to(wrapRef.current, {
          opacity:  0,
          duration: 0.75,
          ease:     "power2.inOut",
          onComplete: () => setVisible(false),
        });
      }, remaining + 350);
    };

    const xhr        = new XMLHttpRequest();
    let   fakeRaf    = 0;
    let   fakeVal    = 0;
    let   usedFake   = false;

    xhr.open("GET", "/assets/videos/mainvideo.mp4", true);
    xhr.responseType = "blob";

    xhr.onprogress = (e) => {
      if (e.lengthComputable && e.total > 0) {
        tweenCount(Math.min(99, Math.round((e.loaded / e.total) * 100)));
      } else if (!usedFake) {
        // Server didn't send Content-Length — ease toward 90 as fallback
        usedFake = true;
        const tick = () => {
          fakeVal += (90 - fakeVal) * 0.016;
          tweenCount(Math.min(89, fakeVal));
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

  return (
    <div
      ref={wrapRef}
      style={{
        position:   "fixed",
        inset:       0,
        zIndex:      9999,
        overflow:   "hidden",
        background: "#f7f7f5",
        // Subtle pixel-grid pattern in background
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }}
    >
      {/* ── Floating pixel squares ── */}
      {pixels.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => { pixelRefs.current[i] = el; }}
          data-color={p.color}
          style={{
            position:  "absolute",
            left:      `${p.x}%`,
            top:       `${p.y}%`,
            width:     `${p.size}px`,
            height:    `${p.size}px`,
            background: p.color,
            opacity:   0,
            // Neon squares glow
            boxShadow: p.color === "#9DFF00"
              ? "0 0 8px 2px rgba(157,255,0,0.45)"
              : "none",
          }}
        />
      ))}

      {/* ── Center counter ── */}
      <div
        style={{
          position:       "absolute",
          inset:           0,
          display:        "flex",
          flexDirection:  "column",
          alignItems:     "center",
          justifyContent: "center",
          pointerEvents:  "none",
          gap:            "14px",
        }}
      >
        {/* Percentage number */}
        <span
          ref={countRef}
          style={{
            fontFamily:    "var(--font-geist-sans), Arial, sans-serif",
            fontSize:      "clamp(72px, 13vw, 144px)",
            fontWeight:     800,
            color:         "#111111",
            lineHeight:     1,
            letterSpacing: "-0.05em",
          }}
        >
          0%
        </span>

        {/* Label */}
        <span
          style={{
            fontFamily:    "var(--font-geist-mono), monospace",
            fontSize:      "11px",
            fontWeight:     400,
            color:         "#aaaaaa",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          Loading
        </span>
      </div>
    </div>
  );
}
