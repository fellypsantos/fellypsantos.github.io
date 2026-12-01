<script lang="ts">
  import Background from './lib/components/Background.svelte';
  import Nav from './lib/components/Nav.svelte';
  import Hero from './lib/components/Hero.svelte';
  import Projects from './lib/components/Projects.svelte';
  import Stack from './lib/components/Stack.svelte';
  import Pillars from './lib/components/Pillars.svelte';
  import Journey from './lib/components/Journey.svelte';
  import OpenSource from './lib/components/OpenSource.svelte';
  import Contact from './lib/components/Contact.svelte';
  import { t } from './lib/i18n';

  const year = new Date().getFullYear();
</script>

<a
  href="#{t.ids.projects}"
  class="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
  >{t.ui.skipToContent}</a
>

<Background />
<Nav />

<main>
  <Hero />
  <Projects />
  <Stack />
  <Pillars />
  <Journey />
  <OpenSource />
  <Contact />
</main>

<footer class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/[0.06] px-6 py-10 font-mono text-xs text-slate-500 sm:flex-row">
  <p>© {year} {t.profile.name}</p>
  <p>
    {t.ui.builtWith} <span class="text-orange-400">Svelte 5</span> · <span class="text-violet-400">Vite</span> ·
    <span class="text-cyan-400">Tailwind 4</span>
  </p>
</footer>
