# ivanpesic.net

Personal portfolio of Ivan Pešić, frontend developer in Niš, Serbia, looking for a full-stack or AI
engineering role from January 2027.

Next.js (App Router), TypeScript, Tailwind CSS. Every page is prerendered at build time. Deployed on
Vercel.

## Local setup

Requires Node 22+ and pnpm 9.

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

## Scripts

| Script           | What it does                                        |
| ---------------- | --------------------------------------------------- |
| `pnpm dev`       | Development server                                  |
| `pnpm build`     | Production build                                    |
| `pnpm lint`      | ESLint                                              |
| `pnpm format`    | Prettier (write); `format:check` only checks        |
| `pnpm typecheck` | TypeScript, no emit                                 |
| `pnpm test:unit` | Vitest: date helpers and content rules              |
| `pnpm test:e2e`  | Playwright: pages, accessibility (axe), SEO, mobile |
| `pnpm test`      | Both test suites                                    |

## Project structure

```
src/
  app/             routes, metadata, sitemap, robots, Open Graph image
  components/
    layout/        header, footer, theme toggle, skip link, JSON-LD
    sections/      home page sections
    ui/            small building blocks (Section, Entry, TagList, TextLink)
  content/         all copy as typed data
  lib/             site config, fonts, date formatting
  styles/          design tokens and global CSS
tests/e2e/         Playwright specs
docs/design.md     design document
```

## Editing content

All text lives in `src/content/`. Updating the CV means editing those files, not components. The
unit tests in `src/content/content.test.ts` guard a few rules: client projects never carry names,
links or images, and no job title claims more than the real one.

The downloadable CV is `public/cv.pdf`.

## Branches

- `main`: production, deployed to ivanpesic.net. Changes arrive only through a reviewed pull request
  from `development`.
- `development`: integration and testing, deployed as a preview.
- `feat/*`, `fix/*`, `chore/*`: one branch per change, merged into `development` through a pull
  request.

Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## License

MIT for the code. The written content and CV are © Ivan Pešić.
