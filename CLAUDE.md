# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A static, multi-page personal portfolio site (plain HTML/CSS/JS — no framework, no build tool, no package manager). There is no `package.json`; nothing needs to be installed.

## Commands

There is no build, lint, or test tooling in this repo. To develop:

- Open `index.html` directly in a browser, or serve the folder with VS Code's Live Server (or any static file server, e.g. `python3 -m http.server`) for correct relative paths and live reload.
- Verify changes by manually loading each of the four pages and checking the browser console for errors.

## Architecture

### Pages share duplicated markup, not includes

`index.html`, `about.html`, `ventures.html`, `projects.html`, and `contact.html` each contain a full, independent copy of the `<header class="site-header">` nav and `<footer class="site-footer">`. There is no templating — when editing the nav, footer, brand mark, resume link, or `<head>` boilerplate (favicon, stylesheet links, `<script defer src="js/main.js">`), **update all five HTML files** to keep them in sync. The active page in the nav is marked with `class="nav-link is-active"` on the matching link.

### `ventures.html` — CALYXR Holdings LLC

A dedicated page for Deni's holding company, kept separate from `projects.html` (which is for individual code projects, not businesses). It covers the holding-company model at a high level and lists the two active subsidiaries — Axisforge Software (technology engine) and Dexon Services (client/cash-flow engine) — as placeholder `.project-card` entries pending real sites/links. Uses a new `.cards-2` grid class (defined alongside `.cards-3` in `style.css`/`responsive.css`) for the two-subsidiary layout. Keep public copy here scoped and portfolio-appropriate — it intentionally does not include internal-only planning details (e.g. additional subsidiaries, AI infrastructure, long-term expansion roadmap) that exist outside this repo.

### CSS: two-file split

- `css/style.css` — all base styles, layout, and components. Design tokens (colors, radius, shadow, max width) are defined once as CSS custom properties in `:root`.
- `css/responsive.css` — breakpoints only (`900px` and `760px`), overriding grid columns to single-column and swapping the nav to a mobile dropdown. Any new responsive behavior belongs here, not inline in `style.css`.

Both files are linked on every page in that order. Class names are utility/component-ish (`.card`, `.btn`, `.grid.cards-3`, `.pill`, `.tag`) and are reused across pages rather than page-scoped.

### JS: single IIFE, feature-gated by DOM presence

`js/main.js` is one self-invoking function loaded with `defer` on every page. Each feature block queries for a `data-*` hook and no-ops if that element isn't present on the current page, so the same script safely powers different pages:

- `[data-year]` — footer copyright year
- `[data-nav-toggle]` / `[data-nav-links]` — mobile nav open/close
- `[data-project-grid]` (+ `[data-project-search]`, `[data-project-filter]`, `[data-project-empty]`) — renders the `projects` array into cards, with live text/tag filtering (used on `projects.html`; `index.html` instead ships static fallback `<article class="project-card card">` markup for its "Featured Projects" section, so JS never overwrites that)
- `#contact-form` (+ `[data-error-for]`, `#form-status`) — client-side-only form validation (name/email/message); no submission backend is wired up

**The `projects` array in `js/main.js` is the single source of truth for the projects grid.** When adding/editing projects, update that array — remember `index.html`'s three featured cards are separate static HTML and must be updated by hand if they should match.

### Interaction hooks use `data-*` attributes, not classes or IDs

JS never selects by class name for behavior (classes are for styling only). Follow this pattern for any new interactive element: add a `data-*` attribute in HTML and query for it in `main.js`.

### Referenced but absent assets

All pages link to `assets/icons/favicon.ico` and `assets/resume.pdf`, and the README mentions `assets/images/`, but no `assets/` directory exists in the repo yet. Don't assume these files are present; adding real assets means creating that directory structure first.
