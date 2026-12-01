<script lang="ts">
  import { t } from '../i18n';
  import { reveal } from '../attachments/reveal';
  import Icon, { type IconName } from './Icon.svelte';

  const { company, profile } = t;

  const channels = (
    [
      { label: 'LinkedIn', href: profile.links.linkedin, icon: 'linkedin' },
      { label: 'GitHub', href: profile.links.github, icon: 'github' },
      { label: t.ui.email, href: profile.links.email ? `mailto:${profile.links.email}` : '', icon: 'mail' },
    ] satisfies { label: string; href: string; icon: IconName }[]
  ).filter((c) => c.href);
</script>

<section id={t.ids.contact} class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <div
    {@attach reveal()}
    class="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-ink-900/70 px-6 py-20 text-center backdrop-blur-xl sm:px-16"
  >
    <div
      class="absolute -top-56 left-1/2 -ml-72 size-[36rem] rounded-full bg-[conic-gradient(from_90deg,#22d3ee,#a78bfa,#f472b6,#22d3ee)] opacity-20 blur-3xl animate-spin-slow"
    ></div>
    <div
      class="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
    ></div>

    <div class="relative">
      <p class="font-mono text-xs tracking-[0.25em] text-neon-cyan uppercase">{t.sections.contact.kicker}</p>
      <h2 class="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight text-balance text-white sm:text-6xl">
        {t.sections.contact.titleStart} <span class="text-gradient animate-gradient">{t.sections.contact.titleHighlight}</span>
      </h2>
      <div class="relative mx-auto mt-12 w-fit">
        <div class="absolute inset-0 -z-10 scale-125 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.08),transparent)] blur-2xl"></div>
        <img src={company.logo} alt={company.name} width="460" height="163" class="h-28 w-auto opacity-95 sm:h-40" />
      </div>
      <p class="mx-auto mt-8 max-w-2xl text-lg text-pretty text-slate-400">{company.pitch}</p>

      <ul class="mt-8 flex flex-wrap justify-center gap-2">
        {#each company.terms as t (t)}
          <li class="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-slate-200">
            <Icon name="check" class="size-3.5 text-emerald-400" stroke={3} />{t}
          </li>
        {/each}
      </ul>

      <div class="mt-10 flex flex-wrap justify-center gap-3">
        {#each channels as c, i (c.label)}
          <a
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            class={[
              'group inline-flex items-center gap-2.5 rounded-xl px-6 py-3 font-medium transition',
              i === 0
                ? 'bg-white text-ink-950 hover:shadow-[0_0_50px_-5px_rgba(34,211,238,0.7)]'
                : 'border border-white/10 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]',
            ]}
          >
            <Icon name={c.icon} class="size-[18px]" />
            {c.label}
            <Icon name="arrowRight" class="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>
