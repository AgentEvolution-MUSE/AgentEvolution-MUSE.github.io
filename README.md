# MUSE Project Website

Source for the public project website of **MUSE: Metacognitive Unison Self-Evolution**, built with Astro and TypeScript.

[Website](https://agentevolution-muse.github.io/) · [Paper](https://arxiv.org/abs/2611.38731) · [MUSE implementation](https://github.com/AgentEvolution-MUSE/MUSE) · [Development documentation](https://github.com/AgentEvolution-MUSE/MUSE/tree/main/docs)

This repository contains the research website, interactive figures, and presentation data. For the MUSE system implementation and setup instructions, follow the links above.

## Local development

Use Node.js 24 (the version used for deployment) and npm.

```bash
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). To build and preview the production site:

```bash
npm run build
npm run preview
```

## Verification

```bash
npm run check
npm test
```

`npm run check` validates Astro and TypeScript. `npm test` builds the site and runs the Node.js test suite, including checks for paper-aligned experimental values, metadata, resource links, and page structure. Tests run against the checked-in data without requiring the manuscript source or external services.

After changing an interactive component, also check its appearance and behavior in desktop and mobile browsers. Automated tests do not replace visual verification or independent reproduction of the paper's experiments.

## Repository structure

| Path | Contents |
| --- | --- |
| `src/components/` | Page sections and interactive figures |
| `src/data/` | Paper metadata, experimental values, and chart configuration |
| `src/scripts/` | Browser interaction logic |
| `src/styles/` | Page and component styles |
| `src/pages/`, `src/layouts/` | Page composition and document metadata |
| `public/` | Published images, icons, and other static assets |
| `tests/` | Data consistency and page regression checks |
| `docs/` | Data provenance, audit records, and historical design notes |
| `scripts/` | Optional manuscript extraction and verification utilities |

## Updating content and data

- Update paper links, authors, and the BibTeX citation in `src/data/site.ts`.
- Keep experimental values consistent with the paper and retain units, missing values, and setting distinctions. See [the experiment audit](docs/experiment-data-audit.md) for the reviewed manuscript version, coverage, and verification limits.
- Preserve the provenance records in `docs/` when updating figures or data. Some tests use these records to check consistency.
- The Python scripts are optional maintenance tools. They require separately supplied manuscript files and, where applicable, PyMuPDF; they are not needed to build or run the website. See the audit's reproduction instructions before using them.
- Keep source attribution for third-party logos and figures. Asset source notes are stored alongside the assets under `public/assets/images/`.

The notes under `docs/specs/` and `docs/superpowers/plans/` describe the early development phase. Their private-repository and placeholder requirements are historical, not current release instructions.

## Deployment

Pushes to `main` trigger [the GitHub Pages workflow](.github/workflows/deploy.yml). The workflow builds the static site and deploys the generated `dist/` output to [agentevolution-muse.github.io](https://agentevolution-muse.github.io/).

Tests, extraction scripts, and audit documents remain in the source repository; they are not copied into the deployed website. Build output, dependencies, local environment files, and operating-system metadata should remain untracked.
