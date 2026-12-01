<script lang="ts">
  import { t } from '../i18n';
  import { reveal } from '../attachments/reveal';
  import Icon from './Icon.svelte';

  const { profile, projects, stats } = t;

  // Efeito de digitação alternando os papéis
  let roleIndex = $state(0);
  let typed = $state('');

  $effect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    let deleting = false;

    const tick = () => {
      const word = profile.roles[roleIndex];
      if (reduce) {
        typed = word;
        timer = setTimeout(() => {
          roleIndex = (roleIndex + 1) % profile.roles.length;
          tick();
        }, 2600);
        return;
      }
      if (!deleting) {
        typed = word.slice(0, ++i);
        if (i === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        typed = word.slice(0, --i);
        if (i === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % profile.roles.length;
        }
      }
      timer = setTimeout(tick, deleting ? 35 : 70);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  });

  const orbit = projects.map((p, i) => ({ ...p, angle: (360 / projects.length) * i }));
</script>

<section id="topo" class="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 pt-28 pb-16">
  <div class="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
    <div>
      {#if profile.available}
        <div
          {@attach reveal()}
          class="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 font-mono text-xs text-emerald-300"
        >
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex size-2 rounded-full bg-emerald-400"></span>
          </span>
          {profile.availability}
        </div>
      {/if}

      <p {@attach reveal(80)} class="font-mono text-sm text-slate-400">
        <span class="text-neon-cyan">~/</span>{t.ui.hello}
      </p>
      <h1
        {@attach reveal(140)}
        class="mt-3 font-display text-6xl leading-[0.95] font-bold tracking-tighter text-white sm:text-7xl lg:text-8xl"
      >
        {profile.firstName}<br />
        <span class="text-gradient animate-gradient">{profile.lastName}</span>
      </h1>

      <p {@attach reveal(220)} class="mt-6 h-8 font-mono text-lg text-slate-300 sm:text-xl" aria-live="polite">
        <span class="text-neon-violet">&gt;</span>
        {typed}<span class="ml-0.5 inline-block h-5 w-2.5 translate-y-0.5 bg-neon-cyan animate-blink"></span>
      </p>

      <p {@attach reveal(300)} class="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
        <strong class="font-semibold text-slate-100">{profile.headline}</strong>
        {profile.summary}
      </p>

      <div {@attach reveal(380)} class="mt-10 flex flex-wrap gap-3">
        <a
          href="#{t.ids.projects}"
          class="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3 font-medium text-ink-950 transition hover:shadow-[0_0_40px_-5px_rgba(167,139,250,0.7)]"
        >
          <span
            class="absolute inset-0 -translate-x-full bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-pink transition-transform duration-500 group-hover:translate-x-0"
          ></span>
          <span class="relative">{t.ui.seeProjects}</span>
          <Icon name="arrowRight" class="relative size-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#{t.ids.contact}"
          class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 font-medium text-white backdrop-blur transition hover:border-white/25 hover:bg-white/[0.07]"
        >
          {t.ui.getInTouch}
        </a>
      </div>
    </div>

    <!-- Órbita com os apps -->
    <div {@attach reveal(250)} class="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
      <div class="absolute inset-[18%] rounded-full border border-white/10"></div>
      <div class="absolute inset-[4%] rounded-full border border-dashed border-white/[0.07] animate-spin-slower"></div>
      <div class="absolute inset-[30%] rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#a78bfa,#f472b6,#22d3ee)] opacity-25 blur-2xl animate-spin-slow"></div>

      <div class="absolute inset-[36%] grid place-items-center rounded-full glass">
        <div class="text-center">
          <div class="font-display text-4xl font-bold text-white">3</div>
          <div class="font-mono text-[10px] tracking-widest text-slate-400 uppercase">{t.ui.appsLive}</div>
        </div>
      </div>

      <div class="absolute inset-[4%] animate-spin-slow">
        {#each orbit as app (app.slug)}
          <a
            href="#{app.slug}"
            class="absolute top-1/2 left-1/2 -mt-9 -ml-9 size-18"
            style="transform: rotate({app.angle}deg) translateY(-11rem);"
            aria-label={app.name}
          >
            <span
              class="block size-full animate-spin-slow [animation-direction:reverse]"
              style="--r: {-app.angle}deg"
            >
              <img
                src={app.icon}
                alt=""
                class="size-full rounded-2xl ring-1 ring-white/15 transition-transform duration-300 hover:scale-110"
                style="transform: rotate(var(--r)); box-shadow: 0 0 40px -6px {app.accent.soft};"
                width="72"
                height="72"
              />
            </span>
          </a>
        {/each}
      </div>
    </div>
  </div>

  <dl {@attach reveal(450)} class="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] lg:grid-cols-4">
    {#each stats as s}
      <div class="flex flex-col-reverse justify-end bg-ink-950/80 px-6 py-5 backdrop-blur">
        <dt class="mt-1 text-sm text-slate-400">{s.label}</dt>
        <dd class="font-display text-3xl font-semibold tracking-tight text-white">{s.value}</dd>
      </div>
    {/each}
  </dl>

  <a
    href="#{t.ids.projects}"
    class="mx-auto mt-14 flex flex-col items-center gap-2 font-mono text-xs text-slate-500 transition hover:text-slate-300"
  >
    {t.ui.scrollHint}
    <Icon name="arrowDown" class="size-4 animate-float" />
  </a>
</section>
