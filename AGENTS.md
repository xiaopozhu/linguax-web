# Repository Guidelines

## Project Structure & Module Organization
This repository hosts the LinguaX marketing/docs site built with Docusaurus + React + TypeScript.

- `src/`: React pages, hooks, theme overrides, and homepage components (`src/components/*`, `src/pages/*`).
- `docs/`: documentation pages (MD/MDX).
- `blog/`: dated blog posts and metadata.
- `i18n/`: locale-specific translation resources.
- `static/`: public static assets served as-is.
- `assets/`: source media/content references used during content production.
- `worker/`: Cloudflare Worker entry (`worker/index.js`).
- `docusaurus.config.ts`, `sidebars.ts`: site configuration and navigation.
- `PRODUCT_FACTS.md`: source-verified reference of LinguaX's actual features (params, capabilities, limits, UI terms). **Read it before writing or editing product copy in `docs/`, `blog/`, or the landing pages — it is the source of truth and overrides changelog inference.**

## Build, Test, and Development Commands
Use Node.js `>=18`.

- `npm install` (or `yarn`): install dependencies.
- `npm start`: run local Docusaurus dev server (with `/app-api` proxy to `http://localhost:9000`).
- `npm run build`: generate production static site into `build/`.
- `npm run generate:product-artifacts`: regenerate `static/product-facts.json` and `static/llms.txt` from `data/public-product-facts.json`.
- `npm run check:product-facts`: verify `data/public-product-facts.json`, `static/product-facts.json`, `static/llms.txt`, `docs/reference/changelog.md`, and `PRODUCT_FACTS.md` agree.
- `npm run serve`: preview the built site locally.
- `npm run typecheck`: run TypeScript checks (`tsc`).
- `npm run wrangler:dev`: run Worker locally.
- `npm run wrangler:deploy` / `npm run wrangler:publish`: manual Worker deploy (fallback only).

## Release & Product Facts Sync
- `npm run build` runs `prebuild` (`npm run check:product-facts`), which fails if the top version heading in `docs/reference/changelog.md` does not match `data/public-product-facts.json` (`product.currentRelease.version`) or if generated artifacts are stale.
- Whenever you add a new top version to `docs/reference/changelog.md` (or edit `data/public-product-facts.json`), you **must**:
  1. Update `product.currentRelease.version` and `product.currentRelease.date` (`YYYY-MM-DD`) in `data/public-product-facts.json`.
  2. Run `npm run generate:product-artifacts && npm run check:product-facts`.
  3. Commit `data/public-product-facts.json`, `static/product-facts.json`, and `static/llms.txt` together with `docs/reference/changelog.md`.
- A repository Git hook at `.githooks/pre-commit` enforces this check on commit (enable once per clone with `git config core.hooksPath .githooks`).

## Deployment
- **Production auto-deploys on `git push` to `origin/master`** (Cloudflare Git integration).
- To publish website changes, verify `npm run typecheck && npm run build`, then commit and push to `origin/master` — do **not** run manual `wrangler deploy` unless explicitly asked.

## Coding Style & Naming Conventions
- Use TypeScript for React UI (`.tsx`) and CSS Modules/SCSS for styles (`*.module.css`, `*.module.scss`).
- Follow existing formatting: 2-space indentation, semicolons, single quotes.
- Component files and exported React components use `PascalCase` (for example, `HomepageHeader`).
- Hooks use `camelCase` with `use` prefix (for example, `useDownload`).
- Keep translation keys and i18n content synchronized when changing user-facing text.

## Testing Guidelines
There is no dedicated unit test suite configured yet. Treat these as required checks before opening a PR:

1. `npm run typecheck`
2. `npm run build`
3. Manual smoke test with `npm start` for changed pages/components

## Commit & Pull Request Guidelines
Recent history follows Conventional Commit prefixes:
- `feat: ...` for features
- `fix: ...` for bug fixes
- `chore: ...` for maintenance/content updates

For PRs, include:
- Clear scope and motivation
- Linked issue (if applicable)
- Screenshots/GIFs for UI or content layout changes
- Notes on i18n updates and manual verification steps
