<script lang="ts">
  import { pillars } from '../data';
  import { reveal } from '../attachments/reveal';
  import { spotlight } from '../attachments/spotlight';
  import Icon, { type IconName } from './Icon.svelte';
  import SectionHeader from './SectionHeader.svelte';

  const gradients = [
    'from-cyan-400 to-sky-500',
    'from-emerald-400 to-teal-500',
    'from-violet-400 to-indigo-500',
    'from-amber-300 to-orange-500',
    'from-pink-400 to-rose-500',
    'from-fuchsia-400 to-purple-500',
  ];
</script>

<section id="diferenciais" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <SectionHeader
    kicker="O que eu entrego"
    title="Não só código: produto pronto para o mundo real."
    text="Os mesmos princípios aparecem em todos os meus projetos e são o que eu levo para o seu time."
  />

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each pillars as p, i (p.title)}
      <div
        {@attach reveal(i * 70)}
        {@attach spotlight}
        class={[
          'spotlight-card group rounded-3xl border border-white/[0.07] bg-ink-900/60 p-7 backdrop-blur-xl transition-colors hover:bg-ink-800/60',
          (i === 0 || i === 5) && 'lg:col-span-2',
        ]}
      >
        <div
          class="grid size-11 place-items-center rounded-xl bg-gradient-to-br {gradients[i]} text-ink-950 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        >
          <Icon name={p.icon as IconName} class="size-5" stroke={2} />
        </div>
        <h3 class="mt-6 font-display text-xl font-semibold text-white">{p.title}</h3>
        <p class="mt-2 leading-relaxed text-slate-400">{p.text}</p>
      </div>
    {/each}
  </div>
</section>
