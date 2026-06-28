"use client";

import { useEffect, useRef } from "react";

export default function HeroBg() {
  const blob1Ref = useRef<HTMLDivElement>(null); // magenta — dominant
  const blob2Ref = useRef<HTMLDivElement>(null); // teal    — peeks behind
  const blob3Ref = useRef<HTMLDivElement>(null); // purple  — accent

  useEffect(() => {
    const mouse = { x: 0.70, y: 0.40 };
    const p1 = { x: 0.70, y: 0.40 };
    const p2 = { x: 0.62, y: 0.22 };
    const p3 = { x: 0.80, y: 0.65 };

    let raf = 0;
    let t   = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);

    const lerp = (a: number, b: number, s: number) => a + (b - a) * s;
    const cl   = (v: number) => Math.min(78, Math.max(22, v));

    const frame = () => {
      t += 0.006;

      const mx = mouse.x;
      const my = mouse.y;

      // Smooth positions
      p1.x = lerp(p1.x, mx,                   0.05);
      p1.y = lerp(p1.y, my,                   0.05);
      p2.x = lerp(p2.x, mx * 0.7 + 0.08,     0.028);
      p2.y = lerp(p2.y, my * 0.6 + 0.05,     0.028);
      p3.x = lerp(p3.x, 1 - mx * 0.6 + 0.05, 0.018);
      p3.y = lerp(p3.y, 1 - my * 0.5 + 0.08, 0.018);

      // ── Blob shape ────────────────────────────────────────────────
      // 8-value border-radius: TL TR BR BL / TL TR BR BL
      // Cursor pushes opposite corners to create organic deformation

      const r1 = [
        cl(28 + mx * 44),               // TL-h
        cl(72 - mx * 44),               // TR-h
        cl(60 + my * 26),               // BR-h
        cl(40 - my * 26),               // BL-h
        cl(35 + Math.sin(t)       * 20),// TL-v
        cl(65 - Math.sin(t)       * 20),// TR-v
        cl(52 + Math.cos(t)       * 18),// BR-v
        cl(48 - Math.cos(t)       * 18),// BL-v
      ];

      const r2 = [
        cl(60 - my * 30),
        cl(40 + my * 30),
        cl(50 + mx * 24),
        cl(50 - mx * 24),
        cl(30 + Math.cos(t * 0.7) * 24),
        cl(70 - Math.cos(t * 0.7) * 24),
        cl(45 + Math.sin(t * 0.7) * 20),
        cl(55 - Math.sin(t * 0.7) * 20),
      ];

      const r3 = [
        cl(52 + Math.sin(t * 0.5 + 1) * 28),
        cl(48 - Math.sin(t * 0.5 + 1) * 28),
        cl(38 + Math.cos(t * 0.5)     * 22),
        cl(62 - Math.cos(t * 0.5)     * 22),
        cl(56 + mx * 18),
        cl(44 - mx * 18),
        cl(60 - my * 24),
        cl(40 + my * 24),
      ];

      const br = (v: number[]) =>
        `${v[0]}% ${v[1]}% ${v[2]}% ${v[3]}% / ${v[4]}% ${v[5]}% ${v[6]}% ${v[7]}%`;

      if (blob1Ref.current) {
        blob1Ref.current.style.left         = `${p1.x * 100}%`;
        blob1Ref.current.style.top          = `${p1.y * 100}%`;
        blob1Ref.current.style.borderRadius = br(r1);
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.left         = `${p2.x * 100}%`;
        blob2Ref.current.style.top          = `${p2.y * 100}%`;
        blob2Ref.current.style.borderRadius = br(r2);
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.left         = `${p3.x * 100}%`;
        blob3Ref.current.style.top          = `${p3.y * 100}%`;
        blob3Ref.current.style.borderRadius = br(r3);
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* ── Blob 1 — Vivid Magenta (dominant, like kota reference) ── */}
      <div
        ref={blob1Ref}
        style={{
          position:   "absolute",
          width:      "62vw",
          height:     "58vw",
          maxWidth:   "820px",
          maxHeight:  "760px",
          background: "rgba(255, 10, 180, 0.82)",
          // less blur = more shape definition, like the reference
          filter:     "blur(38px)",
          transform:  "translate(-50%, -50%)",
          willChange: "border-radius, left, top",
        }}
      />

      {/* ── Blob 2 — Teal/Cyan (peeks from behind, like kota reference) ── */}
      <div
        ref={blob2Ref}
        style={{
          position:   "absolute",
          width:      "44vw",
          height:     "42vw",
          maxWidth:   "580px",
          maxHeight:  "550px",
          background: "rgba(0, 210, 210, 0.78)",
          filter:     "blur(32px)",
          transform:  "translate(-50%, -50%)",
          willChange: "border-radius, left, top",
        }}
      />

      {/* ── Blob 3 — Purple accent (subtle depth) ── */}
      <div
        ref={blob3Ref}
        style={{
          position:   "absolute",
          width:      "38vw",
          height:     "36vw",
          maxWidth:   "500px",
          maxHeight:  "470px",
          background: "rgba(120, 40, 250, 0.60)",
          filter:     "blur(44px)",
          transform:  "translate(-50%, -50%)",
          willChange: "border-radius, left, top",
        }}
      />

      {/* Left fade — text stays on clean white/grey bg */}
      <div
        style={{
          position:   "absolute",
          inset:      "0 auto 0 0",
          width:      "45%",
          background: "linear-gradient(to right, #f7f7f5 52%, transparent)",
        }}
      />

      {/* Bottom fade */}
      <div
        style={{
          position:   "absolute",
          inset:      "auto 0 0 0",
          height:     "25%",
          background: "linear-gradient(to top, #f7f7f5, transparent)",
        }}
      />
    </div>
  );
}
