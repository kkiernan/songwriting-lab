# The Songwriting Lab

An Astro + Starlight notebook for weekly songwriting lessons. Plain Markdown,
static HTML, automatic sidebar navigation and Pagefind full-text search.
No backend, database, account system, or paid service is needed.

## Local development

Requires Node.js 24 (see `.nvmrc`) and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Astro (normally http://localhost:4321).
The development server updates when you edit or add a lesson.

To generate the actual static site and test search:

```sh
npm run build
npm run preview
```

Pagefind indexes the generated HTML at build time. Use the preview server
to test full-text search rather than the development server.

## Add a lesson

Copy a weekly Markdown file into:

```text
src/content/docs/lessons/<artist-slug>/
```

Use a zero-padded filename like `02-secondary-dominants.md` and frontmatter:

```yaml
---
title: "02 — Secondary dominants"
description: "How to create temporary harmonic tension."
artist: "The Beatles"
song: "Yesterday"
category: "Harmony"
techniques: ["Secondary dominants", "Tension and release"]
difficulty: "Intermediate"
instrument: "Guitar"
sidebar:
  order: 2
---
```

Increment the title number and sidebar order within each artist collection. The four initial folders are the-beatles, black-sabbath, sum-41 and oasis. To add another artist, add its directory and a corresponding entry to the collections array in astro.config.mjs. The Browse by technique page is automatically generated from all lesson technique tags. Reuse existing tags when appropriate.
Starlight generates the navigation from the directory; Pagefind indexes
new lessons at the next build. No route or sidebar edits are necessary.

The reusable template is `templates/lesson.md`. It intentionally sits
outside the content collection so placeholder text doesn't appear on the site.
Use fenced `text` blocks for guitar or bass tablature.

For links between lessons, use relative links (e.g.
`../01-melodic-bass-movement/` from a sibling lesson) so they also work
when deployed below a GitHub Pages repository path.

## Deploy to GitHub Pages

1. Create a GitHub repository (a public repository works with GitHub Free).
2. Copy this project's files to the repository root, including the hidden
   `.github` directory and `.gitignore`.
3. Push to the `main` branch. For example, from the project directory:

   ```sh
   git init -b main
   git add .
   git commit -m "Create songwriting lab"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

4. In your repository, open **Settings → Pages** and set the source to
   **GitHub Actions**.
5. Open **Actions → Deploy to GitHub Pages** and run the workflow manually
   if the first push did not deploy. Future pushes to `main` rebuild it.

The included workflow uses GitHub Pages' configured origin and base path,
so you don't have to hardcode your username or repository name.
Your live URL will appear in the workflow's deployment environment.

For other static hosts, deploy the generated `dist/` folder. Set
`SITE_URL` and `SITE_BASE` at build time if the site lives at a subpath.

Example local subpath build:

```sh
SITE_URL=https://example.github.io SITE_BASE=/songwriting-lab npm run build
SITE_BASE=/songwriting-lab npm run preview
```

## Weekly workflow

The weekly task rotates through artists and automatically commits a new lesson to the appropriate artist folder. GitHub Actions rebuilds the website, technique index and search. For manual additions, copy a Markdown lesson to its artist directory, commit and push.

The lessons are original teaching material. Future lessons should discuss
the reference recordings without reproducing protected riffs, melodies or bass
lines, and include newly written examples.

## Project layout

```text
.github/workflows/deploy.yml       GitHub Pages deployment
astro.config.mjs                  Starlight config, automatic sidebar
src/content.config.ts             Markdown collection
src/content/docs/index.md         Course landing page
src/content/docs/lessons/         Add lesson Markdown files here
src/styles/custom.css             Light/dark theme accents
templates/lesson.md               Copyable lesson template
public/favicon.svg                Original site icon
```

## Documentation

- [Starlight configuration and sidebar](https://starlight.astro.build/reference/configuration/)
- [Starlight search](https://starlight.astro.build/guides/site-search/)
- [Astro GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/)
