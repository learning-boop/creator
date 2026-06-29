"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Matter from "matter-js";
import ClientFolderGrid from "./ClientFolderGrid";

gsap.registerPlugin(ScrollTrigger);

const VIMEO_SRC =
  "https://player.vimeo.com/video/1197593920?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&quality=1080p&background=1";

const services = [
  { title: "Foundation",           text: "We start with a strong brand base: clear strategy, direction, and planning." },
  { title: "Web Development",      text: "We build modern, fast, and conversion-focused websites for your business." },
  { title: "Digital Marketing",    text: "We create campaigns that bring attention, traffic, enquiries, and leads." },
  { title: "SEO Growth",           text: "We improve your search visibility so your brand grows organically." },
  { title: "Branding",             text: "We shape your identity, visuals, messaging, and brand positioning." },
  { title: "AI Automation",        text: "We automate replies, lead handling, workflows, and customer support." },
  { title: "Complete Brand Growth",text: "All services connect together to build, strengthen, and grow your brand." },
];

const LAYER_COLORS = ["#1A7FFF","#3478F6","#5865F2","#7B2FF7","#A855F7","#D946EF","#FF3CAC"];

export default function ScrollVideo() {
  const pillRef         = useRef<HTMLDivElement>(null);
  const videoLayerRef   = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const whiteBgRef      = useRef<HTMLDivElement>(null);
  const pyramidCanvasRef = useRef<HTMLDivElement>(null);
  const dummyLayerRef    = useRef<HTMLDivElement>(null);

  const [mounted, setMounted]         = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showWrecker, setShowWrecker] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;

    const pill         = pillRef.current;
    const videoLayer   = videoLayerRef.current;
    const contentLayer = contentLayerRef.current;
    const whiteBg      = whiteBgRef.current;
    const pyramidCanvas = pyramidCanvasRef.current;
    const dummyLayer    = dummyLayerRef.current;

    if (!pill || !videoLayer || !contentLayer || !whiteBg || !pyramidCanvas || !dummyLayer) return;

    // ── Matter.js ──────────────────────────────────────────────────────────
    const CW = 620;
    const CH = 560;

    const { Engine, Render, Runner, Bodies, Composite, Body, Constraint, Events } = Matter;

    const engine = Engine.create();
    engine.gravity.y = 0.9;

    const render = Render.create({
      element: pyramidCanvas,
      engine,
      options: {
        width: CW,
        height: CH,
        background: "transparent",
        wireframes: false,
        pixelRatio: window.devicePixelRatio || 1,
      },
    });
    render.canvas.style.width   = "100%";
    render.canvas.style.height  = "auto";
    render.canvas.style.display = "block";

    const runner = Runner.create();

    const blockW = 74;
    const blockH = 44;
    const LAYERS = 7;

    const ground = Bodies.rectangle(CW / 2, CH - 38, CW - 60, 24, {
      isStatic: true,
      render: { fillStyle: "rgba(17,17,17,0.06)", strokeStyle: "rgba(17,17,17,0.12)", lineWidth: 1 },
    });
    Composite.add(engine.world, ground);

    type Block = { body: Matter.Body; targetX: number; targetY: number; layer: number };
    const blocks: Block[] = [];
    const startY = CH - 82;

    for (let layer = 0; layer < LAYERS; layer++) {
      const count   = LAYERS - layer;
      const rowWidth = count * blockW;
      const startX  = CW / 2 - rowWidth / 2 + blockW / 2;
      const targetY = startY - layer * blockH;

      for (let col = 0; col < count; col++) {
        const targetX = startX + col * blockW;
        const body = Bodies.rectangle(targetX, -220 - layer * 45, blockW, blockH, {
          restitution: 0.06, friction: 0.9, frictionStatic: 1, density: 0.004,
          render: { fillStyle: LAYER_COLORS[layer], strokeStyle: "rgba(17,17,17,0.16)", lineWidth: 1.2 },
        });
        Body.setStatic(body, true);
        blocks.push({ body, targetX, targetY, layer });
      }
    }

    Composite.add(engine.world, blocks.map(b => b.body));

    // ── Wrecking ball: Matter.js Constraint pendulum ─────────────────────
    const PIV_X = CW / 2;
    const PIV_Y = 0;
    const ROPE  = 390;
    const START_RAD = (50 * Math.PI) / 180;

    const ballStartX = PIV_X + ROPE * Math.sin(START_RAD);
    const ballStartY = PIV_Y + ROPE * Math.cos(START_RAD);

    const wreckerBall = Bodies.circle(ballStartX, ballStartY, 50, {
      density:     0.012,  // heavier than blocks → knocks them far
      restitution: 0.5,
      friction:    0.01,
      frictionAir: 0.003,
      isStatic:    true,   // held static until triggered
      render: { fillStyle: "#FF3CAC", strokeStyle: "#c2007a", lineWidth: 3 },
    });

    // Constraint keeps ball on circular arc — renders the rope automatically
    const wreckerRope = Constraint.create({
      pointA:   { x: PIV_X, y: PIV_Y },
      bodyB:    wreckerBall,
      length:   ROPE,
      stiffness: 1.0,
      damping:   0.01,
      render: {
        strokeStyle: "rgba(100,100,100,0.8)",
        lineWidth: 2.5,
        type: "line",
        anchors: false,
      },
    });
    // Not added to world until triggered

    // ── Chain-reaction collision handler ──────────────────────────────────
    // Blocks stay STATIC (pyramid is stable) until the ball physically touches
    // them. On contact, that block becomes dynamic and flies away.
    // Flying blocks then hit neighbouring static blocks → full collapse.
    let wreckerActive = false;
    let wreckerFired  = false;
    const blockBodies = new Set(blocks.map(b => b.body));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Events.on(engine, 'collisionStart', (event: any) => {
      if (!wreckerActive) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      event.pairs.forEach((pair: any) => {
        const { bodyA, bodyB } = pair;
        // Ball hits a static pyramid block → release it
        if (bodyA === wreckerBall && bodyB.isStatic && blockBodies.has(bodyB)) {
          Body.setStatic(bodyB, false);
        } else if (bodyB === wreckerBall && bodyA.isStatic && blockBodies.has(bodyA)) {
          Body.setStatic(bodyA, false);
        }
        // Flying block hits another static block → chain reaction
        else if (!bodyA.isStatic && blockBodies.has(bodyA) && bodyB.isStatic && blockBodies.has(bodyB)) {
          Body.setStatic(bodyB, false);
        } else if (!bodyB.isStatic && blockBodies.has(bodyB) && bodyA.isStatic && blockBodies.has(bodyA)) {
          Body.setStatic(bodyA, false);
        }
      });
    });

    Render.run(render);
    Runner.run(runner, engine);

    // ── GSAP ───────────────────────────────────────────────────────────────
    const applyInitial = () => {
      const r = pill.getBoundingClientRect();
      gsap.set(videoLayer, {
        top: r.top, left: r.left, width: r.width, height: r.height,
        borderRadius: "10px", rotateY: 0, rotateX: 0, scale: 1, autoAlpha: 1,
        clearProps: "transformOrigin",
      });
      gsap.set(contentLayer, {
        autoAlpha: 0, z: -800, rotateY: 0, scale: 1,
        clearProps: "transformOrigin",
      });
      gsap.set(whiteBg, { autoAlpha: 0 });
      gsap.set(dummyLayer, { autoAlpha: 0, rotateY: 78, transformOrigin: "0% 50%" });
    };

    applyInitial();

    const hero = pill.closest("section") as HTMLElement | null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero ?? document.body,
          start: "top top",
          end: "+=10000",
          scrub: 0.5,
          pin: hero ?? false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: applyInitial,
          onLeave: () => gsap.set([videoLayer, contentLayer, whiteBg, dummyLayer], { display: "none" }),
          onEnterBack: () => {
            gsap.set([videoLayer, contentLayer, whiteBg, dummyLayer], { display: "block" });
            gsap.set(dummyLayer, { autoAlpha: 0, rotateY: 78, transformOrigin: "0% 50%" });
            wreckerActive = false;
            wreckerFired  = false;
            if (engine.world.bodies.includes(wreckerBall)) {
              Composite.remove(engine.world, wreckerBall);
              Composite.remove(engine.world, wreckerRope);
            }
            setShowWrecker(false);
            // Snap every block to settled pyramid — no scattered state on reverse
            blocks.forEach(item => {
              Body.setStatic(item.body, true);
              Body.setPosition(item.body, { x: item.targetX, y: item.targetY });
              Body.setVelocity(item.body, { x: 0, y: 0 });
              Body.setAngle(item.body, 0);
              Body.setAngularVelocity(item.body, 0);
            });
          },
        },
      });

      // Pill fades, white bg flashes in
      tl.to(pill,    { autoAlpha: 0, duration: 0.2 }, 0);
      tl.to(whiteBg, { autoAlpha: 1, duration: 0.3, ease: "none" }, 0);

      // ── Phase 1 (0 → 3): Pill expands to fullscreen ────────────────────
      tl.to(videoLayer, {
        top: 0, left: 0, width: "100%", height: "100%",
        borderRadius: 0, ease: "power2.inOut", duration: 3,
      }, 0);

      // ── Phase 2 (3 → 4.5): Fullscreen shrinks to floating card ─────────
      tl.to(videoLayer, {
        top: "13%", left: "13%", width: "74%", height: "74%",
        borderRadius: 10, ease: "power2.out", duration: 1.5,
      }, 3);

      // ── Phase 3 (4.5 → 7.5): Video scales back — stays fully visible ────
      // scale down + slight tilt = clearly "behind" without disappearing
      tl.to(videoLayer, {
        top: "5%", left: "2%", width: "50%", height: "90%",
        borderRadius: 16,
        scale: 0.85,
        rotateY: 12,
        rotateX: 4,
        transformOrigin: "50% 50%",
        ease: "power2.inOut", duration: 3,
      }, 4.5);

      // ── Phase 4 (5.5 → 7.5): Service panel enters FROM behind camera ────
      tl.to(contentLayer, {
        autoAlpha: 1, z: 0,
        ease: "power2.out", duration: 2,
      }, 5.5);

      // ── Video keeps receding during pyramid — face always fully visible ──
      tl.to(videoLayer, {
        scale: 0.6,
        rotateY: 18,
        rotateX: 6,
        ease: "none",
        duration: 7,
      }, 8);

      // ── Phase 4b (8 → 15): Pyramid blocks fall layer by layer ───────────
      for (let layer = 0; layer < LAYERS; layer++) {
        const layerBlocks = blocks.filter(b => b.layer === layer);
        const t = 8 + layer;

        // Drop forward
        tl.to({}, {
          duration: 0.001,
          onStart: () => {
            setActiveIndex(layer);
            layerBlocks.forEach(item => {
              Body.setStatic(item.body, false);
              Body.setPosition(item.body, { x: item.targetX, y: item.targetY - 320 });
              Body.setVelocity(item.body, { x: 0, y: 8 });
            });
          },
        }, t);

        // Snap to final position forward.
        // onReverseComplete: scrolling back past this point instantly
        // hides blocks above canvas — no scattered state visible.
        tl.to({}, {
          duration: 0.001,
          onStart: () => {
            layerBlocks.forEach(item => {
              Body.setPosition(item.body, { x: item.targetX, y: item.targetY });
              Body.setAngle(item.body, 0);
              Body.setVelocity(item.body, { x: 0, y: 0 });
              Body.setAngularVelocity(item.body, 0);
              Body.setStatic(item.body, true);
            });
          },
          onReverseComplete: () => {
            layerBlocks.forEach(item => {
              Body.setStatic(item.body, true);
              Body.setPosition(item.body, { x: item.targetX, y: -220 - layer * 45 });
              Body.setVelocity(item.body, { x: 0, y: 0 });
              Body.setAngle(item.body, 0);
              Body.setAngularVelocity(item.body, 0);
            });
          },
        }, t + 0.65);
      }

      // ── Phase 4c (15): Wrecking ball swings in, pyramid collapses ────────
      tl.to({}, {
        duration: 0.001,
        onStart: () => {
          // Guard: only fire once — scroll jitter must not re-trigger this
          if (wreckerFired) return;
          wreckerFired  = true;
          setShowWrecker(true);
          wreckerActive = true;
          // Ensure all blocks are snapped to pyramid (static) before ball swings
          blocks.forEach(item => {
            Body.setStatic(item.body, true);
            Body.setPosition(item.body, { x: item.targetX, y: item.targetY });
            Body.setVelocity(item.body, { x: 0, y: 0 });
            Body.setAngle(item.body, 0);
            Body.setAngularVelocity(item.body, 0);
          });
          // Reset ball to starting angle, zero velocity
          Body.setStatic(wreckerBall, true);
          Body.setPosition(wreckerBall, { x: ballStartX, y: ballStartY });
          Body.setVelocity(wreckerBall, { x: 0, y: 0 });
          Body.setAngle(wreckerBall, 0);
          Body.setAngularVelocity(wreckerBall, 0);
          // Add ball + rope to world
          if (!engine.world.bodies.includes(wreckerBall)) {
            Composite.add(engine.world, [wreckerBall, wreckerRope]);
          }
          Body.setStatic(wreckerBall, false);
          const dx = ballStartX - PIV_X;
          const dy = ballStartY - PIV_Y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          Body.setVelocity(wreckerBall, { x: (-dy / dist) * 16, y: (dx / dist) * 16 });
        },
      }, 15);

      // ── Phase 5 (17 → 20): Service panel exits BEHIND (right hinge) ──────
      tl.to(contentLayer, {
        rotateY: -78, transformOrigin: "100% 50%",
        ease: "power2.inOut", duration: 3,
      }, 17);

      // White bg fades out after content exits
      tl.to(whiteBg, { autoAlpha: 0, duration: 1.5, ease: "power1.in" }, 18.5);

      // ── Dummy panel (20 → 23): folds in from left — opposite hinge ───────
      tl.to(dummyLayer, {
        autoAlpha: 1, rotateY: 0,
        ease: "power2.inOut", duration: 3,
      }, 20);
    });

    return () => {
      ctx.revert();
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      if (render.canvas.parentNode) render.canvas.remove();
      (render as unknown as { textures: Record<string, unknown> }).textures = {};
    };
  }, [mounted]);

  // ── Layout pill (inline, in the hero headline) ─────────────────────────
  const layoutPill = (
    <div
      ref={pillRef}
      className="relative z-20 mt-10 h-[5.52em] w-[6.9em] shrink-0 overflow-hidden rounded-[10px]"
    >
      <iframe
        src={VIMEO_SRC}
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
            top: 0, left: 0,
            width: "100%",
            height: "100dvh",
            zIndex: 997,
            perspective: "1000px",
            perspectiveOrigin: "50% 50%",
            pointerEvents: "none",
          }}
        >
          {/* ── White background ── */}
          <div
            ref={whiteBgRef}
            style={{
              position: "absolute", inset: 0,
              background: "#ffffff",
              visibility: "hidden", opacity: 0,
            }}
          />

          {/* ── Video panel ───────────────────────────────────────────────
               zIndex:1 keeps it behind the pyramid panel (zIndex:2)        ── */}
          <div
            ref={videoLayerRef}
            style={{
              position: "absolute",
              overflow: "hidden",
              willChange: "transform",
              backfaceVisibility: "visible",
              zIndex: 1,
            }}
          >
            <iframe
              src={VIMEO_SRC}
              frameBorder={0}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "block" }}
              title="Video"
            />
          </div>

          {/* ── Service pyramid panel ─────────────────────────────────────
               zIndex:2 keeps it always in FRONT of the video.              ── */}
          <div
            ref={contentLayerRef}
            style={{
              position: "absolute", inset: 0,
              background: "#ffffff",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "center",
              visibility: "hidden", opacity: 0,
              zIndex: 2,
            }}
          >
            {/* Left — Matter.js pyramid canvas */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 24px" }}>
              <div ref={pyramidCanvasRef} style={{ width: "100%", maxWidth: 620 }} />
            </div>

            {/* Right — service text or collapse warning */}
            <div style={{ padding: "0 clamp(24px, 4vw, 64px)" }}>
              {showWrecker ? (
                <>
                  <p style={{
                    fontSize: 13, fontWeight: 600,
                    letterSpacing: "0.25em", textTransform: "uppercase",
                    color: "#FF3CAC", margin: 0,
                  }}>
                    Warning
                  </p>
                  <h2 style={{
                    marginTop: 16,
                    fontSize: "clamp(28px, 3.8vw, 58px)",
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: "-0.04em",
                    color: "#111",
                  }}>
                    If any of your steps is missed, your brand will also collapse like this.
                  </h2>
                </>
              ) : (
                <>
                  <p style={{
                    fontSize: 13, fontWeight: 600,
                    letterSpacing: "0.25em", textTransform: "uppercase",
                    color: "#FF3CAC", margin: 0,
                  }}>
                    Build Your Brand
                  </p>
                  <h2 style={{
                    marginTop: 16,
                    fontSize: "clamp(32px, 4.5vw, 68px)",
                    fontWeight: 800,
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                    color: "#111",
                  }}>
                    Services that stack into growth
                  </h2>
                  <div style={{ paddingTop: 32 }}>
                    <div style={{ borderLeft: "2px solid rgba(17,17,17,0.1)", paddingLeft: 20 }}>
                      <h3 style={{ fontSize: "clamp(18px, 2vw, 26px)", fontWeight: 700, color: "#111", margin: 0 }}>
                        {String(activeIndex + 1).padStart(2, "0")} / {services[activeIndex].title}
                      </h3>
                      <p style={{ marginTop: 12, fontSize: "clamp(13px, 1.3vw, 17px)", lineHeight: 1.7, color: "#555" }}>
                        {services[activeIndex].text}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* ── Client folder grid panel ──────────────────────────────────
               Left hinge — rotateY direction is exact opposite of content panel ── */}
          <div
            ref={dummyLayerRef}
            style={{
              position: "absolute", inset: 0,
              background: "#f7f7f5",
              overflow: "hidden",
              visibility: "hidden", opacity: 0,
              zIndex: 3,
            }}
          >
            <ClientFolderGrid />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
