<script lang="ts">
  import { t, type Project } from '../i18n';
  import { reveal } from '../attachments/reveal';
  import { spotlight } from '../attachments/spotlight';
  import Icon, { type IconName } from './Icon.svelte';
  import ScreenshotStage from './ScreenshotStage.svelte';

  let { project, index }: { project: Project; index: number } = $props();

  const flip = $derived(index % 2 === 1);
  let tab = $state<'product' | 'engineering'>('product');

  const linkIcon: Record<Project['links'][number]['kind'], IconName> = {
    play: 'play',
    site: 'external',
    github: 'github',
  };
</script>

<article
  id={project.slug}
  {@attach reveal()}
  {@attach spotlight}
  class="spotlight-card scroll-mt-24 rounded-[2rem] border border-white/[0.07] bg-ink-900/60 p-6 backdrop-blur-xl sm:p-10"
  style="--spot: {project.accent.from}; --spot-soft: {project.accent.soft.replace(/[\d.]+\)$/, '0.10)')}"
>
  <div class={['grid items-center gap-10 lg:grid-cols-2 lg:gap-14', flip && 'lg:[&>*:first-child]:order-2']}>
    <div>
      <div class="flex items-center gap-4">
        <img
          src={project.icon}
          alt="{t.ui.iconOf} {project.name}"
          width="64"
          height="64"
          class="size-16 rounded-2xl ring-1 ring-white/10"
          style="box-shadow: 0 10px 40px -8px {project.accent.soft}"
        />
        <div>
          <div class="flex items-center gap-2 font-mono text-[11px] tracking-widest text-slate-500 uppercase">
            <span>0{index + 1}</span>
            <span class="h-px w-6 bg-white/15"></span>
            <span>{project.category}</span>
          </div>
          <h3 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.name}</h3>
          {#if project.publisher}
            <p class="mt-0.5 text-xs text-slate-500">{t.ui.by} <span class="text-slate-300">{project.publisher}</span></p>
          {/if}
        </div>
      </div>

      <p
        class="mt-6 bg-clip-text font-display text-xl leading-snug font-medium text-transparent sm:text-2xl"
        style="background-image: linear-gradient(90deg, #fff 30%, {project.accent.to})"
      >
        {project.tagline}
      </p>
      <p class="mt-4 leading-relaxed text-slate-400">{project.description}</p>

      <!-- métricas -->
      <div class="mt-6 flex flex-wrap gap-2 font-mono text-xs">
        {#if project.rating}
          <span class="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-200">
            <Icon name="star" fill class="size-3.5 text-amber-300" />
            {project.rating.value}
            <span class="text-slate-500">({project.rating.count} {t.ui.ratings})</span>
          </span>
        {/if}
        {#if project.downloads}
          <span class="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-200">
            <Icon name="download" class="size-3.5 text-slate-400" />
            {project.downloads} {t.ui.downloads}
          </span>
        {/if}
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-slate-400">
          {t.ui.updatedOn} {project.updated}
        </span>
      </div>

      <!-- abas produto / engenharia -->
      <div class="mt-8">
        <div class="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1 text-sm" role="tablist">
          {#each [['product', t.ui.tabProduct], ['engineering', t.ui.tabEngineering]] as [key, label] (key)}
            <button
              role="tab"
              aria-selected={tab === key}
              onclick={() => (tab = key as typeof tab)}
              class={[
                'rounded-lg px-3.5 py-1.5 transition',
                tab === key ? 'bg-white/10 text-white shadow-inner' : 'text-slate-400 hover:text-slate-200',
              ]}>{label}</button
            >
          {/each}
        </div>

        <div role="tabpanel"><ul class="mt-5 space-y-3">
          {#each tab === 'product' ? project.highlights : project.engineering as item, i (tab + i)}
            <li class="flex gap-3 text-[15px] leading-relaxed text-slate-300">
              <span
                class="mt-1.5 grid size-4 shrink-0 place-items-center rounded-full"
                style="background: linear-gradient(135deg, {project.accent.from}, {project.accent.to})"
              >
                <Icon name="check" class="size-2.5 text-ink-950" stroke={3.5} />
              </span>
              {item}
            </li>
          {/each}
        </ul></div>
      </div>

      <div class="mt-7 flex flex-wrap gap-1.5">
        {#each project.tags as tag}
          <span class="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400 ring-1 ring-white/[0.06]">#{tag}</span>
        {/each}
      </div>

      <div class="mt-8 flex flex-wrap gap-3">
        {#each project.links as link, i (link.href)}
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            class={[
              'group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition',
              i === 0
                ? 'text-ink-950 hover:brightness-110'
                : 'border border-white/10 bg-white/[0.03] text-white hover:border-white/25 hover:bg-white/[0.07]',
            ]}
            style={i === 0 ? `background: linear-gradient(135deg, ${project.accent.from}, ${project.accent.to})` : ''}
          >
            <Icon name={linkIcon[link.kind]} class="size-4" fill={link.kind === 'play'} />
            {link.label}
          </a>
        {/each}
      </div>
    </div>

    <ScreenshotStage {project} />
  </div>
</article>
