// ============================================================================
// astro.config.mjs — the master settings file for the whole website build.
// Astro is a "server-first" framework: every page is rendered to plain HTML at
// build time, so the visitor's browser receives finished HTML with (almost) no
// JavaScript to run. That is the "server-first rendering" you asked for.
// ============================================================================

// Import the helper that gives us type-checked, auto-completing config. (Astro function)
import { defineConfig } from 'astro/config';
// Import the official Tailwind CSS v4 plugin for Vite (the bundler Astro uses under the hood).
import tailwindcss from '@tailwindcss/vite';

// Export the configuration object so Astro can read it when you run dev/build/preview.
export default defineConfig({
  // 'static' = render every page to a plain .html file during `npm run build`.
  // Result: no server needed at runtime, fastest possible load, smallest attack surface.
  output: 'static',

  // OPTIONAL: when you know your real domain, uncomment and set it. Astro then
  // adds correct canonical URLs and absolute social-share links automatically.
  // site: 'https://your-domain.com',

  // OPTIONAL: if you host on GitHub Pages under a sub-path (user.github.io/zero-site),
  // uncomment this so every link and asset gets the right prefix.
  // base: '/zero-site',

  // Always write URLs with a trailing slash (/about/) so links are consistent everywhere.
  trailingSlash: 'always',

  // Build-related options live in this block.
  build: {
    // 'never' = keep CSS in a separate .css file instead of pasting it into each page.
    // Why: our Content-Security-Policy forbids inline <style> blocks (security),
    // and a separate file is cached once and reused on every page (performance).
    inlineStylesheets: 'never',
  },

  // Options passed straight to Vite, the bundler.
  vite: {
    // Register Tailwind so our CSS file can use `@import "tailwindcss"`.
    plugins: [tailwindcss()],
    // Vite-specific build tuning.
    build: {
      // 0 = never convert small files into inline data: URLs, which keeps the
      // Content-Security-Policy strict and every asset individually cacheable.
      assetsInlineLimit: 0,
    },
  },
});
