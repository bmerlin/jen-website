# jenleighbrewster.com

Jen Leigh Brewster's personal site. A static Next.js export hosted on Cloudflare
Workers; all copy and layout are edited in Sanity Studio.

- **Edit content:** https://jen-brewster.sanity.studio (Sanity project `vmh4kdzy`)
- **Publish:** publishing in the Studio fires a webhook that rebuilds the site on
  Cloudflare in about a minute. Pushing to `main` also rebuilds.
- **Code:** `src/app/page.tsx` assembles sections from `src/components/sections/`;
  section order, headings, buttons and menu come from Site settings in Sanity.
- **Studio:** `studio/` (Sanity v6, Node ≥ 22.12). Deploy with `npx sanity deploy`.

## Local development

```bash
pnpm install
SANITY_API_READ_TOKEN=<viewer token> pnpm dev   # http://localhost:4321
```

Content IDs are private in Sanity, so builds need a read token. Set
`SANITY_PERSPECTIVE=drafts` to preview unpublished edits.

See `CLAUDE.md` for working notes.
