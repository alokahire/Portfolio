"use client";

import { useEffect, useRef } from "react";

export default function AINetworkOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const W = 500;
    const H = 500;
    canvas.width = W;
    canvas.height = H;
    const cx = W / 2;
    const cy = H / 2;

    interface Node {
      angle: number;
      radius: number;
      size: number;
      speed: number;
      color: string;
      orbitRadius: number;
    }

    const nodes: Node[] = Array.from({ length: 10 }, (_, i) => ({
      angle: (i / 10) * Math.PI * 2,
      radius: 30 + Math.random() * 80,
      size: 2 + Math.random() * 3,
      speed: 0.003 + Math.random() * 0.004,
      color: i % 2 === 0 ? "#00E5B0" : "#00C2FF",
      orbitRadius: 80 + (i % 4) * 40,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Outer glow rings
      for (let r = 200; r >= 60; r -= 35) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        const alpha = 0.03 + (200 - r) * 0.0002;
        ctx.strokeStyle = `rgba(0,229,176,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Rotating dashed ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle * 0.5);
      ctx.setLineDash([6, 14]);
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0,229,176,0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-angle * 0.3);
      ctx.setLineDash([3, 20]);
      ctx.beginPath();
      ctx.arc(0, 0, 190, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0,194,255,0.1)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      ctx.setLineDash([]);

      // Central glow core
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 55);
      coreGrad.addColorStop(0, "rgba(0,229,176,0.35)");
      coreGrad.addColorStop(0.4, "rgba(0,194,255,0.15)");
      coreGrad.addColorStop(1, "transparent");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 55, 0, Math.PI * 2);
      ctx.fill();

      // Inner bright core
      const innerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 18);
      innerGrad.addColorStop(0, "rgba(255,255,255,0.8)");
      innerGrad.addColorStop(0.5, "rgba(0,229,176,0.6)");
      innerGrad.addColorStop(1, "transparent");
      ctx.fillStyle = innerGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting nodes and connection lines
      nodes.forEach((node) => {
        node.angle += node.speed;
        const nx = cx + Math.cos(node.angle) * node.orbitRadius;
        const ny = cy + Math.sin(node.angle) * node.orbitRadius;

        // Line to center
        const lineGrad = ctx.createLinearGradient(cx, cy, nx, ny);
        lineGrad.addColorStop(0, `${node.color}40`);
        lineGrad.addColorStop(1, `${node.color}00`);
        ctx.beginPath();
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 0.8;
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        // Node glow
        const nodeGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, node.size * 4);
        nodeGrad.addColorStop(0, `${node.color}CC`);
        nodeGrad.addColorStop(1, "transparent");
        ctx.fillStyle = nodeGrad;
        ctx.beginPath();
        ctx.arc(nx, ny, node.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Node dot
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(nx, ny, node.size, 0, Math.PI * 2);
        ctx.fill();
      });

      angle += 0.008;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70 pointer-events-none"
      style={{ filter: "blur(0.5px)" }}
    />
  );
}
