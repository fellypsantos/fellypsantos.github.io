<script lang="ts">
  import type { Attachment } from 'svelte/attachments';

  let mx = $state(50);
  let my = $state(30);

  function onpointermove(e: PointerEvent) {
    mx = (e.clientX / innerWidth) * 100;
    my = (e.clientY / innerHeight) * 100;
  }

  /** Constelação de partículas leves conectadas por linhas. */
  const constellation: Attachment<HTMLCanvasElement> = (canvas) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(devicePixelRatio, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let points: P[] = [];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, (w * h) / 22000));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 0.3,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            ctx.strokeStyle = `rgba(167,139,250,${(1 - d / 140) * 0.14})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(186,230,253,0.55)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  };
</script>

<svelte:window {onpointermove} />

<div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
  <!-- Aurora -->
  <div class="absolute -top-1/3 -left-1/4 size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_60%)] blur-3xl animate-aurora"></div>
  <div
    class="absolute top-1/4 -right-1/4 size-[65vmax] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_60%)] blur-3xl animate-aurora [animation-delay:-6s]"
  ></div>
  <div
    class="absolute -bottom-1/3 left-1/4 size-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.12),transparent_60%)] blur-3xl animate-aurora [animation-delay:-12s]"
  ></div>

  <!-- Grade em perspectiva -->
  <div
    class="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_50%_0%,black_20%,transparent_70%)]"
  ></div>

  <canvas {@attach constellation} class="absolute inset-0 size-full"></canvas>

  <!-- Luz que segue o mouse -->
  <div
    class="absolute inset-0"
    style="background: radial-gradient(600px circle at {mx}% {my}%, rgba(99,102,241,0.08), transparent 60%)"
  ></div>

  <!-- Ruído -->
  <div
    class="absolute inset-0 opacity-[0.035] mix-blend-overlay"
    style="background-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)"
  ></div>
</div>
