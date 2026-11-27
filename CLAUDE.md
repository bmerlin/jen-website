@AGENTS.md

## Updating copy (Blair + Claude)

All site copy lives in Sanity (project `vmh4kdzy`, dataset `production`), not in code.
Jen edits at https://jen-brewster.sanity.studio. Blair pastes copy here; Claude updates it directly:

- Read/write via the signed-in Sanity CLI from `studio/` (prefix `SANITY_STUDIO_PROJECT_ID=vmh4kdzy`):
  `npx sanity documents query '<GROQ>'`, `get <id>`, `create --replace <file.json>`.
  Schemas are in `studio/schemas/`; doc IDs look like `experience.paine-group.2021-06`, `site`.
- Always `get` the doc fresh first (Jen may have edited it in Studio), show Blair the before/after, then write.
- Publishing to `production` fires the `cloudflare-rebuild` webhook → Cloudflare rebuilds the static site
  (jenleighbrewster.com) in a few minutes. No git commit needed for copy changes.
- `SANITY_WRITE_TOKEN` / `SANITY_API_READ_TOKEN` in `.env.local` were found revoked (2026-11-27); the CLI login is what works.
  Content IDs contain dots (private in Sanity), so a local `pnpm build` needs a token — pass the CLI token inline for
  that one command rather than writing it to disk. Cloudflare builds use the `cloudflare-build-read` robot.
- The v6 CLI's `documents get` prints nothing; use the HTTP API (`/data/doc/production/<id>`, `/data/mutate/production`).

## Layout is content too

Site settings → "Buttons, menu & sections" holds the hero buttons, top menu, and page-section order/visibility/
headings/buttons (`studio/schemas/objects/`). The site falls back to `src/lib/layout.ts` defaults for anything
blank, and silently skips buttons/links that point at hidden sections or missing contact details. Section keys
are shared between `studio/schemas/objects/sections.ts` and `src/sanity/types.ts` — change both together.
Studio is Sanity v6 (needs Node ≥ 22.12); deploy it with `npx sanity deploy` from `studio/`.
