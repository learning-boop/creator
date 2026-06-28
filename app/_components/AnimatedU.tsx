"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

export default function AnimatedU({ style }: { style?: React.CSSProperties }) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = 185;
    const height = 210;
    const topMargin = height * 0.3;

    const { Engine, Render, Runner, Bodies, Composite, Constraint, Body } = Matter;

    const engine = Engine.create();
    engine.gravity.y = 1;

    const render = Render.create({
      element: container,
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
    render.canvas.style.height = "100%";
    render.canvas.style.display = "block";


    const black = {
      fillStyle: "#111111",
      strokeStyle: "#111111",
      lineWidth: 0,
    };

    const stroke = 34;
    const leftX = 40;
    const rightX = 145;
    const stemTopY = topMargin + 58;
    const stemHeight = 118;

    const leftStem = Bodies.rectangle(leftX, stemTopY, stroke, stemHeight, {
      isStatic: true,
      restitution: 0.85,
      friction: 0.01,
      render: black,
    });

    const rightStem = Bodies.rectangle(rightX, stemTopY, stroke, stemHeight, {
      isStatic: true,
      restitution: 0.85,
      friction: 0.01,
      render: black,
    });

    const bottomPieces: Matter.Body[] = [];
    const centerX = width / 2;
    const centerY = topMargin + 95;
    const radiusX = 53;
    const radiusY = 38;
    const pieces = 32;

    for (let i = 0; i < pieces; i++) {
      const t = Math.PI * (i / (pieces - 1));
      const x = centerX + Math.cos(t) * radiusX;
      const y = centerY + Math.sin(t) * radiusY;

      const nextT = Math.PI * ((i + 1) / (pieces - 1));
      const nx = centerX + Math.cos(nextT) * radiusX;
      const ny = centerY + Math.sin(nextT) * radiusY;

      const angle = Math.atan2(ny - y, nx - x);

      bottomPieces.push(
        Bodies.rectangle(x, y, 18, stroke, {
          isStatic: true,
          angle,
          restitution: 0.9,
          friction: 0.01,
          render: black,
        })
      );
    }
    
    const ball = Bodies.circle(leftX + 20, topMargin - 20, 18, {
      restitution: 0.95,
      friction: 0.01,
      frictionAir: 0.001,
      density: 0.0015,
      render: {
        fillStyle: "#ff4db8",
      },
    });

    const swingRope = Constraint.create({
      pointA: {
        x: leftX + 10,
        y: topMargin - 35,
      },
      bodyB: ball,
      length: 150,
      stiffness: 0.001,
      damping: 0.001,
      render: {
        visible: false,
      },
    });


    Composite.add(engine.world, [
      leftStem,
      rightStem,
      ...bottomPieces,
      ball,
      swingRope,
    ]);
    Body.setVelocity(ball, {
      x: 5,
      y: 1,
    });

    const runner = Runner.create();
    Render.run(render);

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      Runner.run(runner, engine);
    };

    // Start physics only after the preloader has exited
    window.addEventListener("preloader:done", start, { once: true });

    return () => {
      window.removeEventListener("preloader:done", start);
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
    };
  }, []);

  return (
    <span
      ref={containerRef}
      style={{
        display: "inline-block",
        width: "1.05em",
        height: "1.2em",
        verticalAlign: "-0.18em",
        transform: "scale(0.82)",
        transformOrigin: "left bottom",
        marginRight: "-0.28em",
        ...style,
      }}
    />
  );
}