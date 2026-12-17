import { useEffect, useRef } from "react";

export default function Snowfall() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    let flakes = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const create = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3 + 1,
      speed: Math.random() * 0.8 + 0.4,
      sway: Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
    });
    flakes = Array.from({ length: 90 }, create);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      flakes.forEach((f) => {
        f.y += f.speed;
        f.phase += 0.02;
        f.x += Math.sin(f.phase) * f.sway * 0.3;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 pointer-events-none z-[5]" />;
}