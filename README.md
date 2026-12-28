# Mava Studio AB

Vue 3 / TypeScript / Vite multi-page studio website. Website language: English.

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Use Node.js 22.12+ (or 24). Game pages are generated from `src/data/games.json`. Promotional banners use 16:10 (recommended 1360 × 850 px). Add confirmed external partner links to a game's `platforms` array (`name`, `url`). No local play link is presented.

## Publishing

The production target is `https://avyshka.github.io/` (root base). A pull request or manual workflow run builds and uploads the static artifact; it does not deploy. Review it before changing the live website.

1. In `Avyshka/avyshka.github.io`, archive the current `master` commit as `aiva-games-archive` (tag or branch). Do this before switching Pages.
2. Publish the contents of `dist/` at the root of a separate branch (e.g. `mava-release`) in that repository. Do not copy the repository source or `node_modules`. Include `.nojekyll`.
3. Set that repository's Pages source to the `mava-release` branch and `/ (root)`. Verify all pages and links; keep the archive and old `master` branch intact for rollback.
4. After approval, configure an authenticated cross-repository workflow to update `mava-release`; do not store credentials in source code.

`public/` still contains historical browser builds and experiments. The production build intentionally copies only `public/images` and the favicon. If a standalone playtest is approved later, publish it separately, add `noindex`, review its consent and privacy links, and share the direct URL. An unlisted link is not access control.

Before release, confirm the contact email and review the existing privacy notice against actual hosting and playtest operations. The game development statuses and art are provisional editorial choices.
