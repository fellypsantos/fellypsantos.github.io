<script lang="ts">
  import { projects } from '../data';
  import ProjectCard from './ProjectCard.svelte';
  import ImpactCase from './ImpactCase.svelte';
  import SectionHeader from './SectionHeader.svelte';
</script>

<section id="projetos" class="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
  <SectionHeader
    kicker="Apps em produção"
    title="Produtos reais, na Google Play, nas mãos de usuários."
    text="Cada app abaixo eu idealizei, desenhei, desenvolvi e publiquei, e continuo evoluindo com base em avaliações e métricas da loja. No fim, o case que levou meu código a mais de 120 mil pessoas."
  />

  <div class="space-y-10">
    {#each projects as project, i (project.slug)}
      <ProjectCard {project} index={i} />
    {/each}
    <ImpactCase />
  </div>
</section>
