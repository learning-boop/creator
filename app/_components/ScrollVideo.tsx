"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollVideo() {
  const pillRef = useRef<HTMLDivElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;

    const pill = pillRef.current;
    const videoLayer = videoLayerRef.current;
    const contentLayer = contentLayerRef.current;
    if (!pill || !videoLayer || !contentLayer) return;

    const applyInitial = () => {
      const r = pill.getBoundingClientRect();
      gsap.set(videoLayer, {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        borderRadius: "10px",
        rotateY: 0,
        autoAlpha: 1,
        clearProps: "transformOrigin",
      });
      gsap.set(contentLayer, { autoAlpha: 0 });
    };

    applyInitial();

    const hero = pill.closest("section") as HTMLElement | null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero ?? document.body,
          start: "top top",
          end: "+=1800",
          scrub: 1.2,
          pin: hero ?? false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: applyInitial,
          onLeave: () =>
            gsap.set([videoLayer, contentLayer], { display: "none" }),
          onEnterBack: () =>
            gsap.set([videoLayer, contentLayer], { display: "block" }),
        },
      });

      // Hide the original layout pill the moment scroll starts
      // (scrub reverses this automatically when scrolling back up)
      tl.to(pill, { autoAlpha: 0, duration: 0.2 }, 0);

      // ── Phase 1 (0 → 3) ──────────────────────────────────────────
      // Pill moves to center and grows to fullscreen
      tl.to(
        videoLayer,
        {
          top: 0,
          left: 0,
          width: () => window.innerWidth,
          height: () => window.innerHeight,
          borderRadius: 0,
          ease: "power2.inOut",
          duration: 3,
        },
        0
      );

      // ── Phase 2 (3 → 4.5) ─────────────────────────────────────────
      // Fullscreen shrinks to a centered floating card — equal space all sides
      // This is IMAGE 1: centered card with whitespace around it
      tl.to(
        videoLayer,
        {
          top: () => window.innerHeight * 0.13,
          left: () => window.innerWidth * 0.13,
          width: () => window.innerWidth * 0.74,
          height: () => window.innerHeight * 0.74,
          borderRadius: 10,
          ease: "power2.out",
          duration: 1.5,
        },
        3
      );

      // ── Phase 3 (4.5 → 7.5) ───────────────────────────────────────
      // Card snaps its LEFT edge to x=0, expands to full height,
      // and rotates on Y axis — left edge is the hinge.
      // Right side swings BACK into the screen.
      // This is IMAGE 2: perspective trapezoid, right side gone, left edge full height
      tl.to(
        videoLayer,
        {
          top: 0,
          left: 0,
          height: () => window.innerHeight,
          // keep width same so the projection looks like image 2
          borderRadius: 0,
          rotateY: 48,
          transformOrigin: "0% 50%",
          ease: "power2.inOut",
          duration: 3,
        },
        4.5
      );

      // Content appears behind the tilting card (right half of screen)
      tl.fromTo(
        contentLayer,
        { autoAlpha: 0 },
        { autoAlpha: 1, ease: "power1.out", duration: 2 },
        6
      );
    });

    return () => ctx.revert();
  }, [mounted]);

  const layoutPill = (
    <div
      ref={pillRef}
      className="relative z-20 mt-10 h-[5.52em] w-[6.9em] shrink-0 overflow-hidden rounded-[10px]"
    >
      <iframe
        src="https://player.vimeo.com/video/1197593920?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&quality=1080p"
        frameBorder={0}
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        title="Video Project 4"
      />
    </div>
  );

  if (!mounted) return layoutPill;

  return (
    <>
      {layoutPill}

      {createPortal(
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 997,
            // perspective gives the 3D depth for the door rotation
            perspective: "1000px",
            perspectiveOrigin: "50% 50%",
            pointerEvents: "none",
          }}
        >
          {/* Content revealed on the right as card tilts left */}
          <div
            ref={contentLayerRef}
            style={{
              position: "absolute",
              inset: 0,
              background: "#f7f7f5",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              visibility: "hidden",
              opacity: 0,
            }}
          >
            <p
              style={{
                color: "#111",
                fontSize: "clamp(44px, 7.5vw, 104px)",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: "-0.035em",
                textAlign: "center",
              }}
            >
              Dummy Content
            </p>
            <p
              style={{
                marginTop: "1.2rem",
                color: "rgba(0,0,0,0.35)",
                fontSize: "clamp(14px, 1.8vw, 22px)",
                textAlign: "center",
              }}
            >
              You will replace this with your actual content later
            </p>
          </div>

          {/* Video panel */}
          <div
            ref={videoLayerRef}
            style={{
              position: "absolute",
              overflow: "hidden",
              willChange: "transform",
              backfaceVisibility: "visible",
            }}
          >
            <iframe
              src="https://player.vimeo.com/video/1197593920?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&quality=1080p"
              frameBorder={0}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "block",
              }}
              title="Video Project 4"
            />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
