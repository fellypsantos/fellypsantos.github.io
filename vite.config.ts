import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), svelte()],
  build: {
    rolldownOptions: {
      // uma página por idioma: / (português) e /en/ (inglês)
      input: { main: 'index.html', en: 'en/index.html' },
    },
  },
});
