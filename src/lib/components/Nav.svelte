<script lang="ts">
  import { otherLocale, other, rememberLocale, switchHref, t } from '../i18n';
  import Icon from './Icon.svelte';

  const { nav, profile } = t;

  let scrollY = $state(0);
  let innerHeight = $state(1);
  let docHeight = $state(1);
  let open = $state(false);
  let active = $state('');

  const progress = $derived(Math.min(1, scrollY / Math.max(1, docHeight - innerHeight)));
  const scrolled = $derived(scrollY > 24);

  $effect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active = e.target.id;
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));

    const ro = new ResizeObserver(() => (docHeight = document.documentElement.scrollHeight));
    ro.observe(document.body);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  });
</script>

<svelte:window bind:scrollY bind:innerHeight onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<div class="fixed inset-x-0 top-0 z-50 h-0.5">
  <div
    class="h-full origin-left bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-pink"
    style="transform: scaleX({progress})"
  ></div>
</div>

<header class="fixed inset-x-0 top-3 z-40 flex justify-center px-4">
  <nav
    class={[
      'flex w-full max-w-5xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500',
      scrolled ? 'glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]' : 'border border-transparent',
    ]}
    aria-label={t.ui.navAria}
  >
    <a href="#topo" class="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-white">
      <span
        class="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-neon-cyan via-neon-violet to-neon-pink text-sm font-bold text-ink-950 transition-transform duration-500 group-hover:rotate-[360deg]"
        >FS</span
      >
      <span class="hidden sm:inline">{profile.name}</span>
    </a>

    <ul class="hidden items-center gap-1 md:flex">
      {#each nav as item (item.id)}
        <li>
          <a
            href="#{item.id}"
            class={[
              'relative rounded-lg px-3 py-1.5 text-sm transition-colors',
              active === item.id ? 'text-white' : 'text-slate-400 hover:text-white',
            ]}
          >
            {#if active === item.id}
              <span class="absolute inset-0 -z-10 rounded-lg bg-white/[0.07] ring-1 ring-white/10"></span>
            {/if}
            {item.label}
          </a>
        </li>
      {/each}
    </ul>

    <div class="flex items-center gap-2">
      <a
        href={switchHref(otherLocale)}
        hreflang={other.meta.htmlLang}
        lang={other.meta.htmlLang}
        onclick={() => rememberLocale(otherLocale)}
        title={other.meta.switchTo}
        aria-label={other.meta.switchTo}
        class="grid h-9 place-items-center rounded-lg border border-white/10 px-2.5 font-mono text-xs font-medium text-slate-300 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
        >{other.meta.switchLabel}</a
      >
      <a
        href={profile.links.github}
        target="_blank"
        rel="noreferrer"
        class="grid size-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white"
        aria-label="GitHub"
      >
        <Icon name="github" class="size-[18px]" />
      </a>
      <a
        href="#{t.ids.contact}"
        class="hidden rounded-lg bg-white px-3.5 py-1.5 text-sm font-medium text-ink-950 transition hover:bg-neon-cyan sm:block"
        >{t.ui.letsTalk}</a
      >
      <button
        class="grid size-9 place-items-center rounded-lg text-slate-300 hover:bg-white/5 md:hidden"
        onclick={() => (open = !open)}
        aria-expanded={open}
        aria-label={t.ui.openMenu}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
    </div>
  </nav>
</header>

{#if open}
  <div class="fixed inset-x-4 top-20 z-40 rounded-2xl glass p-2 md:hidden">
    {#each nav as item (item.id)}
      <a
        href="#{item.id}"
        onclick={() => (open = false)}
        class="block rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5">{item.label}</a
      >
    {/each}
  </div>
{/if}
