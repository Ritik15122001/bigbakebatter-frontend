import { useEffect, useRef } from 'react';
import { INTENSITY } from './presets';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Ambient festive layer on a single fixed, click-through canvas:
 *  - ambient particles by festival: glowing embers rising (Diwali), snow (Christmas),
 *    or confetti (New Year, Republic Day) falling
 *  - occasional firework bursts high on the screen, with gravity and fade
 * Respects prefers-reduced-motion (renders nothing), pauses when the tab is
 * hidden, and scales particle count to the viewport so phones stay smooth.
 */
export default function FestiveSky({ festival }) {
  const ref = useRef(null);
  const { preset, intensity, effects } = festival;

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const level = INTENSITY[intensity] || INTENSITY.medium;
    let w = 0;
    let h = 0;
    let raf = 0;
    let lights = [];
    let sparks = [];
    let nextBurst = performance.now() + 1800;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = effects.lights ? Math.round((w / 1000) * level.lights) + 4 : 0;
      lights = Array.from({ length: Math.min(count, 40) }, () => makeLight(true));
    };

    const kind = preset.particles || 'embers';
    const falling = kind !== 'embers';
    const makeLight = (anywhere) => ({
      x: rand(0, w),
      y: anywhere ? rand(0, h) : falling ? -rand(10, 60) : h + rand(10, 60),
      r: kind === 'snow' ? rand(1.4, 3.2) : rand(1, 2.2),
      vy: kind === 'snow' ? rand(0.35, 0.9) : kind === 'confetti' ? rand(0.6, 1.5) : rand(0.12, 0.42),
      tilt: rand(0, Math.PI * 2),
      sway: rand(0.4, 1.2),
      phase: rand(0, Math.PI * 2),
      color: pick(preset.lights),
    });

    const burst = () => {
      const x = rand(w * 0.12, w * 0.88);
      const y = rand(h * 0.1, h * 0.38);
      const color = pick(preset.fireworks);
      const accent = pick(preset.fireworks);
      const n = w < 640 ? 34 : 56;
      for (let i = 0; i < n; i += 1) {
        const angle = (Math.PI * 2 * i) / n + rand(-0.05, 0.05);
        const speed = rand(1.2, 3.4);
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, decay: rand(0.012, 0.02), color: i % 4 ? color : accent });
      }
    };

    const frame = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';

      for (const p of lights) {
        p.y += falling ? p.vy : -p.vy;
        p.phase += 0.02;
        const x = p.x + Math.sin(p.phase) * p.sway * 6;
        if (kind === 'snow') {
          // Soft white flake with a faint blue rim so it still shows on white sections.
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = 'rgba(96, 140, 200, 0.45)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (p.y > h + 20) Object.assign(p, makeLight(false));
          continue;
        }
        if (kind === 'confetti') {
          p.tilt += 0.06;
          ctx.save();
          ctx.translate(x, p.y);
          ctx.rotate(p.tilt);
          ctx.scale(1, Math.abs(Math.sin(p.tilt * 1.3)) * 0.9 + 0.1); // tumbling
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.r * 1.6, -p.r * 0.8, p.r * 3.2, p.r * 1.6);
          ctx.restore();
          if (p.y > h + 20) Object.assign(p, makeLight(false));
          continue;
        }
        const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(p.phase * 1.7));
        // Small bright spark with a tight warm halo — reads as a flame-lit ember
        // on both the dark hero and white sections (a wide soft glow looks like dust on white).
        const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 3.2);
        g.addColorStop(0, '#fff6d8');
        g.addColorStop(0.35, p.color);
        g.addColorStop(1, 'rgba(255,140,0,0)');
        ctx.globalAlpha = 0.85 * twinkle;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -20) Object.assign(p, makeLight(false));
      }

      if (effects.fireworks && preset.fireworks.length && t > nextBurst) {
        burst();
        nextBurst = t + rand(...level.burstEvery);
      }
      sparks = sparks.filter((s) => s.life > 0);
      ctx.lineCap = 'round';
      for (const s of sparks) {
        const px = s.x;
        const py = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.035;
        s.life -= s.decay;
        // Short streak from the previous position gives each spark a trail.
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px - s.vx * 2, py - s.vy * 2);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [preset, intensity, effects.lights, effects.fireworks]);

  return <canvas ref={ref} className="festive-sky" aria-hidden="true" />;
}
