<script lang="ts">
  import { reveal } from '../attachments/reveal';

  let { kicker, title, text }: { kicker: string; title: string; text?: string } = $props();
</script>

<header class="mb-14 max-w-2xl">
  <p {@attach reveal()} class="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-neon-cyan uppercase">
    <span class="h-px w-8 bg-gradient-to-r from-transparent to-neon-cyan"></span>
    {kicker}
  </p>
  <h2 {@attach reveal(80)} class="mt-4 font-display text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl">
    {title}
  </h2>
  {#if text}
    <p {@attach reveal(160)} class="mt-5 text-lg leading-relaxed text-pretty text-slate-400">{text}</p>
  {/if}
</header>
