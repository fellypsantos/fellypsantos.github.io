<script lang="ts">
  import { t } from '../i18n';
  import ProjectCard from './ProjectCard.svelte';
  import ImpactCase from './ImpactCase.svelte';
  import SectionHeader from './SectionHeader.svelte';
</script>

<section id={t.ids.projects} class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <SectionHeader
    kicker={t.sections.projects.kicker}
    title={t.sections.projects.title}
    text={t.sections.projects.text}
  />

  <div class="space-y-10">
    {#each t.projects as project, i (project.slug)}
      <ProjectCard {project} index={i} />
    {/each}
    <ImpactCase />
  </div>
</section>
