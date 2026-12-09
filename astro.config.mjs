// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://salhama.dev',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});