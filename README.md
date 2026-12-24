# Pengyu Liu’s homepage

Static academic website built with Astro, Source Serif 4, Source Sans 3 and KaTeX. All site content and images are local.

Use Node 24 and the pnpm version pinned in package.json. Run `pnpm install --frozen-lockfile`, then `pnpm dev` for development. Run `pnpm test` to build the five static routes in dist and `pnpm preview` to inspect them.

Edit src/data/profile.json for the biography and background, src/data/publications.json for research and src/data/articles.json for the Chinese notes. The accompanying HTML files use math-inline and math-block elements for TeX. Replace public/cv.pdf to update the CV.
