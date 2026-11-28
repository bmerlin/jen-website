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
headings/buttons (`studio/schemas/objects/`). Fields are taken as written (blank heading = no heading); the
neutral `src/lib/layout.ts` defaults apply only if no sections are configured at all. Buttons/links pointing at
hidden sections or missing contact details are skipped. Section keys are shared between
`studio/schemas/objects/sections.ts` and `src/sanity/types.ts` — change both together.
Studio is Sanity v6 (needs Node ≥ 22.12); deploy it with `npx sanity deploy` from `studio/`.

## Build gotchas

- **No one can log into the Cloudflare account** (ID `4a8c539ea9510f938f3911f0ad79fd3f`) as of 2026-11-27, so build
  logs are unreadable. Pass/fail shows on the GitHub commit check ("Workers Builds: jen-website"):
  `gh api repos/bmerlin/jen-website/commits/<sha>/check-runs`. www.jenleighbrewster.com has no DNS record.
- Keep dependencies conservative: `@portabletext/react` v8 (Node ≥ 22.12) silently failed the Cloudflare build.
  Rich text is rendered by `src/components/rich-text.tsx` instead.
- `rm -rf .next` before a local build to check content: Next's fetch cache otherwise serves stale Sanity data.
- `public/og-image.jpg` (link-preview card) is a static image with her name/title baked in; regenerate it if those change.
