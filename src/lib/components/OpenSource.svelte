<script lang="ts">
  import { openSource, profile } from '../data';
  import { reveal } from '../attachments/reveal';
  import { spotlight } from '../attachments/spotlight';
  import { tilt } from '../attachments/tilt';
  import Icon from './Icon.svelte';
  import SectionHeader from './SectionHeader.svelte';

  const langColor: Record<string, string> = {
    JavaScript: '#f7df1e',
    TypeScript: '#3178c6',
    'C#': '#9b4f96',
    Python: '#3572a5',
  };
</script>

<section id="open-source" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <SectionHeader
    kicker="Open source"
    title="Ferramentas que nasceram de problemas do dia a dia."
    text="Automação para sistemas do SUS, utilitários desktop e bibliotecas de baixo nível, todos abertos no GitHub."
  />

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {#each openSource as repo, i (repo.name)}
      <div {@attach reveal(i * 60)}>
        <a
          href={repo.href}
          target="_blank"
          rel="noreferrer"
          {@attach spotlight}
          {@attach tilt(6)}
          class="spotlight-card group flex h-full flex-col rounded-3xl border border-white/[0.07] bg-ink-900/60 p-6 backdrop-blur-xl"
        >
          <div class="flex items-center justify-between text-slate-500">
            <Icon name="code" class="size-5" />
            <Icon name="external" class="size-4 opacity-0 transition group-hover:opacity-100" />
          </div>
          <h3 class="mt-5 font-mono text-[15px] font-semibold break-all text-white">{repo.name}</h3>
          <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{repo.text}</p>
          <div class="mt-6 flex items-center gap-4 font-mono text-xs text-slate-500">
            <span class="flex items-center gap-1.5">
              <span class="size-2.5 rounded-full" style="background: {langColor[repo.lang] ?? '#888'}"></span>
              {repo.lang}
            </span>
            {#if repo.stars}
              <span class="flex items-center gap-1"><Icon name="star" class="size-3.5" /> {repo.stars}</span>
            {/if}
          </div>
        </a>
      </div>
    {/each}
  </div>

  <a
    href={profile.links.github}
    target="_blank"
    rel="noreferrer"
    class="group mt-10 inline-flex items-center gap-2 font-mono text-sm text-slate-400 transition hover:text-white"
  >
    <Icon name="github" class="size-4" /> ver todos os repositórios
    <Icon name="arrowRight" class="size-4 transition-transform group-hover:translate-x-1" />
  </a>
</section>
