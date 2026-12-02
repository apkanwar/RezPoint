# rezpoint.xyz: release readiness audit

Checklist: *Catch All Mary's* (legal, privacy, security, accessibility and release readiness), with *Website Design Guidelines* and *Advanced Design Techniques* for the visual work.

> This is an engineering audit, not legal advice and not a certification of compliance. Items marked **LEGAL REVIEW** need a qualified professional.

## Product context

| | |
|---|---|
| Product | www.rezpoint.xyz: the marketing site for RezPoint's small-business website service, a portfolio of RezPoint's apps, and the app privacy policies |
| Operator | RezPoint Inc., Toronto, Ontario, Canada |
| Business model | Quote-based web design and development services (starting prices CA$1,000 / 3,000 / 5,000) |
| Platform | Static Next.js (pages router) site on Vercel |
| Audience | Small-business owners (adults) |
| Markets assessed | Canada (PIPEDA, CASL, Ontario consumer and advertising rules) |
| Personal data | Quote-form submissions (name, email, optional phone, business name and type, website, needs, budget, timeline, goal) delivered by Web3Forms to email; emails sent directly |
| Providers | Vercel (hosting), Web3Forms (form delivery), the business email provider |
| Review date | December 2, 2026, branch `claude/relaxed-lamport-8dgaym` |
| Tools | Playwright (Chromium), axe-core 4.10.2, ESLint, `next build`, `npm audit` |

## Findings summary

| Status | Count |
|---|---:|
| PASS | 21 |
| NEEDS ATTENTION | 2 |
| N/A | 3 |
| LEGAL REVIEW | 4 |
| NOT VERIFIED | 3 |

"PASS / LEGAL REVIEW" rows are counted as PASS and listed again under LEGAL REVIEW below. The N/A count is rows; one row covers payments, subscriptions, UGC, AI and app-store items.

## What changed in this branch

- **Compliance:**
  - New `/privacy` page for the website itself (the quote form previously collected personal information with no policy).
  - A collection notice under the form's submit button that names Web3Forms and links the policy.
  - A site-wide footer with operator, location, contact and Privacy link (there was no footer before).
- **Content removed or corrected:**
  - The `/sliders`, `/inputs`, `/navbar` and `/footer` demo pages, which held placeholder testimonials ("Tom Cook", "4.3 / 5"), a fake ROI listing and a footer with "(XXX) 456-7890".
  - The unused review data.
  - The "completed projects… e-commerce storefronts" claim, rewritten to match the actual list.
- **Pricing:** all prices and budget options state Canadian dollars ("From CA$1,000"). The tax line is left out, as the owner decided (see LR-2).
- **Design:**
  - A light-only refresh using the same system as RezPoint MCP.
  - Self-hosted Rubik and Public Sans (no runtime Google Fonts; Courgette, League Spartan, Reem Kufi, Noto and Inter dropped).
  - Removed: the pulsing dot, background glows and graph grid, frosted navbar and marquee bar, cursive accent word, entrance animations and nested card stacks.
  - Accessible action blue #0066cc (5.6:1 with white).
- **Accessibility:**
  - One `<h1>` per page and correct heading order.
  - `header`, `main` and `footer` landmarks and a skip link.
  - `:focus-visible` outlines and a reduced-motion guard.
  - Labelled form fields with `autocomplete`, and an always-mounted status region.
  - `aria-pressed` filters, and the mobile menu closes on Escape and returns focus.
- **Code health:**
  - Removed MUI, Emotion, material-tailwind, headlessui, heroicons, react-toggle-dark-mode and react-fast-marquee, plus dead components and unused assets (including a 1.5 MB logo).
  - Regenerated the lockfile, which was out of sync with `package.json` so `npm ci` failed. Next and React versions are unchanged.
  - Removed the nested-scroll `html, body { height: 100% }` setup and the scroll-to-top workaround it needed.

## Checklist results

