/**
 * Todo o conteúdo do portfólio fica aqui.
 * Edite este arquivo para atualizar textos, links, experiências e projetos
 * sem precisar mexer nos componentes.
 */

export const profile = {
  name: 'Fellyp Santos',
  firstName: 'Fellyp',
  roles: ['Full Stack Sênior', 'React · Laravel · Node.js', 'Apps Android', 'APIs REST & integrações'],
  headline: 'Construo sistemas e apps que pessoas reais usam, em escala.',
  summary:
    'Desenvolvedor Full Stack com foco em React, Laravel/PHP e Node.js. De APIs com arquitetura limpa a apps mobile com 120 mil usuários ativos: código organizado, performático e fácil de evoluir.',
  location: 'Pará, Brasil · Remoto',
  available: true,
  availability: 'Disponível para projetos PJ',
  links: {
    github: 'https://github.com/fellypsantos',
    linkedin: 'https://www.linkedin.com/in/fellypsantos',
    email: 'fellypsantos2011@gmail.com',
  },
};

export const stats = [
  { value: '120 mil', label: 'usuários ativos no pico do MeuCNS' },
  { value: '500 mil+', label: 'cartões do SUS emitidos pelo app' },
  { value: '12 anos', label: 'automatizando processos com software' },
  { value: '3', label: 'apps próprios na Google Play hoje' },
];

/** Empresa pela qual presto serviços (PJ). Logos vetorizados em public/brand/. */
export const company = {
  name: 'Fenrir Sistemas',
  logo: '/brand/fenrir-logo-white.svg',
  pitch:
    'Trabalho como PJ pela Fenrir Sistemas: contrato, nota fiscal, escopo e carga horária combinados desde o início. Hoje concilio projetos de clientes com meus próprios apps, como já faço há anos com a Aisten Lab.',
  terms: ['Contrato PJ com nota fiscal', 'Meio período ou por projeto', '100% remoto'],
};

/** Case de maior impacto (app já encerrado, sem link na loja). */
export const impactCase = {
  name: 'MeuCNS',
  period: '2019 — 2023',
  title: 'Segunda via do Cartão SUS no celular, para centenas de milhares de brasileiros.',
  text: 'Projeto independente que levou a emissão do Cartão SUS para o digital. Desenvolvi a API em PHP/Laravel e o app em React Native, com integração a serviços públicos, geração de PDF e estratégia offline-first. Foi um aprendizado intenso em escalabilidade, performance e software com impacto real.',
  metrics: [
    { value: 120, suffix: ' mil', label: 'usuários ativos no pico' },
    { value: 500, suffix: ' mil+', label: 'cartões emitidos' },
    { value: 3, suffix: ' anos+', label: 'no ar, com API própria' },
  ],
  tags: ['React Native', 'Laravel', 'PHP', 'API REST', 'Geração de PDF', 'Offline-first'],
};

export type Project = {
  slug: string;
  name: string;
  publisher?: string;
  tagline: string;
  category: string;
  description: string;
  highlights: string[];
  engineering: string[];
  tags: string[];
  rating?: { value: string; count: number };
  downloads?: string;
  updated: string;
  links: { label: string; href: string; kind: 'play' | 'site' | 'github' }[];
  icon: string;
  screenshots: string[];
  /** cores da marca do app, usadas no brilho e nos detalhes do card */
  accent: { from: string; to: string; soft: string };
};

const shots = (slug: string) => Array.from({ length: 6 }, (_, i) => `/apps/${slug}/s${i + 1}.webp`);

