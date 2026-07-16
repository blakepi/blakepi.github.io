# G. Blake Pierpoint — personal website

Personal website for medicine, computational neuroscience, physics, scientific software, writing, and video. Built with [Astro](https://astro.build/) and deployed to GitHub Pages.

Live site: [blakepi.github.io](https://blakepi.github.io)

## Content

- Research areas, selected publications, and clearly labeled manuscripts under review
- Public scientific-software and reproducibility releases
- A selective web CV derived from the source CV without hosting the document itself
- External writing on Medium
- Animated physics videos on YouTube

## Local development

Node.js 22.12 or newer is required.

```bash
npm install
npm run dev
```

To build and verify the production site:

```bash
npm run verify
```

The generated site is written to `dist/`.

## Content map

| Content | Location |
| --- | --- |
| Identity, profile links, navigation | `src/config.ts` |
| Home | `src/pages/index.astro` |
| About, research, writing, videos, CV, contact | `src/pages/` |
| Project pages | `src/data/projects/*.md` |
| Shared layout | `src/layouts/BaseLayout.astro` |
| Design system | `src/styles/global.css` |

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and verifies every push to `main`, then deploys through GitHub Pages. Repository settings must use **GitHub Actions** as the Pages source.
