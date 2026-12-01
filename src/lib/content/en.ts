/**
 * English content. Must keep exactly the same shape as pt.ts.
 */
import type { Content, Project } from './pt';
import { apps, companyLogo, personalLinks, repo, shots } from './shared';

const playEn = (url: string) => `${url}&hl=en`;
const siteEn = (url: string) => `${url}?lang=en`;

const en: Content = {
  meta: {
    htmlLang: 'en',
    switchLabel: 'EN',
    switchTo: 'View in English',
  },

  ids: {
    projects: 'projects',
    pillars: 'strengths',
    journey: 'journey',
    openSource: 'open-source',
    contact: 'contact',
  },

  ui: {
    skipToContent: 'Skip to content',
    navAria: 'Main',
    openMenu: 'Open menu',
    letsTalk: "Let's talk",
    hello: "hi, I'm",
    seeProjects: 'See projects',
    getInTouch: 'Get in touch',
    scrollHint: 'scroll to explore',
    appsLive: 'apps live',
    ratings: 'ratings',
    downloads: 'downloads',
    updatedOn: 'updated',
    by: 'by',
    iconOf: 'Icon of',
    tabProduct: 'The product',
    tabEngineering: 'Under the hood',
    carousel: 'carousel',
    screenshotsOf: 'Screenshots of',
    showScreen: (i: number, total: number) => `Show screen ${i} of ${total}`,
    goToScreen: (i: number) => `Go to screen ${i}`,
    screenAlt: (i: number, app: string) => `${app} screen ${i}`,
    impactBadge: 'Impact case',
    technologies: 'Technologies',
    languages: 'Languages',
    certifications: 'Certifications',
    allRepos: 'see all repositories',
    email: 'Email',
    builtWith: 'built with',
  },

  profile: {
    name: 'Fellyp Santos',
    firstName: 'Fellyp',
    lastName: 'Santos',
    roles: ['Senior Full Stack', 'React · Laravel · Node.js', 'Android Apps', 'REST APIs & integrations'],
    headline: 'I build systems and apps that real people use, at scale.',
    summary:
      'Full Stack Developer focused on React, Laravel/PHP and Node.js. From cleanly architected APIs to mobile apps with 120k active users: organized, performant code that is easy to evolve.',
    available: true,
    availability: 'Available for contract work',
    links: personalLinks,
  },

  stats: [
    { value: '120k', label: 'peak active users on MeuCNS' },
    { value: '500k+', label: 'public health cards issued through the app' },
    { value: '12 years', label: 'automating processes with software' },
    { value: '3', label: 'apps of my own live on Google Play' },
  ],

  nav: [
    { id: 'projects', label: 'Projects' },
    { id: 'strengths', label: 'Strengths' },
    { id: 'journey', label: 'Journey' },
    { id: 'open-source', label: 'Open source' },
    { id: 'contact', label: 'Contact' },
  ],

  sections: {
    projects: {
      kicker: 'Apps in production',
      title: 'Real products, on Google Play, in the hands of real users.',
      text: 'I conceived, designed, built and shipped every app below, and I keep improving them based on store reviews and metrics. At the end, the case that put my code in front of more than 120,000 people.',
    },
    pillars: {
      kicker: 'What I deliver',
      title: 'Not just code: products ready for the real world.',
      text: 'The same principles show up in every project I build, and they are what I bring to your team.',
    },
    journey: {
      kicker: 'Journey',
      title: 'Over a decade turning processes into software.',
      text: 'I started out teaching VBA and automating repetitive tasks. Today I ship APIs, dashboards, mobile apps and desktop tools, always focused on clean code and real impact.',
    },
    openSource: {
      kicker: 'Open source',
      title: 'Tools born from everyday problems.',
      text: "Automation for Brazil's public health systems, desktop utilities and low-level libraries, all open on GitHub.",
    },
    contact: {
      kicker: "Let's work together",
      titleStart: "Let's build something people",
      titleHighlight: 'actually use?',
    },
  },

  company: {
    name: 'Fenrir Sistemas',
    logo: companyLogo,
    pitch:
      "I work as an independent contractor through Fenrir Sistemas, a Brazilian software studio: a clear contract, proper invoicing, and scope and hours agreed upfront. I already balance client work with my own apps, as I've done for years with Aisten Lab.",
    terms: ['B2B contract with invoicing', 'Part-time or per project', '100% remote'],
  },

  impactCase: {
    name: 'MeuCNS',
    period: '2019 — 2023',
    title: "Brazil's public health card, on the phones of hundreds of thousands of people.",
    text: "An independent project that took the SUS card (Brazil's public health system ID) digital. I built the API in PHP/Laravel and the app in React Native, with public service integrations, PDF generation and an offline-first strategy. It was an intense lesson in scalability, performance and software with real impact.",
    metrics: [
      { value: 120, suffix: 'k', label: 'peak active users' },
      { value: 500, suffix: 'k+', label: 'cards issued' },
      { value: 3, suffix: ' yrs+', label: 'live, backed by my own API' },
    ],
    tags: ['React Native', 'Laravel', 'PHP', 'REST API', 'PDF generation', 'Offline-first'],
  },

  projects: [
    {
      slug: 'mosaiko',
      name: 'Mosaiko',
      publisher: 'Fenrir Sistemas',
      tagline: 'Turn any image into a giant poster using regular printer paper.',
      category: 'Productivity',
      description:
        'Splits a picture across multiple sheets, creates a print-ready PDF and shows you how to put it together, piece by piece. Built for parties, classrooms and wall decor without paying a print shop.',
      highlights: [
        'Sizing by grid (columns × rows) or by final size in centimeters',
        'Real print-resolution (DPI) check with a quality “traffic light” before printing',
        'PDF with A1/B2 sheet numbers, crop marks, overlap and an assembly guide',
        'Drag and pinch gestures to position the image precisely',
      ],
      engineering: [
        '100% offline: image processing and PDF generation run on the device',
        'Photo Picker: access only to the chosen image, no gallery permission',
        'One-time purchase to remove ads (Google Play Billing)',
        'Dedicated landing page with SEO and structured data (schema.org)',
      ],
      tags: ['Android', 'PDF', 'Image processing', 'Offline-first', 'Billing', 'i18n'],
      updated: 'Nov 2026',
      links: [
        { label: 'Google Play', href: playEn(apps.mosaiko.play), kind: 'play' },
        { label: 'Official site', href: siteEn(apps.mosaiko.site), kind: 'site' },
      ],
      icon: apps.mosaiko.icon,
      screenshots: shots('mosaiko', 'en'),
      accent: apps.mosaiko.accent,
    },
    {
      slug: 'pratoleve',
      name: 'Prato Leve',
      publisher: 'Fenrir Sistemas',
      tagline: 'A guilt-free calorie counter built around Brazilian food and home measures.',
      category: 'Health & fitness',
      description:
        'Log meals in a few taps using home measures like a ladle, a spoon or a slice. Rebuilt from scratch from the old “Contador de Calorias”, with a focus on consistency over guilt.',
      highlights: [
        'Over 1,500 foods from the Brazilian TACO (Unicamp) and POF/IBGE food tables',
        'Weekly bank: leftover or excess calories carry over across the week',
        'Traffic Light mode: rate meals without counting numbers',
        'Weight trend line, weekly pace and goal projection',
      ],
      engineering: [
        'Accent-tolerant search (“feijao” finds “feijão”)',
        'Home screen widget, icon shortcuts and scheduled reminders',
        'CSV export; data stays on the device, no sign-up',
        'Hybrid monetization: rewarded ad (24 h ad-free) + one-time purchase',
      ],
      tags: ['Android', 'Widgets', 'Notifications', 'Charts', 'Local data', 'i18n'],
      rating: { value: '4.7', count: 6 },
      updated: 'Nov 2026',
      links: [
        { label: 'Google Play', href: playEn(apps.pratoleve.play), kind: 'play' },
        { label: 'Official site', href: siteEn(apps.pratoleve.site), kind: 'site' },
      ],
      icon: apps.pratoleve.icon,
      screenshots: shots('pratoleve', 'en'),
      accent: apps.pratoleve.accent,
    },
    {
      slug: 'whatstap',
      name: 'WhatsTap',
      tagline: 'Open a WhatsApp chat with any number without saving it to your contacts.',
      category: 'Tools',
      description:
        'A straight-to-the-point tool for messaging stores, clients and delivery drivers. Rewritten from scratch as a native app, it became much lighter and faster, and kept existing users’ data.',
      highlights: [
        'Country picker with flags, dial codes and automatic phone formatting',
        'Searchable history with nicknames and multi-select',
        'Import contacts from the phone, JSON or CSV',
        'Receives numbers shared from other apps and tel: links',
      ],
      engineering: [
        'Migrated to native Android: about 7 MB, faster startup and less battery use',
        'Material 3 with dynamic colors (Material You) and dark theme',
        'Seamless migration of data and settings from the previous version',
        'Intent filters for sharing and phone links',
      ],
      tags: ['Native Android', 'Material 3', 'Material You', 'Intents', 'Data migration', 'i18n'],
      rating: { value: '5.0', count: 5 },
      downloads: '100+',
      updated: 'Nov 2026',
      links: [
        { label: 'Google Play', href: playEn(apps.whatstap.play), kind: 'play' },
        { label: 'Source (v1)', href: apps.whatstap.github, kind: 'github' },
      ],
      icon: apps.whatstap.icon,
      screenshots: shots('whatstap', 'en'),
      accent: apps.whatstap.accent,
    },
  ] as Project[],

  pillars: [
    {
      title: 'Truly full stack',
      text: 'REST APIs in Laravel and Node.js, React front-ends with TypeScript, mobile apps and even C# desktop tools. I work across the whole product cycle, from the database to the app store.',
      icon: 'rocket',
    },
    {
      title: 'Clean architecture',
      text: 'SOLID, Service/Repository Pattern and automated tests. I have restructured an entire Laravel API to make it easy to maintain and evolve.',
      icon: 'code',
    },
    {
      title: 'Impact at scale',
      text: 'MeuCNS reached 120k active users and more than 500k public health cards issued, with an API and app built by me.',
      icon: 'sparkle',
    },
    {
      title: 'Performance you can feel',
      text: 'I rewrote a CorelDRAW add-on from VBA to C# and WhatsTap as a native app (about 7 MB). Faster, lighter and easier to maintain.',
      icon: 'bolt',
    },
    {
      title: 'Privacy and offline-first',
      text: 'Apps that process everything on the device, with no mandatory sign-up and minimal permissions, in English, Portuguese and Spanish.',
      icon: 'shield',
    },
    {
      title: 'Public sector automation',
      text: "Integrations with the Brazilian Ministry of Health's API and internal tools that cut rework and paper use at a municipal health department.",
      icon: 'cpu',
    },
  ],

  journey: [
    {
      period: 'Present',
      title: 'Engineering & Product',
      org: 'Fenrir Sistemas',
      text: 'Software studio through which I serve clients as a contractor and ship my own apps (Mosaiko and Prato Leve), owning the full cycle: UX, offline-first architecture, i18n in 3 languages, Google Play Billing, ASO and landing pages.',
      tags: ['Android', 'React', 'Laravel', 'Play Billing', 'i18n'],
    },
    {
      period: '2014 — present',
      title: 'SIA/SUS Manager & Internal Software Development',
      org: 'Municipal Health Department · Gurupá, Brazil · part-time',
      text: "Managing and submitting SIA/SUS (Brazil's public health system) data to federal systems with consistency and compliance. Building systems integrated with the Ministry of Health's API and tools that automate administrative processes, reduce rework and cut paper use.",
      tags: ['Node.js', 'JavaScript', 'Python', 'Ministry of Health APIs'],
    },
    {
      period: '2020 — present',
      title: 'Full Stack Developer',
      org: 'Aisten Lab · now an ongoing contract client',
      text: "Responsible for the company's technology foundation across the whole product cycle. Restructured the Laravel API with SOLID, Service/Repository Pattern and automated tests; built a React + TypeScript dashboard; rewrote a CorelDRAW add-on for sportswear print automation from VBA to C#, with an Inno Setup installer and intellectual property protection.",
      tags: ['Laravel', 'React', 'TypeScript', 'C#', 'SOLID', 'Testing'],
    },
    {
      period: '2019 — 2023',
      title: 'Android Developer · MeuCNS',
      org: 'Independent project · Google Play',
      text: 'App for issuing a copy of the SUS public health card, peaking at 120k active users and more than 500k cards issued. PHP/Laravel API and React Native app, with public service integrations, PDF generation and offline-first.',
      tags: ['React Native', 'Laravel', 'PHP', 'PDF'],
    },
    {
      period: '2016 — 2018',
      title: 'Technologist Degree in Systems Analysis and Development',
      org: 'Estácio de Sá University',
      text: 'Higher education in software engineering, databases, programming and systems analysis.',
      tags: ['Education'],
    },
    {
      period: '2012',
      title: 'IT Instructor',
      org: 'Amazon Educação Profissional · Altamira, Brazil',
      text: 'Taught basic and advanced computing, Microsoft Office with VBA, graphic design and multimedia: the foundation in logic and automation that brought me here.',
      tags: ['VBA', 'Teaching'],
    },
  ],

  credentials: {
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Full professional' },
    ],
    certifications: ['REST APIs with Laravel 9', 'Complete Web Design', 'WordPress as a CMS', 'Advanced Typography'],
  },

  stack: [
    ['React', 'TypeScript', 'Laravel', 'PHP', 'Node.js', 'REST APIs', 'React Native', 'Android', 'Material 3', 'Play Billing'],
    ['JavaScript', 'SOLID', 'TDD', 'Clean Code', 'C# / .NET', 'Python', 'SQL', 'Git', 'Svelte', 'Tailwind CSS'],
  ],

  openSource: [
    { name: 'esus-cds-server', text: "Server that connects to SISREG III (Brazil's health regulation system) and fetches a patient's information.", lang: 'JavaScript', stars: 3 },
    { name: 'esus-cds-macro', text: 'Auto-fills the e-SUS individual registration form using data from SISREG III.', lang: 'JavaScript', stars: 1 },
    { name: 'StreamLapse', text: 'Connects to IP cameras and saves frames at intervals to create timelapse videos.', lang: 'C#', stars: 1 },
    { name: 'WMemoryHandler', text: 'Class to read and write process memory using kernel32 functions.', lang: 'C#', stars: 1 },
    { name: 'CorelDrawAddonScreenHandler', text: 'Library to manage windows inside a CorelDRAW add-on.', lang: 'C#', stars: 1 },
    { name: 'bpamag-relatorio', text: "Cleaner reports from SUS's BPA Magnético outpatient production files.", lang: 'Python', stars: 0 },
  ].map((r) => ({ ...r, href: repo(r.name) })),
};

export default en;
