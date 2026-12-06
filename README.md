# Zero — Aaron Hurst site (Astro + Tailwind)

Commands (run in this folder; needs Node 20+):
- npm install      one-time: downloads the tools
- npm run dev      live preview at http://localhost:4321
- npm run build    makes the finished site in /dist (upload that folder)
- npm run preview  test the finished build locally

Edit your content in ONE file: src/data/site.ts
(LinkedIn/GitHub, portfolio projects, objective evidence, SIP text).
Project JPEGs go in public/images/projects/.

Deploy: Netlify or Cloudflare Pages (they apply public/_headers = full security headers).
GitHub Pages ignores _headers; the in-page CSP meta tag still applies.
