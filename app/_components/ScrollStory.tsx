"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Dummy slides — replace content later
const slides = [
  { title: "Web Design", body: "Pixel-perfect experiences built to convert." },
  { title: "Marketing", body: "Campaigns that make your brand impossible to ignore." },
  { title: "AI Solutions", body: "Automation and intelligence that scales with you." },
];

export default function ScrollStory() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const videoWrap = videoWrapRef.current;
    if (!wrap || !videoWrap) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // Phase 1 — video pill expands to fullscreen
      tl.to(
        videoWrap,
        {
          width: "100vw",
          height: "100vh",
          borderRadius: 0,
          ease: "power2.inOut",
          duration: 2,
        },
        0
      );

      // Phase 2 — each content slide zooms out (camera walking backward)
      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        const start = 2.4 + i * 2.2;

        // Arrive close (scale 2.5) → pull back to normal (scale 1)
        tl.fromTo(
          slide,
          { scale: 2.5, opacity: 0 },
          { scale: 1, opacity: 1, ease: "power2.out", duration: 1.6 },
          start
        );

        // Exit before next slide (except last)
        if (i < slides.length - 1) {
          tl.to(
            slide,
            { opacity: 0, scale: 0.88, ease: "power2.in", duration: 0.8 },
            start + 1.8
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    // Tall wrapper — gives the scroll distance for the pinned animation
    <div ref={wrapRef} style={{ height: `${(slides.length + 2) * 200}vh` }}>
      {/* Sticky container — stays in viewport while wrapper scrolls */}
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-black">

        {/* Small video pill — starts centered, expands to fullscreen */}
        <div
          ref={videoWrapRef}
          className="relative overflow-hidden will-change-transform"
          style={{
            width: "clamp(140px, 20vw, 220px)",
            height: "clamp(90px, 13vw, 150px)",
            borderRadius: "9999px",
          }}
        >
          <video
            src="/assets/videos/mainvideo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content slides — zoom out over the fullscreen video */}
        {slides.map((slide, i) => (
          <div
            key={i}
            ref={(el) => { slideRefs.current[i] = el; }}
            className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
          >
            {/* Dark overlay so text reads over video */}
            <div className="absolute inset-0 bg-black/55" />

            <div className="relative z-10 px-6 text-center">
              <p
                className="font-extrabold leading-none tracking-tight text-white"
                style={{ fontSize: "clamp(48px, 8vw, 112px)", letterSpacing: "-0.035em" }}
              >
                {slide.title}
              </p>
              <p
                className="mt-4 text-white/55"
                style={{ fontSize: "clamp(16px, 2vw, 24px)" }}
              >
                {slide.body}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
