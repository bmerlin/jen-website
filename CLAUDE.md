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

## Two pages (since 2026-11-28)

- `/` — Ivory & Gold consulting site (`src/app/page.tsx`, `src/components/sections/`). Design approved by Jen
  on the canvas https://claude.ai/artifact/SQCdjfCvJB7MnYUxds3HxL (boards Home-Ivory, Mountain).
- `/on-the-mountain` — black-and-gold project page (`src/app/on-the-mountain/page.tsx`), all copy from the
  `mountainPage` singleton. Kept out of the consulting storyline on purpose. Every link to it uses the full name
  "On The Mountain Resilience Project".
- Design rules from Jen: outline buttons only, no color-filled boxes (white `bg-card` boxes are fine), Cinzel +
  Source Sans 3, palette tokens in `globals.css` (`--night` is #121210 to match the logo artwork).
- Forms: `formEndpoint` in Site settings → submit there; blank → mailto with "[Consulting inquiry]" /
  "[On The Mountain Resilience Project]" subjects. The project sign-up must never collect health info (no free
  text, no participant option; keep the 988 notice). Counseling inquiries are pointed to L'esprit, not taken here.
- HIPAA/42 CFR Part 2: never describe L'esprit clients or use client testimonials anywhere on the site.

## Build gotchas

- **No one can log into the Cloudflare account** (ID `4a8c539ea9510f938f3911f0ad79fd3f`) as of 2026-11-27, so build
  logs are unreadable. Pass/fail shows on the GitHub commit check ("Workers Builds: jen-website"):
  `gh api repos/bmerlin/jen-website/commits/<sha>/check-runs`. www.jenleighbrewster.com has no DNS record.
- Keep dependencies conservative: `@portabletext/react` v8 (Node ≥ 22.12) silently failed the Cloudflare build.
  Rich text is rendered by `src/components/rich-text.tsx` instead.
- `rm -rf .next` before a local build to check content: Next's fetch cache otherwise serves stale Sanity data.
- `public/og-image.jpg` and `public/og-mountain.jpg` (link-preview cards) are static images with text baked in;
  regenerate them if her name/title or the logo change. The logo is Jen's original (`public/otm-logo-original.png`,
  gold on pure black); `otm-logo.webp`/`.png` are that file with the black keyed to transparency (alpha = brightest
  channel), so it sits on any dark background without a visible box.
