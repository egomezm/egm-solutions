import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTheme } from '../hooks/useTheme';
import styles from './NeuralCanvas.module.css';

export interface NeuralCanvasProps {
  /** Accessible description; the canvas is otherwise decorative. */
  label: string;
  className?: string;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
}

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rgba(hex: string, a: number) {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/**
 * Interactive neural-network backdrop. Nodes drift, link to neighbours, react to the cursor and
 * scroll, and a few key paths pulse in the accent colour. Node count is capped on small screens,
 * the loop pauses off-screen/hidden, and with reduced motion a single static frame is drawn.
 */
export function NeuralCanvas({ label, className }: NeuralCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext?.('2d');
    if (!canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const aqua = css.getPropertyValue('--c-aqua') || '#3fe0c5';
    const accent = css.getPropertyValue('--c-accent') || '#f26522';
    const lineAlpha = theme === 'dark' ? 0.32 : 0.45;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let paths: number[][] = [];
    const pulses = [0, 0.35, 0.7];
    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = performance.now();
    let lastFrame = last;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 32 : w < 1024 ? 52 : 76;
      const rand = rng(20);
      nodes = Array.from({ length: count }, () => ({
        x: rand() * w,
        y: rand() * h,
        vx: (rand() - 0.5) * 0.25,
        vy: (rand() - 0.5) * 0.25,
        depth: 0.3 + rand() * 0.7,
      }));
      // Key paths: greedy walks across nearest unvisited neighbours.
      paths = [];
      for (let p = 0; p < pulses.length; p++) {
        let cur = Math.floor(rand() * nodes.length);
        const chain = [cur];
        for (let s = 0; s < 6; s++) {
          let best = -1;
          let bd = Infinity;
          nodes.forEach((n, i) => {
            if (chain.includes(i)) return;
            const d = (n.x - nodes[cur].x) ** 2 + (n.y - nodes[cur].y) ** 2;
            if (d < bd && d > 400) {
              bd = d;
              best = i;
            }
          });
          if (best < 0) break;
          chain.push(best);
          cur = best;
        }
        paths.push(chain);
      }
    };

    const pos = (n: Node) => ({ x: n.x, y: n.y + ((scrollY * 0.06 * n.depth) % h) });

    const draw = (animatePulse: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const link = Math.min(170, Math.max(110, w / 7));
      const ps = nodes.map(pos);
      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const d = Math.hypot(dx, dy);
          if (d < link) {
            ctx.strokeStyle = rgba(aqua, (1 - d / link) * lineAlpha);
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }
      if (pointer.active) {
        ps.forEach((p) => {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < 160) {
            ctx.strokeStyle = rgba(aqua, (1 - d / 160) * 0.7);
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        });
      }
      ps.forEach((p, i) => {
        ctx.fillStyle = rgba(aqua, 0.5 + nodes[i].depth * 0.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4 + nodes[i].depth * 1.4, 0, Math.PI * 2);
        ctx.fill();
      });
      // Pulsing key paths in the accent colour.
      paths.forEach((chain, pi) => {
        if (chain.length < 2) return;
        const segs = chain.length - 1;
        const prog = animatePulse ? pulses[pi] : 0.55;
        ctx.strokeStyle = rgba(accent, 0.28);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        chain.forEach((id, k) =>
          k ? ctx.lineTo(ps[id].x, ps[id].y) : ctx.moveTo(ps[id].x, ps[id].y),
        );
        ctx.stroke();
        const f = prog * segs;
        const k = Math.min(segs - 1, Math.floor(f));
        const t = f - k;
        const a = ps[chain[k]];
        const b = ps[chain[k + 1]];
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 16);
        g.addColorStop(0, rgba(accent, 0.95));
        g.addColorStop(1, rgba(accent, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const step = (now: number) => {
      const dt = Math.max(0, Math.min(48, now - last)) / 16.7;
      last = now;
      lastFrame = now;
      nodes.forEach((n) => {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 140 && d > 1) {
            n.x += (dx / d) * 0.6 * dt;
            n.y += (dy / d) * 0.6 * dt;
          }
        }
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.min(w, Math.max(0, n.x));
        n.y = Math.min(h, Math.max(0, n.y));
      });
      for (let i = 0; i < pulses.length; i++) pulses[i] = (pulses[i] + 0.0035 * dt) % 1;
      try {
        draw(true);
      } catch {
        // A bad frame must never end the loop.
      }
      if (running) raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (reduced || !visible || document.hidden) return;
      if (running) {
        // Already running: only restart when the loop has stalled.
        if (performance.now() - lastFrame < 500) return;
        cancelAnimationFrame(raf);
      }
      running = true;
      last = lastFrame = performance.now();
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (!running) draw(false);
    };
    const onVis = () => (document.hidden ? stop() : start());
    const onWake = () => start();
    const watchdog = window.setInterval(() => {
      if (!document.hidden && visible && !reduced) start();
    }, 1500);
    const onResize = () => {
      build();
      draw(false);
    };

    build();
    draw(false);
    start();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', onWake);
    window.addEventListener('pageshow', onWake);

    return () => {
      stop();
      window.clearInterval(watchdog);
      window.removeEventListener('focus', onWake);
      window.removeEventListener('pageshow', onWake);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced, theme]);

  return (
    <canvas
      ref={ref}
      className={`${styles.canvas} ${className ?? ''}`}
      role="img"
      aria-label={label}
    />
  );
}
