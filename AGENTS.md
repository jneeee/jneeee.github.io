# AGENTS.md - Development Guidelines

This is a Hugo-based static blog site (Grav万有引力, https://grav.cn), deployed to GitHub Pages via Actions on push to `main`. Use these guidelines when working on this repository.

## Build Commands

```bash
# Install Hugo Extended 0.128.0 (required for SCSS/SASS processing; matches CI)
wget -O hugo.deb https://github.com/gohugoio/hugo/releases/download/v0.128.0/hugo_extended_0.128.0_linux-amd64.deb
sudo dpkg -i hugo.deb

# Start local Hugo server with live reload
hugo server

# Build production site (minified)
hugo --minify

# Preview drafts
hugo server --buildDrafts
```

Note: `hugo` is not installed in this environment by default; verify with `command -v hugo` before relying on it.

## Site Configuration (config.yml)

- YAML format, 2-space indentation
- `baseURL: "https://grav.cn"`, `defaultContentLanguage: "zh"`
- Theme: `minimo_local` (local theme under `themes/minimo_local/`)
- Permalinks:
  - posts: `/:year/:month/:title/index.html` (filename must encode year, e.g. `2023-10-23-ruff-show-preview.md`)
  - pages: `/:slug` (use `slug` in front matter)
- Taxonomies: `author`, `category`, `series`, `tag` (`preserveTaxonomyNames: true`)
- Preserve existing parameter structure when modifying

## Project Structure

```
jneeee.github.io/
├── content/
│   ├── _index.md
│   └── blog/
│       ├── _index.md          # Blog list (excludes content/blog/page/ content)
│       ├── 2018/ 2020/ 2021/ 2022/ 2023/ 2026/   # Posts by year
│       └── page/              # Static pages: about, archive, links, search, tags
├── layouts/                   # Site-level template overrides
│   ├── index.html             # Minimal homepage
│   └── _default/list.html     # Blog list
├── data/config/widgets.toml    # Widget config (overrides theme)
├── static/                    # css, img, favicon
├── archetypes/default.md
├── config.yml
├── public/                    # Generated site (gitignored, never commit)
└── themes/minimo_local/        # Vendored theme (do not edit unless necessary)
```

## Content Guidelines

### Front Matter (YAML)

```yaml
---
date: 2023-10-23
title: Post title (Chinese for Chinese posts)
author: Jn            # existing posts use "Jn"; keep consistent
categories: 工作      # Chinese categories for Chinese posts
tags:
  - python
---
```

- Use ISO 8601 timestamps; simple `YYYY-MM-DD` date is also acceptable (existing posts vary)
- Use `lastmod` when substantially updating existing content
- Some posts set `listed: false` to keep them out of listings (e.g. book notes) — follow this pattern for low-value/deprecated posts instead of deleting
- Use Chinese punctuation (，。！？) for Chinese content; English punctuation for English content
- New posts go into `content/blog/<year>/`

### Naming

- Content files: `YYYY-MM-DD-kebab-case.md` inside year folders, or kebab-case
- Taxonomies: lowercase plural
- Template partials: snake_case (`header.html`)

## Templates

- Site overrides live in `layouts/`; theme templates in `themes/minimo_local/layouts/`
- Prefer adding overrides under `layouts/` rather than editing the vendored theme
- Check `.IsNode` / `.IsPage` / `.Kind` before accessing page properties; use `default` for fallbacks

## Cursor Rules

`.cursor/rules/hugo.mdc` applies: write idiomatic Hugo, avoid over-engineering, keep code concise.

## Git Workflow

1. Commit messages follow conventional style (`fix(scope): ...`, `chore(content): ...`)
2. Do not commit `public/`
3. Push to `main` triggers GitHub Pages deployment (Hugo 0.128.0 Extended + Dart Sass in CI)
