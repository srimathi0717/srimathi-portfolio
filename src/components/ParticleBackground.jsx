import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function parseColor(value, fallback) {
  if (!value) return fallback;

  if (value.startsWith("#")) {
    const hex = value.slice(1);
    const normalized =
      hex.length === 3
        ? hex
            .split("")
            .map((character) => character + character)
            .join("")
        : hex;
    if (normalized.length !== 6) return fallback;
    const number = Number.parseInt(normalized, 16);
    return {
      r: (number >> 16) & 255,
      g: (number >> 8) & 255,
      b: number & 255,
    };
  }

  const match = value.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
  if (!match) return fallback;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
  };
}

function readColor(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return parseColor(value, fallback);
}

const rgba = (color, alpha) =>
  `rgba(${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}, ${alpha})`;

export default function ParticleBackground({ theme }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const accentA = readColor("--accent-1", { r: 139, g: 123, b: 255 });
    const accentB = readColor("--accent-2", { r: 45, g: 226, b: 192 });

    let width = 0;
    let height = 0;
    let nodes = [];
    let frameId = 0;
    let running = true;
    const pointer = { x: -1000, y: -1000, active: false };

    const makeNodes = () => {
      const area = width * height;
      const target = reducedMotion
        ? Math.min(42, Math.max(22, Math.floor(area / 28000)))
        : width < 640
          ? 28
          : width < 1024
            ? 48
            : Math.min(96, Math.max(58, Math.floor(area / 17000)));

      nodes = Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: Math.random() * 1.25 + 0.75,
        tint: Math.random() > 0.76 ? accentA : accentB,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const linkDistance = width < 700 ? 110 : 145;
      const linkDistanceSq = linkDistance * linkDistance;

      context.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const first = nodes[i];
          const second = nodes[j];
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq > linkDistanceSq) continue;

          const distance = Math.sqrt(distanceSq);
          const alpha = (1 - distance / linkDistance) * 0.16;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = rgba(accentA, alpha);
          context.stroke();
        }
      }

      if (pointer.active && !reducedMotion) {
        const pointerDistance = 185;
        const pointerDistanceSq = pointerDistance * pointerDistance;

        nodes.forEach((node) => {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq > pointerDistanceSq) return;

          const distance = Math.sqrt(distanceSq);
          const alpha = (1 - distance / pointerDistance) * 0.42;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(pointer.x, pointer.y);
          context.strokeStyle = rgba(accentB, alpha);
          context.stroke();
        });

        context.beginPath();
        context.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        context.fillStyle = rgba(accentB, 0.7);
        context.fill();
      }

      nodes.forEach((node) => {
        context.beginPath();
        context.arc(node.x, node.y, node.radius * 3.2, 0, Math.PI * 2);
        context.fillStyle = rgba(node.tint, 0.07);
        context.fill();

        context.beginPath();
        context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        context.fillStyle = rgba(node.tint, 0.78);
        context.fill();
      });
    };

    const update = () => {
      const repelDistance = 150;
      const repelDistanceSq = repelDistance * repelDistance;

      nodes.forEach((node) => {
        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distanceSq = dx * dx + dy * dy;

          if (distanceSq > 0.01 && distanceSq < repelDistanceSq) {
            const distance = Math.sqrt(distanceSq);
            const force = (1 - distance / repelDistance) * 0.045;
            node.vx += (dx / distance) * force;
            node.vy += (dy / distance) * force;
          }
        }

        node.vx *= 0.992;
        node.vy *= 0.992;

        const speed = Math.hypot(node.vx, node.vy);
        if (speed > 0.7) {
          node.vx = (node.vx / speed) * 0.7;
          node.vy = (node.vy / speed) * 0.7;
        }

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -8) {
          node.x = -8;
          node.vx = Math.abs(node.vx);
        } else if (node.x > width + 8) {
          node.x = width + 8;
          node.vx = -Math.abs(node.vx);
        }

        if (node.y < -8) {
          node.y = -8;
          node.vy = Math.abs(node.vy);
        } else if (node.y > height + 8) {
          node.y = height + 8;
          node.vy = -Math.abs(node.vy);
        }
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      makeNodes();

      if (reducedMotion) draw();
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const resetPointer = () => {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const tick = () => {
      if (!running) return;
      update();
      draw();
      frameId = window.requestAnimationFrame(tick);
    };

    resize();

    window.addEventListener("resize", resize);

    if (reducedMotion) {
      draw();
      return () => {
        running = false;
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("resize", resize);
      };
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);
    window.addEventListener("blur", resetPointer);
    frameId = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
    };
  }, [reducedMotion, theme]);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
