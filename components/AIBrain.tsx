"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const NODES = [
  { id: "projects",     label: "Projects",     angle: -90, color: "#00E5B0", href: "#projects" },
  { id: "skills",       label: "Skills",       angle: -30, color: "#00C2FF", href: "#techstack" },
  { id: "experience",   label: "Experience",   angle:  30, color: "#4ADE80", href: "#experience" },
  { id: "achievements", label: "Achievements", angle:  90, color: "#00E5B0", href: "#achievements" },
  { id: "about",        label: "About",        angle: 150, color: "#00C2FF", href: "#about" },
  { id: "contact",      label: "Contact",      angle: 210, color: "#4ADE80", href: "#contact" },
];

// Tiny secondary nodes on a middle orbit
const MINI_NODES = Array.from({ length: 12 }, (_, i) => ({
  angle: i * 30,
  speed: 0.0025 + (i % 3) * 0.001,
  color: i % 3 === 0 ? "#00E5B0" : i % 3 === 1 ? "#00C2FF" : "#4ADE80",
  size: 2 + (i % 2),
}));

// Data packets travelling along a spoke
interface Packet { nodeIdx: number; t: number; speed: number; color: string }

function polar(angleDeg: number, r: number, cx: number, cy: number) {
  const a = (angleDeg * Math.PI) / 180;
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
}

