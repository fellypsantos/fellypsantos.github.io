# Portfólio — Fellyp Santos

Vite 8 · Svelte 5 (runes + attachments) · Tailwind CSS 4 · TypeScript

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera ./dist (site estático)
npm run check    # svelte-check
```

## Editar conteúdo

Todo o texto, links, projetos, trajetória e stack ficam em `src/lib/data.ts`.
Screenshots e ícones dos apps ficam em `public/apps/<app>/`.

## Estrutura

- `src/lib/components/` — seções (Hero, Projects, Pillars, Journey, OpenSource, Contact…)
- `src/lib/attachments/` — `reveal` (animação ao rolar), `spotlight` (brilho que segue o mouse), `tilt` (inclinação 3D)
- `src/app.css` — tema Tailwind 4 (`@theme`), utilitários e animações
