# Documentation Writing Guidelines

## Purpose
Our documentation should be as clear, concise, and helpful as the best open-source docs (e.g., Laravel). The goal is to help users quickly understand, use, and troubleshoot the platform.

## Versions
The docs are split into two versions of the Flow Platform (FP):
- **FP V1 (current):** `versioned_docs/version-1/` with its sidebar in `versioned_sidebars/version-1-sidebars.json`. Served at `/docs/...` and shown by default.
- **FP V2:** `docs/` with its menu in `menu.json`. The Danish user help, served at `/docs/v2/...`. See below.

Edit the folder for the version your change applies to.

Link between pages with relative file paths (e.g. `[JSON Query](../JSON/json-query.md)`), not absolute `/docs/...` URLs, so links stay within their own version.


## FP V2: the user help (Danish)
Short guides for the people who use FlowAgent. Edit them here: a page is one Markdown file, `docs/<section>/<page>.md`, with its pictures in `billeder/` next to it.

```markdown
---
title: Opret en kunde
description: CVR-registeret udfylder firmaets adresse for dig.   # what the reader gets, one line, shown in the lists
picture: billeder/kunder.webp                    # optional: the picture in the lists, else the first one on the page
keywords:                                        # what the user would ask, shown at the bottom of the page
  - Hvordan opretter jeg en kunde?
changes:                                         # newest first, shown at the bottom of the page
  - 2026-12-27 | Ny side om at oprette en kunde
---

1. Åbn **Kunder**, og tryk **Ny kunde**.

   ![Kunder og knappen Ny kunde](billeder/ny-kunde.webp)
```

- **Menu:** write the file name in `menu.json`. The front page and the section pages follow it.
- **The app has its own menu and entrance** (`"sidebar": "appen"` in `menu.json`), because it is read by the people in the field and the rest by the office. `documentation.flowagent.nu/app` leads there.
- **A section's page** is `docs/<section>/index.md`: what the area is about, in a few lines, and its picture. The rest builds itself.
- **Changed something the user notices?** Add a line at the top of `changes`. No line for spelling.
- **"På vej":** the help follows `development`. For something customers don't have yet, copy its text from `changes` to a list named `coming`. Remove it after the release.
- **This repository is public, also its history:** no issue keys, customer names or internal notes. `npm run build` first runs `scripts/tjek-hjaelp.mjs`, which stops the build if it finds any.

### Nyt i FlowAgent
One letter a month in `nyt/<year-month>.md`, with its own pictures in `nyt/billeder/`. `/nyt` shows the newest in full, with each heading next to its picture (`src/hjaelp/Brev.js`), then what is "På vej" (every `coming` line in `docs/`) and the earlier letters. The letters are written and approved elsewhere and copied here, so ask Giacomo to change one.

### The look
- **Colors** are set at the top of `src/css/custom.css`, five sets for light and dark. The reader picks one with the palette in the navbar.
- **Front page:** `src/pages/index.js`. It reads `menu.json` and the newest letter through `src/hjaelp/plugin.js`.
- **Search:** there is one, Algolia, and the large field on the front page opens it. It keeps to the version being read. `keywords` are shown at the bottom of a page, so that it finds the words people use.
- **Around each page** ("På vej", "Opdateret", the lists, the large pictures): `src/hjaelp/`.
- The site is in Danish. FP V1 is in English.

Most changes are made by an agent when an issue passes dev test, and Giacomo approves them. The writing guidelines below apply to V1.

## General Principles
- **Clarity:** Use simple, direct language. Avoid jargon unless defined.
- **Brevity:** Be concise. Split complex topics into multiple pages or sections.
- **Structure:** Use headings, lists, and code blocks for readability. **Do not use tables; always use lists and clear sections instead.**
- **Consistency:** Use the same terminology and formatting throughout.
- **Examples:** Every page about JSON or code must include at least one real-world example.
- **Navigation:** Link to related topics and subpages where appropriate.
- **Audience:** Write for both beginners and experienced users. Explain concepts, but don’t belabor the obvious.

## Page Structure
1. **Title**
2. **Short Introduction** (1-2 sentences)
3. **When to Use** (if applicable)
4. **How It Works** (brief explanation)
5. **Usage Example(s)** (required for JSON/code pages)
6. **Options/Parameters** (if applicable)
7. **Related Links** (to other docs/pages)

## Code & JSON Examples
- Use syntax highlighting.
- Show both input and output if relevant.
- Keep examples minimal but realistic.

## Updating Existing Docs
- Break up long pages into logical subpages.
- Remove outdated or redundant information.
- Ensure every JSON/code page has an example.
- Use the above structure for every page.
- **Avoid use tables. Use lists and sections for all options and parameters.**

---

_This guideline should be followed for all documentation updates and new pages._