export const projects: Project[] = [
  {
    slug: 'mosaiko',
    name: 'Mosaiko',
    publisher: 'Fenrir Sistemas',
    tagline: 'Transforme qualquer imagem em um pôster gigante usando folhas A4.',
    category: 'Produtividade',
    description:
      'Divide uma foto em várias folhas, gera um PDF pronto para imprimir e ensina a montar peça por peça. Um produto pensado para festas, salas de aula e decoração sem gastar com gráfica.',
    highlights: [
      'Dimensionamento por grade (colunas × linhas) ou pelo tamanho final em centímetros',
      'Cálculo real de DPI com “semáforo” de qualidade antes de imprimir',
      'PDF com numeração A1/B2, marcas de corte, sobreposição e guia de montagem',
      'Gestos de arrastar e pinça para posicionar a imagem com precisão',
    ],
    engineering: [
      '100% offline: processamento de imagem e geração de PDF no próprio aparelho',
      'Photo Picker: acesso só à imagem escolhida, sem permissão de galeria',
      'Compra única para remover anúncios (Google Play Billing)',
      'Landing page própria com SEO e dados estruturados (schema.org)',
    ],
    tags: ['Android', 'PDF', 'Processamento de imagem', 'Offline-first', 'Billing', 'i18n'],
    updated: 'nov. 2026',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=br.com.fenrirsistemas.mosaiko', kind: 'play' },
      { label: 'Site oficial', href: 'https://mosaiko.fenrirsistemas.com.br/', kind: 'site' },
    ],
    icon: '/apps/mosaiko/icon.webp',
    screenshots: shots('mosaiko'),
    accent: { from: '#6366f1', to: '#facc15', soft: 'rgba(99,102,241,0.35)' },
  },
  {
    slug: 'pratoleve',
    name: 'Prato Leve',
    publisher: 'Fenrir Sistemas',
    tagline: 'Contador de calorias feito para o prato brasileiro.',
    category: 'Saúde e fitness',
    description:
      'Registro de refeições em poucos toques, com medidas de casa como concha, colher e fatia. Refeito do zero a partir do antigo “Contador de Calorias”, com foco em constância e sem culpa.',
    highlights: [
      'Mais de 1.500 alimentos da Tabela TACO (Unicamp) e POF/IBGE',
      'Banco semanal: sobra ou excesso de calorias redistribuído pela semana',
      'Modo Semáforo: avalie refeições sem contar números',
      'Peso com linha de tendência, ritmo semanal e projeção de meta',
    ],
    engineering: [
      'Busca tolerante a acentos (“feijao” encontra “feijão”)',
      'Widget na tela inicial, atalhos no ícone e lembretes agendados',
      'Exportação dos registros em CSV, dados só no aparelho, sem cadastro',
      'Monetização híbrida: anúncio recompensado (24 h sem ads) + compra única',
    ],
    tags: ['Android', 'Widgets', 'Notificações', 'Gráficos', 'Dados locais', 'i18n'],
    rating: { value: '4,7', count: 6 },
    updated: 'nov. 2026',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.santos.fellyp.contadorcalorias', kind: 'play' },
      { label: 'Site oficial', href: 'https://pratoleve.fenrirsistemas.com.br/', kind: 'site' },
    ],
    icon: '/apps/pratoleve/icon.webp',
    screenshots: shots('pratoleve'),
    accent: { from: '#f97316', to: '#fcd34d', soft: 'rgba(249,115,22,0.32)' },
  },
  {
    slug: 'whatstap',
    name: 'WhatsTap',
    tagline: 'Abra conversas no WhatsApp com qualquer número, sem salvar na agenda.',
    category: 'Ferramentas',
    description:
      'Uma ferramenta direta ao ponto para falar com lojas, clientes e entregadores. Reescrito do zero como app nativo, ficou muito mais leve e rápido, e manteve os dados de quem já usava.',
    highlights: [
      'Seletor de países com bandeira, código e máscara de telefone automática',
      'Histórico com busca, apelidos e seleção múltipla',
      'Importação de contatos da agenda, JSON ou CSV',
      'Recebe números compartilhados de outros apps e links tel:',
    ],
    engineering: [
      'Migração para Android nativo: app com cerca de 7 MB, abertura mais rápida e menos bateria',
      'Material 3 com cores dinâmicas (Material You) e tema escuro',
      'Migração transparente de dados e configurações da versão anterior',
      'Intent filters para compartilhamento e links de telefone',
    ],
    tags: ['Android nativo', 'Material 3', 'Material You', 'Intents', 'Migração de dados', 'i18n'],
    rating: { value: '5,0', count: 5 },
    downloads: '100+',
    updated: 'nov. 2026',
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.fellypsantos.whatstap', kind: 'play' },
      { label: 'Código (v1)', href: 'https://github.com/fellypsantos/whatstap', kind: 'github' },
    ],
    icon: '/apps/whatstap/icon.webp',
    screenshots: shots('whatstap'),
    accent: { from: '#10b981', to: '#5eead4', soft: 'rgba(16,185,129,0.32)' },
  },
];

export const pillars = [
  {
    title: 'Full stack de verdade',
    text: 'APIs REST em Laravel e Node.js, front-ends em React com TypeScript, apps mobile e até desktop em C#. Atuo em todo o ciclo do produto, do banco de dados à loja de apps.',
    icon: 'rocket',
  },
  {
    title: 'Arquitetura limpa',
    text: 'SOLID, Service/Repository Pattern e testes automatizados. Já reestruturei uma API Laravel inteira para ficar fácil de manter e evoluir.',
    icon: 'code',
  },
  {
    title: 'Impacto em escala',
    text: 'O MeuCNS chegou a 120 mil usuários ativos e mais de 500 mil cartões do SUS emitidos, com API e app feitos por mim.',
    icon: 'sparkle',
  },
  {
    title: 'Performance que se sente',
    text: 'Reescrevi um add-on de CorelDRAW de VBA para C# e o WhatsTap como app nativo (cerca de 7 MB). Mais rápido, mais leve e mais fácil de manter.',
    icon: 'bolt',
  },
  {
    title: 'Privacidade e offline-first',
    text: 'Apps que processam tudo no aparelho, sem cadastro obrigatório e com o mínimo de permissões, em português, inglês e espanhol.',
    icon: 'shield',
  },
  {
    title: 'Automação no setor público',
    text: 'Integrações com a API do Ministério da Saúde e ferramentas internas que reduzem retrabalho e consumo de papel na Secretaria de Saúde.',
    icon: 'cpu',
  },
];

