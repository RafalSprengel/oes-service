<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Environment and versions (`qwenbrowser`)

- **Next.js:** `16.5.1` (`eslint-config-next` `16.5.1`)
- **React:** `19.3.1` (`react-dom` `19.3.1`, `@types/react` `^19`, `@types/react-dom` `^19`)
- **UI & icons:** `@mantine/core` `^9.9.1`, `@mantine/hooks` `^9.9.1`, `@tabler/icons-react` `^3.57.0`
- **Tooling:** TypeScript `^5`, ESLint `^10`
- **Styling rule:** Stick to Mantine 9.9.x and CSS Modules; do not use Tailwind classes (even though `tailwindcss` and `@tailwindcss/turbopack` `4.3.3` are listed in `devDependencies`).

### Cline terminal settings
- **Terminal Execution Mode:** `VS Code Terminal`
- **Shell integration timeout:** `8` s
- **Enable aggressive terminal reuse:** disabled
- **Default Terminal Profile:** `Windows PowerShell`

## JSX / TSX formatting (mandatory)

One prop per line in multi-line tags (no grouping multiple props on the same line inside a tag).
Use multi-line format when a tag has 3+ props, any `{...}` prop (object, array, function, JSX, template literal), or exceeds ~100 chars.
Self-closing tags put `/>` on its own line; paired tags put `>` on its own line.
Single-line is allowed only for 0–2 simple props under ~100 chars.
Apply only to new/edited JSX; do not reformat unrelated code.
