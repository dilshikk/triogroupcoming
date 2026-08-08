import { useEffect, useRef } from "react";
import { MotionValue } from "motion/react";

type Props = { mouseX: MotionValue<number>; mouseY: MotionValue<number> };

export default function ParticleField({ mouseX, mouseY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const unsubX = mouseX.on("change", (v) => { mousePos.current.x = v; });
    const unsubY = mouseY.on("change", (v) => { mousePos.current.y = v; });
    return () => { unsubX(); unsubY(); };
  }, [mouseX, mouseY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    type Particle = { x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string; depth: number };
    const particles: Particle[] = [];
    const colors = ["oklch(0.82 0.06 85)", "oklch(0.9 0 0)", "oklch(0.5 0.08 250)"];
    for (let i = 0; i < 120; i++) {
      const depth = Math.random();
      particles.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.2 * (1 - depth * 0.5), vy: (Math.random() - 0.5) * 0.2 * (1 - depth * 0.5), size: Math.random() * 1.2 + 0.2, opacity: Math.random() * 0.3 + 0.05, color: colors[Math.floor(Math.random() * colors.length)], depth });
    }
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const mx = mousePos.current.x * 0.02;
      const my = mousePos.current.y * 0.02;
      for (const p of particles) {
        p.x += p.vx + mx * p.depth * 0.3;
        p.y += p.vy + my * p.depth * 0.3;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    const handleResize = () => { width = window.innerWidth; height = window.innerHeight; canvas.width = width; canvas.height = height; };
    window.addEventListener("resize", handleResize);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", handleResize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}