/** Trajetória profissional (fonte: LinkedIn). */
export const journey = [
  {
    period: 'Atual',
    title: 'Engenharia & Produto',
    org: 'Fenrir Sistemas',
    text: 'Software house pela qual atendo clientes como PJ e publico meus próprios apps (Mosaiko e Prato Leve), cuidando de todo o ciclo: UX, arquitetura offline-first, i18n em 3 idiomas, Google Play Billing, ASO e landing pages.',
    tags: ['Android', 'React', 'Laravel', 'Play Billing', 'i18n'],
  },
  {
    period: '2014 — atual',
    title: 'Gestor SIA/SUS & Desenvolvimento de Soluções Internas',
    org: 'Secretaria Municipal de Saúde · Gurupá, PA · meio período',
    text: 'Gestão e envio de dados do SIA/SUS para sistemas federais com consistência e conformidade. Desenvolvimento de sistemas integrados à API do Ministério da Saúde e de ferramentas que automatizam processos administrativos, reduzem retrabalho e diminuem o consumo de papel.',
    tags: ['Node.js', 'JavaScript', 'Python', 'APIs do Ministério da Saúde'],
  },
  {
    period: '2020 — atual',
    title: 'Desenvolvedor Full Stack',
    org: 'Aisten Lab · hoje como cliente fixo via PJ',
    text: 'Responsável pela base tecnológica da empresa, em todo o ciclo do produto. Reestruturei a API em Laravel com SOLID, Service/Repository Pattern e testes automatizados; criei um dashboard em React + TypeScript; reescrevi de VBA para C# um add-on de CorelDRAW para automação de estampas esportivas, com instalador Inno Setup e proteção de propriedade intelectual.',
    tags: ['Laravel', 'React', 'TypeScript', 'C#', 'SOLID', 'Testes'],
  },
  {
    period: '2019 — 2023',
    title: 'Desenvolvedor Android · MeuCNS',
    org: 'Projeto independente · Google Play',
    text: 'App para emissão da segunda via do Cartão SUS com pico de 120 mil usuários ativos e mais de 500 mil cartões emitidos. API em PHP/Laravel e app em React Native, com integração a serviços públicos, geração de PDF e offline-first.',
    tags: ['React Native', 'Laravel', 'PHP', 'PDF'],
  },
  {
    period: '2016 — 2018',
    title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    org: 'Universidade Estácio de Sá',
    text: 'Formação em engenharia de software, banco de dados, programação e análise de sistemas.',
    tags: ['Formação'],
  },
  {
    period: '2012',
    title: 'Instrutor de Informática',
    org: 'Amazon Educação Profissional · Altamira, PA',
    text: 'Aulas de informática básica e avançada, pacote Office com VBA, design gráfico e multimídia: a base de lógica e automação que me trouxe até aqui.',
    tags: ['VBA', 'Ensino'],
  },
];

export const credentials = {
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Profissional pleno' },
  ],
  certifications: ['API Rest com Laravel 9', 'Web Design Completo', 'WordPress como CMS', 'Tipografia Avançada'],
};

export const stack = [
  ['React', 'TypeScript', 'Laravel', 'PHP', 'Node.js', 'APIs REST', 'React Native', 'Android', 'Material 3', 'Play Billing'],
  ['JavaScript', 'SOLID', 'TDD', 'Clean Code', 'C# / .NET', 'Python', 'SQL', 'Git', 'Svelte', 'Tailwind CSS'],
];

export const openSource = [
  {
    name: 'esus-cds-server',
    text: 'Servidor que se conecta ao SISREG III e obtém as informações de um usuário.',
    lang: 'JavaScript',
    stars: 3,
  },
  {
    name: 'esus-cds-macro',
    text: 'Autopreenchimento do Cadastro Individual com base nas informações do SISREG III.',
    lang: 'JavaScript',
    stars: 1,
  },
  {
    name: 'StreamLapse',
    text: 'Conecta a câmeras IP e salva quadros em intervalos para criar vídeos timelapse.',
    lang: 'C#',
    stars: 1,
  },
  {
    name: 'WMemoryHandler',
    text: 'Classe para ler e escrever memória de processos usando funções da kernel32.',
    lang: 'C#',
    stars: 1,
  },
  {
    name: 'CorelDrawAddonScreenHandler',
    text: 'Biblioteca para gerenciar janelas dentro de um add-on do CorelDraw.',
    lang: 'C#',
    stars: 1,
  },
  {
    name: 'bpamag-relatorio',
    text: 'Relatórios mais organizados a partir do BPA Magnético do SUS.',
    lang: 'Python',
    stars: 0,
  },
].map((r) => ({ ...r, href: `https://github.com/fellypsantos/${r.name}` }));

export const nav = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'open-source', label: 'Open source' },
  { id: 'contato', label: 'Contato' },
];