| Area | Item | Status | Evidence |
|---|---|---|---|
| Applicability | Operator, market, audience identified | PASS | See Product context |
| Policies | Privacy policy for the site | PASS | `src/pages/privacy.js` |
| Policies | Policy reachable | PASS | Footer on every page; link under the quote form |
| Policies | Terms for the website | N/A | No accounts or online purchases; services are contracted per project |
| Policies | Business identification | NEEDS ATTENTION | Name, city and email are in the footer; postal address and phone are not (NA-1) |
| Pricing | Currency stated | PASS | "From CA$…" on home and pricing; CA$ budget ranges on the form |
| Pricing | Tax disclosure | LEGAL REVIEW | No tax line, by the owner's decision (LR-2) |
| Pricing | "Starting at" prices accurate | PASS | Framed as starting points with written quotes |
| Claims | No fake reviews or testimonials | PASS | Placeholder reviews and demo pages deleted |
| Claims | Portfolio claims accurate | PASS | Projects intro rewritten; the home page says "its own apps" and makes no client-work claim |
| Claims | No false status or urgency | PASS | The pulsing "Open for new projects" pill is gone; the hero opens with the plain line "Website design and development · Toronto" |
| Privacy | Collection notice at point of collection | PASS | `#form-notice` under submit, referenced by the form's `aria-describedby` |
| Privacy | Data minimisation | PASS | Phone and website are optional; no analytics |
| Privacy | Retention defined | PASS / LEGAL REVIEW | 24 months for quote requests; client records per tax law (LR-3) |
| Privacy | Rights and complaints | PASS | Email requests within 30 days; OPC link |
| Privacy | Cross-border | PASS | "Where it's stored" section |
| Privacy | Processor terms (Web3Forms, email) | NOT VERIFIED | Web3Forms storage and retention not confirmed (NV-1) |
| Privacy | Cookies / tracking | PASS | No cookies or analytics; Google Fonts removed. No banner needed |
| Email / CASL | No marketing without consent | PASS | The form says submissions aren't added to a mailing list |
| App policies | Operator named | PASS | QuestNest, DashMode, Hotwyre and Ultimate Watchlist now say "published by RezPoint Inc., Ontario, Canada" |
| App policies | Content audited | LEGAL REVIEW | Restyled only; content not re-audited (LR-4) |
| Children | Audience | N/A | Business audience |
| Payments / subscriptions / UGC / AI / app store | — | N/A | Not part of this site |
| IP | Fonts licensed | PASS | Rubik and Public Sans, SIL OFL |
| IP | Project logos | NOT VERIFIED | RezPoint's own app logos; assumed owned (NV-2) |
| Accessibility | Automated checks | PASS* | axe-core (WCAG 2.0, 2.1 and 2.2 A/AA plus best practice) at 1440px and 390px on `/`, `/projects`, `/pricing`, `/contact`, `/privacy` and two app policies. The only finding is the light-blue "Point" in the RezPoint logotype, which WCAG 1.4.3 exempts as part of a logo |
| Accessibility | Keyboard | PASS | Scripted: mobile menu opens, Escape closes and returns focus; filter chips expose `aria-pressed` |
| Accessibility | Reflow at 320px | PASS | No horizontal scroll on any page |
| Accessibility | Screen reader | NOT VERIFIED | Not run here (NV-3) |
| Security | HTTPS, no secrets in client | PASS | The Web3Forms key is a public access key by design |
| Security | Vulnerable dependencies | NEEDS ATTENTION | `npm audit --omit=dev`: 2 critical, 15 high, mostly in the build toolchain and `next` (NA-2, pre-existing) |

## Detailed findings (not PASS)

**NA-1. Business address and phone not shown**
- **Status:** NEEDS ATTENTION / LEGAL REVIEW
- **Priority:** Medium.
- **Action:** decide whether a business address or phone is needed for the services offered (Ontario consumer rules apply to consumer contracts; most clients here are businesses) and add it to the footer if so.

**NA-2. Known-vulnerable dependencies**
- **Status:** NEEDS ATTENTION
- **Priority:** High (pre-existing).
- **Evidence:** advisories in `next` (critical), `eslint-config-next` 14 (paired with Next 16), `postcss`, `sharp` and others.
- **Action:** upgrade `next`, align `eslint-config-next` with it, and move build tools to `devDependencies`, in a separate change.

**LR-1.** Confirm the privacy policy's description of the email provider and Web3Forms (name the email provider if you prefer).

**LR-2.** Prices show no tax line. Confirm GST/HST registration status; if registered, quotes and invoices must show HST.

**LR-3.** Confirm the 24-month retention for quote requests and the business-records period for clients (CRA generally requires six years).

**LR-4.** The app privacy policies weren't re-audited. QuestNest is a family app with children's use and Stripe wallet funding, and needs a dedicated review.

**Not verified:**
- **NV-1:** Web3Forms' storage and retention of submissions.
- **NV-2:** Ownership of the project logos.
- **NV-3:** Screen-reader pass.

## Scope and limitations

- Tested on a local production build. The live site wasn't reachable from the test environment.
- Form submission to Web3Forms wasn't exercised, because no access key was available here.
- Nothing here certifies legal compliance, security or accessibility.
