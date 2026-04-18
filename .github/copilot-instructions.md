# Project Guidelines

## Code Style

- Keep frontend code simple and framework-free: static HTML in `src/pages/`, JavaScript modules in `src/pages/`, component snippets in `src/components/`.
- Follow existing Tailwind v4 CSS style in `src/input.css` (`@import`, `@theme`, `@variant`, and `@layer`).
- Use semantic HTML and keep JavaScript focused on behavior, not markup generation.

## Architecture

- Main page entrypoint is `src/pages/index.html`.
- Runtime behavior is in `src/pages/main.js` (currently theme handling).
- Design tokens and theme variables are defined in `src/input.css`.
- Generated CSS output is `src/pages/dist/output.css`.

## Build and Test

- Install dependencies: `npm install`
- Build CSS once: `npm run build`
- Watch CSS during development: `npm run watch`
- There are currently no `test`, `lint`, `dev`, or `start` scripts in `package.json`.

## Conventions

- Treat `src/pages/dist/output.css` as generated output. Do not edit it directly; edit `src/input.css` and rebuild.
- Keep `index.html` linked to `./dist/output.css` and `./main.js`.
- Dark mode is class-based (`.dark` on `document.documentElement`) and should remain compatible with the existing CSS variant setup.
- If adding reusable UI fragments, place them in `src/components/` as plain HTML snippets.
