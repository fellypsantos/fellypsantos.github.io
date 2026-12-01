<script lang="ts">
  import { credentials, journey } from '../data';
  import { reveal } from '../attachments/reveal';
  import SectionHeader from './SectionHeader.svelte';
</script>

<section id="trajetoria" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <SectionHeader
    kicker="Trajetória"
    title="Mais de uma década transformando processos em software."
    text="Comecei ensinando VBA e automatizando tarefas repetitivas. Hoje entrego APIs, dashboards, apps mobile e ferramentas desktop, sempre com foco em código limpo e impacto real."
  />

  <ol class="relative">
    <!-- linha vertical brilhante -->
    <div
      class="absolute top-2 bottom-0 left-[6px] w-px bg-gradient-to-b from-neon-cyan via-neon-violet to-transparent sm:left-[11.5rem]"
      aria-hidden="true"
    ></div>

    {#each journey as item, i (item.title)}
      <li {@attach reveal(i * 90)} class="relative grid gap-2 pb-14 pl-9 last:pb-0 sm:grid-cols-[11.5rem_1fr] sm:gap-0 sm:pl-0">
        <div class="font-mono text-sm text-slate-500 sm:pt-1.5 sm:pr-10 sm:text-right">{item.period}</div>

        <span
          class="absolute top-2 left-0 size-3.5 rounded-full border-2 border-ink-950 bg-neon-violet shadow-[0_0_20px_2px_rgba(167,139,250,0.7)] sm:left-[calc(11.5rem-6px)]"
          aria-hidden="true"
        ></span>

        <div class="sm:pl-10">
          <h3 class="font-display text-2xl font-semibold text-white">{item.title}</h3>
          <p class="mt-1 text-sm font-medium text-neon-cyan">{item.org}</p>
          <p class="mt-4 max-w-2xl leading-relaxed text-slate-400">{item.text}</p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            {#each item.tags as t}
              <span class="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300">{t}</span>
            {/each}
          </div>
        </div>
      </li>
    {/each}
  </ol>

  <div class="mt-16 grid gap-4 sm:grid-cols-2">
    <div {@attach reveal()} class="rounded-3xl border border-white/[0.07] bg-ink-900/60 p-7 backdrop-blur-xl">
      <h3 class="font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">Idiomas</h3>
      <ul class="mt-5 space-y-3">
        {#each credentials.languages as l (l.name)}
          <li class="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3 last:border-none last:pb-0">
            <span class="font-display text-lg text-white">{l.name}</span>
            <span class="text-sm text-slate-400">{l.level}</span>
          </li>
        {/each}
      </ul>
    </div>
    <div {@attach reveal(90)} class="rounded-3xl border border-white/[0.07] bg-ink-900/60 p-7 backdrop-blur-xl">
      <h3 class="font-mono text-xs tracking-[0.2em] text-slate-500 uppercase">Certificações</h3>
      <ul class="mt-5 flex flex-wrap gap-2">
        {#each credentials.certifications as c (c)}
          <li class="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300">{c}</li>
        {/each}
      </ul>
    </div>
  </div>
</section>
