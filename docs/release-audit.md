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
| PASS | 19 |
| NEEDS ATTENTION | 4 |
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
- **Design:** the original design is kept, by the owner's choice (a redesign was tried, then reverted). The owner asked for these changes on the home and pricing pages:
  - The "Open for new projects" pill is removed from the home page.
  - "leads" in the headline uses the headline font in the brand blue, instead of purple cursive.
  - The fixed bottom bar listing services, and the glow line above it, are removed.
  - Pricing-card checkmarks use the same spacing as the "Included in every project" card.
- **Fonts:** Montserrat and League Spartan are self-hosted with `next/font`, so pages no longer contact Google Fonts. Headings stay in the system sans-serif, as they always rendered in production: the old Rubik `@import` was dropped by the CSS build, so Rubik never loaded.
- **Accessibility (no visual change):**
  - One `main` landmark on every page.
  - The contact form's status message is announced.
  - `aria-pressed` on the project filters.
  - Escape closes the mobile menu and returns focus.
  - A hidden heading fixes the projects page's heading order.
- **Layout:** the footer is one line, "© RezPoint Inc." on the left and "Privacy Policy" on the right. The home page fits on one screen with the footer on large screens (checked at 1280×800 up to 1920×1080).
- **Removed by the owner:** the "Prices are in Canadian dollars…" note on the pricing page and the Web3Forms notice under the quote form. Prices still show CA$, and the Privacy Policy covers the form (see NA-4).
- **Dependencies (security):**
  - `next` 16.0.10 → 16.5.0 clears the critical advisories.
  - `postcss` 8.4.23 → 8.5.34 and `sharp` 0.33.5 → 0.35.6.
  - Removed the unused `react-toggle-dark-mode`, which pulled in React Native's bundler and a vulnerable `image-size`.
  - Only the `eslint-config-next` 14 lint tooling still has advisories (NA-2).

## Checklist results

| Area | Item | Status | Evidence |
|---|---|---|---|
| Applicability | Operator, market, audience identified | PASS | See Product context |
| Policies | Privacy policy for the site | PASS | `src/pages/privacy.js` |
| Policies | Policy reachable | PASS | "Privacy Policy" in the footer on every page |
| Policies | Terms for the website | N/A | No accounts or online purchases; services are contracted per project |
| Policies | Business identification | NEEDS ATTENTION | "© RezPoint Inc." in the footer; city, province and email in the Privacy Policy. Postal address and phone are not shown (NA-1) |
| Pricing | Currency stated | PASS | "CA$1K / CA$3K / CA$5K" on the home page, "CA$1,000…" on pricing, and CA$ budget ranges on the form |
| Pricing | Tax disclosure | LEGAL REVIEW | No tax line, by the owner's decision (LR-2) |
| Pricing | "Starting at" prices accurate | PASS | Framed as starting points with written quotes |
| Claims | No fake reviews or testimonials | PASS | Placeholder reviews and demo pages deleted |
| Claims | Portfolio claims accurate | PASS | The projects intro now describes the actual list ("apps I've designed and built…") instead of "e-commerce storefronts" |
| Claims | No false status or urgency | PASS | The pulsing "Open for new projects" pill is removed from the home page |
| Privacy | Collection notice at point of collection | NEEDS ATTENTION | The owner removed the notice under the form. The Privacy Policy (footer) explains the form's purposes, Web3Forms and retention (NA-4) |
| Privacy | Data minimisation | PASS | Phone and website are optional; no analytics |
| Privacy | Retention defined | PASS / LEGAL REVIEW | 24 months for quote requests; client records per tax law (LR-3) |
| Privacy | Rights and complaints | PASS | Email requests within 30 days; OPC link |
| Privacy | Cross-border | PASS | "Where it's stored" section |
| Privacy | Processor terms (Web3Forms, email) | NOT VERIFIED | Web3Forms storage and retention not confirmed (NV-1) |
| Privacy | Cookies / tracking | PASS | No cookies or analytics; fonts self-hosted, so no Google requests. No banner needed |
| Email / CASL | No marketing without consent | PASS | No marketing email is sent; the Privacy Policy says form submissions aren't added to a mailing list |
| App policies | Operator named | PASS | QuestNest, DashMode, Hotwyre and Ultimate Watchlist now say "published by RezPoint Inc., Ontario, Canada" |
| App policies | Content audited | LEGAL REVIEW | Operator line and image alt text only; content not re-audited (LR-4) |
| Children | Audience | N/A | Business audience |
| Payments / subscriptions / UGC / AI / app store | — | N/A | Not part of this site |
| IP | Fonts licensed | PASS | Montserrat and League Spartan, SIL OFL |
| IP | Project logos | NOT VERIFIED | RezPoint's own app logos; assumed owned (NV-2) |
| Accessibility | Automated checks | NEEDS ATTENTION | axe-core (WCAG 2.0, 2.1 and 2.2 A/AA plus best practice) at 1440px and 390px on `/`, `/pricing`, `/contact`, `/privacy`, `/projects` and an app policy. The only rule left is `color-contrast`, from the original #0099ff blue on text, the "Starting at" pills and the white-on-blue buttons (NA-3, owner's design choice) |
| Accessibility | Keyboard | PASS | Escape closes the mobile menu and returns focus; filter chips expose `aria-pressed` |
| Accessibility | Reflow at 320px | PASS | No horizontal scroll on any page |
| Accessibility | Screen reader | NOT VERIFIED | Not run here (NV-3) |
| Security | HTTPS, no secrets in client | PASS | The Web3Forms key is a public access key by design |
| Security | Vulnerable dependencies | NEEDS ATTENTION | `npm audit --omit=dev`: 0 critical. The remaining 3 high and 1 moderate are all in the `eslint-config-next` 14 lint tooling, which isn't deployed (NA-2) |

