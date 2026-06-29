"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  {
    title: "Foundation",
    text: "We start with a strong brand base: clear strategy, direction, and planning.",
  },
  {
    title: "Web Development",
    text: "We build modern, fast, and conversion-focused websites for your business.",
  },
  {
    title: "Digital Marketing",
    text: "We create campaigns that bring attention, traffic, enquiries, and leads.",
  },
  {
    title: "SEO Growth",
    text: "We improve your search visibility so your brand grows organically.",
  },
  {
    title: "Branding",
    text: "We shape your identity, visuals, messaging, and brand positioning.",
  },
  {
    title: "AI Automation",
    text: "We automate replies, lead handling, workflows, and customer support.",
  },
  {
    title: "Complete Brand Growth",
    text: "All services connect together to build, strengthen, and grow your brand.",
  },
];

export default function ServicePyramidScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const contentBoxRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const canvasWrap = canvasRef.current;
    const contentBox = contentBoxRef.current;

    if (!section || !canvasWrap || !contentBox) return;

    const width = 620;
    const height = 560;

    const { Engine, Render, Runner, Bodies, Composite, Body } = Matter;

    const engine = Engine.create();
    engine.gravity.y = 0.9;

    const render = Render.create({
      element: canvasWrap,
      engine,
      options: {
        width,
        height,
        background: "transparent",
        wireframes: false,
        pixelRatio: window.devicePixelRatio || 1,
      },
    });

    render.canvas.style.width = "100%";
    render.canvas.style.height = "auto";
    render.canvas.style.display = "block";

    const runner = Runner.create();

    const blockW = 74;
    const blockH = 44;
    const layers = 7;

    const layerColors = [
      "#1A7FFF",
      "#3478F6",
      "#5865F2",
      "#7B2FF7",
      "#A855F7",
      "#D946EF",
      "#FF3CAC",
    ];

    const ground = Bodies.rectangle(width / 2, height - 38, 560, 24, {
      isStatic: true,
      render: {
        fillStyle: "rgba(17,17,17,0.06)",
        strokeStyle: "rgba(17,17,17,0.12)",
        lineWidth: 1,
      },
    });

    Composite.add(engine.world, ground);

    const blocks: {
      body: Matter.Body;
      targetX: number;
      targetY: number;
      layer: number;
    }[] = [];

    const startY = height - 82;

    for (let layer = 0; layer < layers; layer++) {
      const count = layers - layer;
      const rowWidth = count * blockW;
      const startX = width / 2 - rowWidth / 2 + blockW / 2;
      const targetY = startY - layer * blockH;

      for (let col = 0; col < count; col++) {
        const targetX = startX + col * blockW;

        const body = Bodies.rectangle(
          targetX,
          -220 - layer * 45,
          blockW,
          blockH,
          {
            restitution: 0.06,
            friction: 0.9,
            frictionStatic: 1,
            density: 0.004,
            chamfer: { radius: 0 },
            render: {
              fillStyle: layerColors[layer],
              strokeStyle: "rgba(17,17,17,0.16)",
              lineWidth: 1.2,
            },
          }
        );

        Body.setStatic(body, true);

        blocks.push({
          body,
          targetX,
          targetY,
          layer,
        });
      }
    }

    Composite.add(
      engine.world,
      blocks.map((item) => item.body)
    );

    Render.run(render);
    Runner.run(runner, engine);

    gsap.set(contentBox, {
      opacity: 1,
      y: 0,
    });

    const showContent = (index: number) => {
      gsap.to(contentBox, {
        opacity: 0,
        y: 20,
        duration: 0.2,
        ease: "power2.out",
        onComplete: () => {
          setActiveIndex(index);

          gsap.fromTo(
            contentBox,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
          );
        },
      });
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=4200",
        scrub: true,
        pin: true,
      },
    });

    for (let layer = 0; layer < layers; layer++) {
      const layerBlocks = blocks.filter((item) => item.layer === layer);

      tl.call(
        () => {
          showContent(layer);

          layerBlocks.forEach((item) => {
            Body.setStatic(item.body, false);

            Body.setPosition(item.body, {
              x: item.targetX,
              y: item.targetY - 320,
            });

            Body.setVelocity(item.body, { x: 0, y: 8 });
          });
        },
        [],
        layer
      );

      tl.call(
        () => {
          layerBlocks.forEach((item) => {
            Body.setPosition(item.body, { x: item.targetX, y: item.targetY });
            Body.setAngle(item.body, 0);
            Body.setVelocity(item.body, { x: 0, y: 0 });
            Body.setAngularVelocity(item.body, 0);
            Body.setStatic(item.body, true);
          });
        },
        [],
        layer + 0.65
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      tl.kill();

      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);

      render.canvas.remove();
      render.textures = {};
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-white px-6 py-20 md:px-12"
    >
      <div className="mx-auto grid min-h-[80vh] max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Left side - Matter.js Pyramid */}
        <div className="relative flex items-center justify-center">
          <div ref={canvasRef} className="w-full max-w-[620px]" />
        </div>

        {/* Right side - Replacing Content */}
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#FF3CAC]">
            Build Your Brand
          </p>

          <h2 className="mt-4 max-w-xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#111] md:text-7xl">
            Services that stack into growth
          </h2>

          <div ref={contentBoxRef} className="pt-8">
            <div className="border-l-2 border-black/10 pl-5">
              <h3 className="text-2xl font-bold text-[#111] md:text-3xl">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {services[activeIndex].title}
              </h3>

              <p className="mt-3 max-w-md text-base leading-7 text-[#555] md:text-lg">
                {services[activeIndex].text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
