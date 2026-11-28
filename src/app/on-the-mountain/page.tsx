import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { JoinForm } from "@/components/join-form";
import { buttonClass } from "@/components/site-buttons";
import { paragraphs } from "@/lib/layout";
import { getMountainPage, getSite } from "@/sanity/queries";

// /on-the-mountain: its own black-and-gold page, kept apart from the
// consulting storyline. All copy comes from the "On The Mountain page" doc.

const PAGE_TITLE = "On The Mountain Resilience Project";
const WRAP = "mx-auto w-full px-6 sm:px-8";
const LABEL = "text-[13px] font-semibold uppercase tracking-[0.22em] text-gold";
const RULE = "border-t border-gold/20";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getMountainPage();
  const title = page?.browserTitle || PAGE_TITLE;
  const description = page?.tagline || PAGE_TITLE;
  const image = { url: "/og-mountain.jpg", width: 1200, height: 630, alt: PAGE_TITLE };
  return {
    title,
    description,
    alternates: { canonical: "/on-the-mountain" },
    openGraph: { type: "website", url: "/on-the-mountain", siteName: PAGE_TITLE, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function MountainPage() {
  const [page, site] = await Promise.all([getMountainPage(), getSite()]);
  const p = page ?? {};
  const options = p.joinOptions ?? [];

  return (
    <div className="min-h-screen bg-night text-[17px] leading-[1.7] text-night-text sm:text-lg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:border focus:border-gold focus:bg-night focus:px-4 focus:py-2 focus:text-sm focus:text-gold"
      >
        Skip to content
      </a>

      <header className="border-b border-gold/20">
        <div className={`${WRAP} flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4`}>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-[15px] text-gold-muted hover:text-gold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            Back to {site.name}
          </Link>
          <nav aria-label="Project" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px]">
            {p.storyBody && <a href="#story" className="text-[#e8e1d2] hover:text-gold">{p.storyEyebrow || "My story"}</a>}
            {(p.researchStats?.length || p.researchBody) && <a href="#research" className="text-[#e8e1d2] hover:text-gold">The research</a>}
            {p.buildItems?.length ? <a href="#build" className="text-[#e8e1d2] hover:text-gold">{p.buildEyebrow || "What I want to build"}</a> : null}
            <a href="#join" className={`${buttonClass("secondary", true)} min-h-11 px-[18px]`}>
              {p.joinHeading || "Stay in touch"}
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* The logo is the page title. */}
        <section>
          <div className={`${WRAP} flex max-w-[960px] flex-col items-center gap-5 pb-[72px] pt-14 text-center`}>
            <h1 className="w-full max-w-[860px]">
              <Image
                src="/otm-logo-black.webp"
                alt={PAGE_TITLE}
                width={867}
                height={423}
                priority
                className="h-auto w-full [mask-image:radial-gradient(ellipse_at_center,#000_64%,transparent_100%)]"
              />
            </h1>
            {p.tagline && <p className="max-w-[620px] text-xl text-balance">{p.tagline}</p>}
            {p.location && <p className="text-[13px] uppercase tracking-[0.22em] text-gold-muted">{p.location}</p>}
            <a href="#join" className={buttonClass("primary", true)}>
              {p.joinButton ? `${p.joinButton} the list` : "Join the interest list"}
            </a>
            {p.status && <p className="text-sm text-gold-muted">{p.status}</p>}
          </div>
        </section>

        {(p.storyQuote || p.storyBody) && (
          <section id="story" className={RULE}>
            <div className={`${WRAP} flex max-w-[720px] flex-col gap-5 py-[72px]`}>
              {p.storyEyebrow && <p className={LABEL}>{p.storyEyebrow}</p>}
              {p.storyQuote && (
                <p className="font-serif text-[24px] leading-[1.45] text-gold text-balance sm:text-[28px]">{p.storyQuote}</p>
              )}
              {paragraphs(p.storyBody).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        )}

        {(p.researchStats?.length || p.researchBody) && (
          <section id="research" className={RULE}>
            <div className={`${WRAP} flex max-w-[720px] flex-col gap-[22px] py-[72px]`}>
              {p.researchEyebrow && <p className={LABEL}>{p.researchEyebrow}</p>}
              {p.researchStats?.length ? (
                <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
                  {p.researchStats.map((s) => (
                    <div key={s._key} className="flex flex-col gap-1.5 border-t border-gold pt-3.5">
                      <p className="font-serif text-[38px] leading-none text-gold">{s.value}</p>
                      {s.text && <p className="text-[15px] leading-[1.55] text-[#c9c2b2]">{s.text}</p>}
                      {s.url && (
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[13px] text-gold underline-offset-4 hover:underline">
                          {s.linkLabel || "Read the study"}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : null}
              {paragraphs(p.researchBody).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        )}

        {p.buildItems?.length ? (
          <section id="build" className={RULE}>
            <div className={`${WRAP} flex max-w-[1040px] flex-col gap-8 py-[72px]`}>
              <div className="flex max-w-[720px] flex-col gap-3">
                {p.buildEyebrow && <p className={LABEL}>{p.buildEyebrow}</p>}
                {p.buildHeading && (
                  <h2 className="font-serif text-[28px] font-medium leading-[1.25] text-gold text-balance sm:text-[34px]">{p.buildHeading}</h2>
                )}
              </div>
              <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
                {p.buildItems.map((b) => (
                  <div key={b._key} className="flex flex-col gap-2.5 border-t border-gold/40 pt-[18px]">
                    <h3 className="font-serif text-[22px] font-medium text-[#f5efe3]">{b.title}</h3>
                    {b.body && <p>{b.body}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section id="join" className={RULE}>
          <div className={`${WRAP} flex max-w-[880px] flex-col items-center gap-[18px] py-[72px] text-center`}>
            <h2 className="font-serif text-[32px] font-medium text-gold">{p.joinHeading || "Stay in touch"}</h2>
            {p.joinBody && <p className="max-w-[560px]">{p.joinBody}</p>}
            <JoinForm email={site.email} options={options} buttonLabel={p.joinButton || "Join"} endpoint={site.formEndpoint} />
            {p.privacyNote && <p className="text-sm text-gold-muted">{p.privacyNote}</p>}
            {p.crisisNote && (
              <p className="mt-3 max-w-[600px] rounded-[2px] border border-gold/35 px-[22px] py-[18px] text-[15px] leading-relaxed">
                {p.crisisNote}
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-gold/20">
        <div className={`${WRAP} flex max-w-[1120px] flex-wrap justify-between gap-x-8 gap-y-3 py-7 text-sm text-[#9c9380]`}>
          <span>
            {PAGE_TITLE}
            {p.location ? ` · ${p.location}` : ""}
          </span>
          <Link href="/" className="text-gold hover:underline">
            jenleighbrewster.com
          </Link>
        </div>
      </footer>
    </div>
  );
}
