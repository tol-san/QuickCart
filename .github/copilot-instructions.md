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

## Tailwind CSS Directives Pattern

All component CSS must follow Tailwind v4 directive approach. **Do not write raw CSS properties**; instead use `@apply` with Tailwind utilities and custom CSS variables.

### Component CSS Structure

Example from [src/css/navbar.css](src/css/navbar.css):

```css
@layer components {
  .navbar {
    @apply flex items-center justify-between gap-4 px-8 py-4 border-b;
    background: var(--color-bg-subtle);
    border-color: var(--color-border);
  }

  .nav-links a {
    @apply no-underline text-base transition-colors;
    color: var(--color-text-base);
    font-family: var(--font-family-base);
  }

  .nav-links a:hover {
    color: var(--color-primary);
  }

  @media (max-width: 768px) {
    .navbar {
      @apply flex-nowrap gap-2 px-4 py-4 relative;
    }
  }
}
```

### Rules for New Component CSS

1. **Always use `@layer components`** — wrap all component styles in this layer.
2. **Prefer `@apply` for layout and spacing** — use Tailwind utilities: `flex`, `items-center`, `gap-4`, `px-8`, `py-4`, `border-b`, `grid`, `flex-col`, etc.
3. **Use CSS variables for colors and tokens** — keep design tokens (`--color-primary`, `--space-8`, `--transition-base`, etc.) from [src/input.css](src/input.css) as the source of truth.
4. **Keep custom properties minimal** — only use raw CSS for values that don't map cleanly to utilities (e.g., `aspect-ratio: 1 / 1`, `object-fit: cover`, custom widths).
5. **Preserve responsive media queries** — use hardcoded breakpoints (768px, 640px) inside `@media` blocks; apply `@apply` rules per breakpoint.
6. **Do not modify HTML markup** — keep component class names and structure stable; migration is CSS-only.

### Files That Follow This Pattern

- [src/css/navbar.css](src/css/navbar.css) — navbar, brand, nav-links, theme-switch
- [src/css/home.css](src/css/home.css) — categories, featured products, cards
- [src/css/footer.css](src/css/footer.css) — footer, social links, responsive layout
