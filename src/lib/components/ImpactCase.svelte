<script lang="ts">
  import { t } from '../i18n';
  import { reveal } from '../attachments/reveal';
  import { spotlight } from '../attachments/spotlight';
  import type { Attachment } from 'svelte/attachments';

  const { impactCase } = t;

  /** Conta de 0 até o valor quando o número entra na tela. */
  function countUp(target: number): Attachment<HTMLElement> {
    return (node) => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      node.textContent = reduce ? String(target) : '0';
      if (reduce) return;
      let raf = 0;
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 1600);
          node.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 4))));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      });
      io.observe(node);
      return () => {
        io.disconnect();
        cancelAnimationFrame(raf);
      };
    };
  }
</script>

<article
  {@attach reveal()}
  {@attach spotlight}
  class="spotlight-card relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-ink-900/60 p-6 backdrop-blur-xl sm:p-10"
  style="--spot: #22d3ee; --spot-soft: rgba(34,211,238,0.08)"
>
  <div
    class="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.25),transparent_65%)] blur-2xl"
  ></div>
  <div
    class="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.2),transparent_65%)] blur-2xl"
  ></div>

  <div class="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
    <div>
      <div class="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-widest text-slate-500 uppercase">
        <span class="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-1 text-cyan-300">{t.ui.impactBadge}</span>
        <span>{impactCase.period}</span>
      </div>
      <h3 class="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">{impactCase.name}</h3>
      <p class="mt-4 font-display text-xl leading-snug font-medium text-slate-200 sm:text-2xl">{impactCase.title}</p>
      <p class="mt-4 leading-relaxed text-slate-400">{impactCase.text}</p>
      <div class="mt-6 flex flex-wrap gap-1.5">
        {#each impactCase.tags as tag}
          <span class="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400 ring-1 ring-white/[0.06]">#{tag}</span>
        {/each}
      </div>
    </div>

    <dl class="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
      {#each impactCase.metrics as m, i (m.label)}
        <div
          class="flex flex-col-reverse rounded-2xl border border-white/[0.08] bg-ink-950/50 px-6 py-5"
          style="box-shadow: inset 0 1px 0 rgba(255,255,255,0.04)"
        >
          <dt class="mt-1 text-sm text-slate-400">{m.label}</dt>
          <dd
            class={[
              'font-display text-5xl font-bold tracking-tight tabular-nums',
              i === 0 ? 'text-gradient animate-gradient' : 'text-white',
            ]}
          >
            <span {@attach countUp(m.value)}></span><span class="text-3xl">{m.suffix}</span>
          </dd>
        </div>
      {/each}
    </dl>
  </div>
</article>