function hexRing(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, sides: number, alpha: number) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = ((i / sides) * Math.PI * 2) - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = `rgba(0,229,176,${alpha})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

export default function AIBrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const packetsRef = useRef<Packet[]>([]);

  const W = 760;
  const H = 760;
  const cx = W / 2;
  const cy = H / 2;
  const ORBIT_R  = 260;  // main nodes
  const ORBIT_R2 = 160;  // mini nodes
  const ORBIT_R3 = 340;  // outer deco ring

  const handleHover = useCallback((id: string | null) => {
    hoveredRef.current = id;
    setHovered(id);
    if (id) {
      const idx = NODES.findIndex((n) => n.id === id);
      if (idx !== -1) {
        packetsRef.current.push(
          { nodeIdx: idx, t: 0,    speed: 0.018 + Math.random() * 0.01, color: NODES[idx].color },
          { nodeIdx: idx, t: 0.35, speed: 0.016 + Math.random() * 0.01, color: NODES[idx].color },
        );
      }
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width  = W;
    canvas.height = H;

    let animId: number;
    let t = 0;
    const miniAngles = MINI_NODES.map((n) => n.angle);

    // Expand pulses
    const pulses: { r: number; alpha: number; color: string }[] = [];
    let pulseTimer = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      /* ── background ambient glow ── */
      const ambG = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.48);
      ambG.addColorStop(0,   "rgba(0,229,176,0.055)");
      ambG.addColorStop(0.5, "rgba(0,194,255,0.03)");
      ambG.addColorStop(1,   "transparent");
      ctx.fillStyle = ambG;
      ctx.fillRect(0, 0, W, H);

      /* ── subtle hex grid behind ── */
      for (let gx = -W; gx < W * 2; gx += 46) {
        for (let gy = -H; gy < H * 2; gy += 52) {
          const ox = gx + (Math.floor((gy - (-H)) / 52) % 2) * 23;
          hexRing(ctx, ox, gy, 18, 6, 0.018);
        }
      }

      /* ── concentric rings ── */
      [ORBIT_R3 + 30, ORBIT_R3, ORBIT_R + 35, ORBIT_R, ORBIT_R2 + 18, ORBIT_R2 - 18, 68, 42].forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,229,176,${0.025 + (i % 3) * 0.01})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      });

      /* ── slow rotating dashed rings ── */
      [[195, 0.006, [10, 20], "rgba(0,229,176,0.09)"],
       [230, -0.004, [5, 28], "rgba(0,194,255,0.07)"],
       [300, 0.003, [14, 30], "rgba(74,222,128,0.05)"],
       [370, -0.002, [6, 40], "rgba(0,229,176,0.04)"]
      ].forEach(([r, speed, dash, color]) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (speed as number));
        ctx.setLineDash(dash as number[]);
        ctx.beginPath();
        ctx.arc(0, 0, r as number, 0, Math.PI * 2);
        ctx.strokeStyle = color as string;
        ctx.lineWidth = 0.9;
        ctx.stroke();
        ctx.restore();
      });
      ctx.setLineDash([]);

      /* ── expand pulse rings ── */
      pulseTimer++;
      if (pulseTimer % 90 === 0) {
        const colors = ["#00E5B0", "#00C2FF", "#4ADE80"];
        pulses.push({ r: 42, alpha: 0.55, color: colors[Math.floor(Math.random() * 3)] });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        ctx.beginPath();
        ctx.arc(cx, cy, p.r, 0, Math.PI * 2);
        const [rr, gg, bb] = p.color === "#00E5B0" ? [0,229,176] : p.color === "#00C2FF" ? [0,194,255] : [74,222,128];
        ctx.strokeStyle = `rgba(${rr},${gg},${bb},${p.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        p.r     += 3.2;
        p.alpha -= 0.008;
        if (p.alpha <= 0 || p.r > W * 0.56) pulses.splice(i, 1);
      }

      /* ── rotating arc segment on outer ring ── */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.007);
      ctx.beginPath();
      ctx.arc(0, 0, ORBIT_R3 + 30, -0.4, 0.8);
      ctx.strokeStyle = "rgba(0,229,176,0.35)";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00E5B0";
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.005 + Math.PI);
      ctx.beginPath();
      ctx.arc(0, 0, ORBIT_R3 + 30, -0.3, 0.55);
      ctx.strokeStyle = "rgba(0,194,255,0.3)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#00C2FF";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();

      /* ── mini orbiting nodes on inner ring ── */
      MINI_NODES.forEach((mn, i) => {
        miniAngles[i] += mn.speed;
        const { x: mx, y: my } = polar(miniAngles[i] * (180 / Math.PI), ORBIT_R2, cx, cy);
        // glow
        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mn.size * 5);
        const [rr, gg, bb] = mn.color === "#00E5B0" ? [0,229,176] : mn.color === "#00C2FF" ? [0,194,255] : [74,222,128];
        mg.addColorStop(0, `rgba(${rr},${gg},${bb},0.5)`);
        mg.addColorStop(1, "transparent");
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, mn.size * 5, 0, Math.PI * 2);
        ctx.fill();
        // dot
        ctx.fillStyle = mn.color;
        ctx.beginPath();
        ctx.arc(mx, my, mn.size, 0, Math.PI * 2);
        ctx.fill();
      });

      /* ── spoke lines + data packets ── */
      NODES.forEach((node, idx) => {
        const { x: nx, y: ny } = polar(node.angle, ORBIT_R, cx, cy);
        const isHov = hoveredRef.current === node.id;
        const [rr, gg, bb] = node.color === "#00E5B0" ? [0,229,176] : node.color === "#00C2FF" ? [0,194,255] : [74,222,128];

        // spoke
        const lg = ctx.createLinearGradient(cx, cy, nx, ny);
        lg.addColorStop(0, `rgba(${rr},${gg},${bb},${isHov ? 0.75 : 0.28})`);
        lg.addColorStop(0.7, `rgba(${rr},${gg},${bb},${isHov ? 0.45 : 0.12})`);
        lg.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.strokeStyle = lg;
        ctx.lineWidth = isHov ? 2 : 1;
        if (isHov) { ctx.shadowColor = node.color; ctx.shadowBlur = 8; }
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // outer extension line
        const ext = polar(node.angle, ORBIT_R + 55, cx, cy);
        const lg2 = ctx.createLinearGradient(nx, ny, ext.x, ext.y);
        lg2.addColorStop(0, `rgba(${rr},${gg},${bb},${isHov ? 0.4 : 0.1})`);
        lg2.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.strokeStyle = lg2;
        ctx.lineWidth = 0.7;
        ctx.moveTo(nx, ny);
        ctx.lineTo(ext.x, ext.y);
        ctx.stroke();
      });

      /* ── animate data packets ── */
      packetsRef.current = packetsRef.current.filter((pk) => pk.t <= 1.05);
      packetsRef.current.forEach((pk) => {
        pk.t += pk.speed;
        const node = NODES[pk.nodeIdx];
        const { x: nx, y: ny } = polar(node.angle, ORBIT_R, cx, cy);
        const frac = Math.min(pk.t, 1);
        const px = cx + (nx - cx) * frac;
        const py = cy + (ny - cy) * frac;
        const [rr, gg, bb] = node.color === "#00E5B0" ? [0,229,176] : node.color === "#00C2FF" ? [0,194,255] : [74,222,128];
        // trail
        const trail = ctx.createRadialGradient(px, py, 0, px, py, 10);
        trail.addColorStop(0, `rgba(${rr},${gg},${bb},0.9)`);
        trail.addColorStop(1, "transparent");
        ctx.fillStyle = trail;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();
        // bright dot
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      /* ── central core ── */
      // outer glow
      const cg1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, 88);
      cg1.addColorStop(0,   "rgba(0,229,176,0.45)");
      cg1.addColorStop(0.45,"rgba(0,194,255,0.18)");
      cg1.addColorStop(1,   "transparent");
      ctx.fillStyle = cg1;
      ctx.beginPath();
      ctx.arc(cx, cy, 88, 0, Math.PI * 2);
      ctx.fill();

      // mid ring
      ctx.beginPath();
      ctx.arc(cx, cy, 52, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0,229,176,0.45)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#00E5B0";
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // rotating inner hex
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.012);
      hexRing(ctx, 0, 0, 38, 6, 0.5);
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.019);
      hexRing(ctx, 0, 0, 28, 6, 0.3);
      ctx.restore();

      // inner bright core
      const cg2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, 32);
      cg2.addColorStop(0,   "rgba(255,255,255,1)");
      cg2.addColorStop(0.35,"rgba(0,229,176,0.85)");
      cg2.addColorStop(0.75,"rgba(0,194,255,0.35)");
      cg2.addColorStop(1,   "transparent");
      ctx.fillStyle = cg2;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, 0, Math.PI * 2);
      ctx.fill();

      // "AI" label
      ctx.font = `bold 13px 'Space Grotesk', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#05070A";
      ctx.fillText("AI", cx, cy);

      t++;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="relative py-16 px-6 overflow-hidden">
      {/* wide ambient glow behind canvas */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full bg-[rgba(0,229,176,0.04)] blur-[80px]" />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[rgba(0,194,255,0.03)] blur-[60px]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Canvas container — big and centered, no headings */}
        <div
          className="relative"
          style={{ width: W, height: H, maxWidth: "100%" }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />

          {/* SVG node overlay */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox={`0 0 ${W} ${H}`}
          >
            {NODES.map((node) => {
              const { x, y } = polar(node.angle, ORBIT_R, cx, cy);
              const isHov = hovered === node.id;
              const [rr, gg, bb] = node.color === "#00E5B0" ? [0,229,176] : node.color === "#00C2FF" ? [0,194,255] : [74,222,128];
              return (
                <g key={node.id} style={{ transition: "all 0.25s" }}>
                  {/* outer pulse ring on hover */}
                  {isHov && (
                    <circle
                      cx={x} cy={y} r={44}
                      fill="none"
                      stroke={node.color}
                      strokeWidth={0.8}
                      opacity={0.35}
                    />
                  )}
                  {/* main circle */}
                  <circle
                    cx={x} cy={y}
                    r={isHov ? 34 : 26}
                    fill={`rgba(${rr},${gg},${bb},${isHov ? 0.18 : 0.1})`}
                    stroke={node.color}
                    strokeWidth={isHov ? 1.8 : 1.2}
                    opacity={isHov ? 1 : 0.65}
                    style={{
                      filter: isHov ? `drop-shadow(0 0 14px ${node.color})` : "none",
                      transition: "all 0.25s",
                    }}
                  />
                  {/* inner dot */}
                  <circle
                    cx={x} cy={y} r={isHov ? 6 : 4}
                    fill={node.color}
                    opacity={isHov ? 1 : 0.7}
                    style={{ transition: "all 0.25s" }}
                  />
                  {/* label */}
                  <text
                    x={x} y={y + (isHov ? 50 : 42)}
                    textAnchor="middle"
                    fill={isHov ? node.color : "#94A3B8"}
                    fontSize={isHov ? "11" : "10"}
                    fontFamily="Inter, sans-serif"
                    fontWeight="600"
                    letterSpacing="1"
                    style={{ transition: "all 0.25s", textTransform: "uppercase" }}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Invisible hit-targets */}
          <div className="absolute inset-0">
            {NODES.map((node) => {
              const { x, y } = polar(node.angle, ORBIT_R, cx, cy);
              const scaleX = canvasRef.current ? canvasRef.current.offsetWidth  / W : 1;
              const scaleY = canvasRef.current ? canvasRef.current.offsetHeight / H : 1;
              return (
                <button
                  key={node.id}
                  style={{
                    position: "absolute",
                    left:   x * scaleX - 34,
                    top:    y * scaleY - 34,
                    width:  68,
                    height: 68,
                    borderRadius: "50%",
                    cursor: "pointer",
                    background: "transparent",
                    border: "none",
                  }}
                  onMouseEnter={() => handleHover(node.id)}
                  onMouseLeave={() => handleHover(null)}
                  onClick={() =>
                    document.querySelector(node.href)?.scrollIntoView({ behavior: "smooth" })
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
