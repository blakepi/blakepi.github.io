# Personal website

A clean, accessible personal website for research, software, teaching, writing, and media. It is built with [Astro](https://astro.build/), uses Markdown content collections, and deploys to GitHub Pages with GitHub Actions.

## What is included

- Home, About, Research, Software, Teaching, Blog, Media, CV, and Contact pages
- Markdown-powered blog posts and software project pages
- Responsive navigation, keyboard-visible focus styles, semantic landmarks, and reduced-motion support
- Sample publication, repository, post, course, and video content
- Automatic GitHub Pages deployment on every push to `main`
- A dependency-free build verification script that checks routes, local links, and deployment settings

## Local development

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal. To create and verify a production build:

```bash
npm run verify
```

The generated site is written to `dist/`. To preview that production build locally:

```bash
npm run preview
```

## Customize the site

Start with these files:

| What to change | File or folder |
| --- | --- |
| Name, email, profile links, and navigation | `src/config.ts` |
| Home page introduction and featured sections | `src/pages/index.astro` |
| About, research, teaching, media, CV, and contact copy | `src/pages/` |
| Publication examples | `src/pages/research.astro` |
| Colors, type, spacing, cards, and responsive rules | `src/styles/global.css` |
| Blog posts | `src/data/blog/*.md` |
| Software project pages | `src/data/projects/*.md` |

### Add a blog post

Copy an existing file in `src/data/blog/`, choose a URL-safe filename, and update its frontmatter:

```md
---
title: "Post title"
description: "One-sentence summary."
published: 2026-07-15
tags: [Topic, Another topic]
draft: false
---

Write the post in Markdown here.
```

Draft posts are omitted from the site and sitemap.

### Add a software project

Copy an existing file in `src/data/projects/` and update its frontmatter:

```md
---
title: "Project name"
description: "One-sentence project summary."
status: "Active"
technologies: [Python, Astro]
repository: "https://github.com/your-name/your-project"
featured: true
---

Describe the problem, approach, outcomes, and next steps here.
```

Set `featured: true` to show a project on the home page.

### Replace the CV

1. Delete `public/cv-placeholder.txt`.
2. Add your PDF as `public/cv.pdf`.
3. In `src/pages/cv.astro`, change `cv-placeholder.txt` to `cv.pdf` and update the button label if desired.

## Deploy to GitHub Pages

The included `.github/workflows/deploy.yml` uses Astro's official GitHub action. The configuration supports both a user site such as `username.github.io` and a project site such as `username.github.io/repository-name`.

1. Update the default URL in `astro.config.mjs` from `https://blakepi.github.io` to your GitHub Pages URL.
2. Update the URL in `public/robots.txt`.
3. Create a GitHub repository and push this project to its `main` branch.
4. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
5. Open the **Actions** tab and watch the **Deploy to GitHub Pages** workflow. Future pushes to `main` redeploy automatically.

For a user site, name the repository exactly `username.github.io`. For any other repository name, `astro.config.mjs` detects the repository name during GitHub Actions and adds the required base path. Internal links use the same base automatically.

## Use a custom domain later

1. Configure the domain with your DNS provider using GitHub's current Pages documentation.
2. Add `public/CNAME` containing only the domain, for example:

   ```text
   www.example.com
   ```

3. In `astro.config.mjs`, change `site` to `https://www.example.com` and set `base: '/'`.
4. In `public/robots.txt`, update the sitemap URL to the custom domain.
5. In **Settings → Pages**, add the custom domain and enable **Enforce HTTPS** after GitHub verifies DNS.

GitHub recommends verifying the domain before use to reduce takeover risk. DNS changes may take time to propagate.

## Deployment troubleshooting

- Confirm the repository's Pages source is set to **GitHub Actions**.
- Commit `package-lock.json`; the Astro action uses it to select npm.
- Run `npm run verify` locally before pushing.
- If a project site has broken links, confirm the GitHub repository name matches the deployed repository.
- If a custom domain has broken asset paths, confirm `base` is `/` and the `CNAME` contains only the hostname.

## Project structure

```text
src/
  components/       Reusable page intro
  data/
    blog/            Markdown blog posts
    projects/        Markdown software project pages
  layouts/           Shared document, navigation, and footer
  pages/             Astro routes
  styles/            Global design system
public/              Static files, CV, favicon, and robots.txt
scripts/             Build verification
.github/workflows/   GitHub Pages deployment
```

## License

Add the license that fits your work before publishing substantial original content. Code and written content can use separate licenses if needed.
