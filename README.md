# Portfólio — Fellyp Santos

Vite 8 · Svelte 5 (runes + attachments) · Tailwind CSS 4 · TypeScript

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera ./dist (site estático)
npm run check    # svelte-check
```

## Editar conteúdo

O site tem duas versões: português em `/` e inglês em `/en/`.

- Textos em português: `src/lib/content/pt.ts`
- Textos em inglês: `src/lib/content/en.ts` (mesmo formato do pt.ts; o TypeScript acusa erro se faltar algum campo)
- Links, cores e ícones comuns aos dois idiomas: `src/lib/content/shared.ts`
- Screenshots dos apps: `public/apps/<app>/` (português) e `public/apps/<app>/en/` (inglês)

## Estrutura

- `index.html` e `en/index.html` — uma página por idioma (título, descrição e `hreflang` próprios)
- `src/lib/components/` — seções (Hero, Projects, Pillars, Journey, OpenSource, Contact…)
- `src/lib/attachments/` — `reveal` (animação ao rolar), `spotlight` (brilho que segue o mouse), `tilt` (inclinação 3D)
- `src/app.css` — tema Tailwind 4 (`@theme`), utilitários e animações