## Detailed findings (not PASS)

**NA-1. Business address and phone not shown**
- **Status:** NEEDS ATTENTION / LEGAL REVIEW
- **Priority:** Medium.
- **Action:** decide whether a business address or phone is needed for the services offered (Ontario consumer rules apply to consumer contracts; most clients here are businesses) and add it to the footer if so.

**NA-3. Colour contrast below WCAG AA (owner's design choice)**
- **Status:** NEEDS ATTENTION
- **Priority:** Medium.
- **Evidence:**
  - #0099ff text on #f5f8ff is 2.8:1.
  - White on #0099ff buttons is 3.0:1.
  - The muted grey #7a8aab is about 3.3–3.5:1.
- **Context:** a redesign that fixed these was declined in favour of the original look.
- **Action (if reconsidered):** a slightly deeper blue for text and buttons only (for example #0077cc) and a darker muted grey. The logo can keep #0099ff.

**NA-2. Known-vulnerable dependencies**
- **Status:** NEEDS ATTENTION
- **Priority:** Low (was High).
- **Fixed in this branch:**
  - `next` 16.0.10 → 16.5.0: cache poisoning, draft-mode leaks and image optimizer issues (the critical advisories).
  - `postcss` 8.4.23 → 8.5.34.
  - `sharp` 0.33.5 → 0.35.6: the librsvg advisory.
  - Removed the unused `react-toggle-dark-mode`, which carried the vulnerable `image-size` through React Native's bundler.
- **Remaining:** `eslint-config-next` 14 and its `@next/eslint-plugin-next`, `glob` and `minimatch`. These are lint tooling only and aren't part of the deployed site.
- **Action:** move to `eslint-config-next` 16 with ESLint 9 (flat config), and move build tools to `devDependencies`.

**NA-4. No notice at the point of collection on the quote form (owner's choice)**
- **Status:** NEEDS ATTENTION / LEGAL REVIEW
- **Priority:** Low.
- **Context:** PIPEDA expects the purposes to be identified at or before collection. The owner removed the short notice under the form. The Privacy Policy, linked from the footer on every page, covers the form, Web3Forms, retention and rights.
- **Action (optional):** a one-line "See our Privacy Policy" link near the Submit button would meet this with minimal text.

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
