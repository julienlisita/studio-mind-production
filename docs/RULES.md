# Project rules (non-negotiable)

These rules describe the conventions used in this codebase. Follow them strictly for consistency and maintainability.

---

## Hard constraints

- Do not change existing architecture or folder structure.
- Do not introduce new libraries, styling systems, or data access patterns.
- App Router only — the Pages Router is not used.
- Tailwind is for layout/responsive only; visual styles live in component CSS files.

---

## 1. Styling

Use **Tailwind CSS** (or `@apply` in CSS files) for layout, responsive behavior, sizing and positioning.

Use **component-level CSS files** (e.g. `Button.css`) for colors, borders, shadows, transitions, focus/hover/active states and thematic typography.

- Design tokens are defined in **`src/app/globals.css`** (sources → brand → UI tokens).
- Do not hardcode hex, rgb, or hsl values for brand/UI colors in components. Do not add Tailwind color classes.
- If a new visual variable is required, add a token in `globals.css` following the existing structure.
- Each component that needs custom visuals has a co-located `.css` file imported in the component.

---

## 2. File and folder structure

- Do not rename or move the existing top-level folders: `src/app`, `src/components`, `src/screens`, `src/server`, `src/lib`, `src/config`, `src/types`, `src/utils`, `public`.
- Static content lives in `src/data/`.
- App Router routes live under `src/app/` only.
- Screen components live in `src/screens/`, use the `*Screen.tsx` suffix and contain UI composition only.
- Server-side code lives in `src/server/services/`.

---

## 3. Naming conventions

- Components: PascalCase; co-located CSS uses the same base name.
- Server modules: kebab-case for multi-word names; `*.mail.ts` for email sending.
- Route segments: lowercase; dynamic segments use brackets.
- Server actions: async functions in `actions.ts` next to the route that uses them (e.g. `sendContact`).

---

## 4. Forms and server actions

- Server actions receive `FormData`, validate with **Zod**, call a service, then `redirect()` or return a status the form displays. Never report success if the service failed.
- Do not introduce another validation library.
- Secrets are read from environment variables, in server code only.

---

## 5. Code quality

- ESLint and Prettier are enforced; TypeScript strict mode is enabled.
- Run `lint`, `check-types`, and `check-format` before committing.
- Use the existing `@/*` path alias for `src/`.

---

## 6. Commits

- Use conventional commits: `type(scope): message`.
- One logical change per commit.
