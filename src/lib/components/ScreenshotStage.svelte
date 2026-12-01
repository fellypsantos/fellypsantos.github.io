<script lang="ts">
  import { t, type Project } from '../i18n';

  let { project }: { project: Project } = $props();

  let index = $state(0);
  let paused = $state(false);
  let visible = $state(false);
  let el: HTMLElement;

  const total = $derived(project.screenshots.length);

  /** Distância circular do slide i até o ativo, entre -total/2 e total/2 */
  function offset(i: number) {
    let d = i - index;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  }

  const go = (i: number) => (index = (i + total) % total);

  $effect(() => {
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  });

  $effect(() => {
    if (!visible || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => go(index + 1), 3200);
    return () => clearInterval(id);
  });

  // Gestos de swipe no celular
  let startX = 0;
  function onpointerdown(e: PointerEvent) {
    startX = e.clientX;
  }
  function onpointerup(e: PointerEvent) {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  }
</script>

<div
  bind:this={el}
  class="relative select-none"
  role="group"
  aria-roledescription={t.ui.carousel}
  aria-label="{t.ui.screenshotsOf} {project.name}"
  onmouseenter={() => (paused = true)}
  onmouseleave={() => (paused = false)}
  {onpointerdown}
  {onpointerup}
>
  <!-- brilho da marca -->
  <div
    class="absolute inset-x-[10%] top-[15%] bottom-[10%] rounded-full blur-3xl opacity-70"
    style="background: radial-gradient(circle, {project.accent.soft}, transparent 70%)"
  ></div>

  <div class="relative h-[440px] overflow-hidden [perspective:1400px] [mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)] sm:h-[520px]">
    {#each project.screenshots as src, i (src)}
      {@const d = offset(i)}
      {@const abs = Math.abs(d)}
      <button
        type="button"
        tabindex={d === 0 ? -1 : 0}
        onclick={() => go(i)}
        aria-label={t.ui.showScreen(i + 1, total)}
        class="absolute top-1/2 left-1/2 w-[200px] overflow-hidden rounded-[1.6rem] bg-ink-800 ring-1 ring-white/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[240px]"
        style="
          transform: translate(-50%, -50%) translateX({d * 46}%) translateZ({-abs * 160}px) rotateY({d * -24}deg) scale({1 - abs * 0.08});
          z-index: {10 - abs};
          opacity: {abs > 2 ? 0 : 1 - abs * 0.28};
          filter: brightness({1 - abs * 0.25});
          box-shadow: {d === 0 ? `0 30px 80px -20px ${project.accent.soft}, 0 0 0 1px rgba(255,255,255,0.08)` : 'none'};
          pointer-events: {abs > 2 ? 'none' : 'auto'};
        "
      >
        <img
          {src}
          alt={t.ui.screenAlt(i + 1, project.name)}
          loading="lazy"
          decoding="async"
          draggable="false"
          class="block h-auto w-full"
        />
      </button>
    {/each}
  </div>

  <div class="relative mt-4 flex justify-center gap-2">
    {#each project.screenshots as _, i}
      <button
        type="button"
        onclick={() => go(i)}
        aria-label={t.ui.goToScreen(i + 1)}
        aria-current={i === index}
        class="h-1.5 rounded-full transition-all duration-500"
        style="width: {i === index ? 28 : 8}px; background: {i === index
          ? `linear-gradient(90deg, ${project.accent.from}, ${project.accent.to})`
          : 'rgba(255,255,255,0.18)'}"
      ></button>
    {/each}
  </div>
</div>
