<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Stance Health website — agent bootstrap

**Full context lives in [`README.md`](./README.md).** Read it before making site changes. It lists every folder/file purpose, DO TOUCH / DO NOT TOUCH rules, and playbooks for copy, pages, SEO, tracking, assets, and custom sections.

## What this is
Next.js 16 + React 19 + TypeScript marketing site for Stance Health. Copy is mostly JSON in `content/pages/`; UI is under `src/`.

## First places to look
| Need | Path |
|------|------|
| Full map + change playbooks | `README.md` |
| Routes | `src/app/` |
| Sections | `src/components/sections/` |
| CMS block → component map | `src/components/composed/SectionRegistry.tsx` |
| Load published pages | `src/lib/published-page.ts` |
| Hardcoded slug registry | `src/lib/site-routes.ts` |
| Nav/footer fallbacks | `src/lib/constants.ts` |
| Published copy | `content/pages/<slug>.json` |
| Catalogs | `public/data/*.json` |

## Hard rules
- Prefer smallest correct edit (JSON vs section vs route).
- No fake stats / medical promises.
- Never commit secrets or hand-edit lockfiles / `next-env.d.ts`.
- New block type → update SectionRegistry; new dedicated page → update `HARDCODED_SLUGS`.
