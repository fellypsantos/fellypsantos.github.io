<script lang="ts">
  import { t } from '../i18n';

  const { stack } = t;
</script>

<section aria-label={t.ui.technologies} class="relative overflow-hidden py-16">
  <ul class="sr-only">
    {#each stack.flat() as tech}<li>{tech}</li>{/each}
  </ul>
  <div class="[mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
    {#each stack as row, r}
      <div
        class={[
          'flex w-max gap-4 py-2 hover:[animation-play-state:paused]',
          r === 0 ? 'animate-marquee' : 'animate-marquee-reverse',
        ]}
      >
        {#each [...row, ...row, ...row, ...row] as tech}
          <span
            class="rounded-2xl border border-white/[0.08] bg-white/[0.025] px-6 py-3 font-display text-lg whitespace-nowrap text-slate-300 backdrop-blur transition hover:border-neon-violet/50 hover:text-white"
          >
            {tech}
          </span>
        {/each}
      </div>
    {/each}
  </div>
</section>
