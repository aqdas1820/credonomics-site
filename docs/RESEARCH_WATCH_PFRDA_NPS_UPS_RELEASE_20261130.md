# Research Watch release evidence — PFRDA NPS and UPS updates

**Checked:** 30 November 2026  
**Publication:** 30 November 2026  
**Status:** Published and production-verified

## Published guides

1. [UPS pensioners: PFRDA’s Jeewan Setu digital life-certificate facility](https://www.credonomics.in/research/watch/ups-jeewan-setu-digital-life-certificate-deadline-november-2026)
   - Circular: PFRDA/2026/54/SUP-CG-SG/02, announced 30 October 2026.
   - Action date: annual UPS Digital Life Certificate deadline stated as 30 November 2026.
   - Scope: UPS pensioners only. The guide records the app/Aadhaar/face-authentication steps and does not infer a late penalty, automatic suspension or restoration timeline.

2. [NPS from 1 December: PoP charges and scheme-display changes](https://www.credonomics.in/research/watch/nps-december-pop-charges-scheme-display-december-2026)
   - Fee implementation amendment: PFRDA/2026/53/REG-POP/09, announced 26 October 2026; implementation moved from 1 October to 1 December 2026.
   - Scheme naming/display amendment: PFRDA/2026/52/REG-PF/12, announced 2 November 2026; intermediaries must implement by 1 December 2026.
   - Scope and exceptions retained: PoP-onboarded versus eNPS-onboarded subscribers, dormant accounts, 4A Schemes, conditional ₹100 digital onboarding rate, additional taxes, and the pension-fund-owned platform exception.

3. [NPS Tier I for NRI seafarers: PFRDA accepts two alternate address proofs](https://www.credonomics.in/research/watch/pfrda-nps-nri-seafarer-kyc-address-proof-november-2026)
   - Circular: PFRDA/2026/55/REG-POP/10, announced and effective 13 November 2026.
   - Scope: NRI seafarer work profiles opening NPS Tier I accounts only. A qualifying employment contract or a CDC with a disembarkation record no older than six months may be used as Proof of Address; all other KYC requirements remain.

## Primary regulator documents

- UPS Jeewan Setu, 30 October 2026:  
  https://www.pfrda.org.in/documents/33652/311487/PFRDA%2BCircular%2Bdated%2B30102026%2B%2BOperationalisation%2Bof%2BUPS%2BJeewan%2BSetu%2BDigital%2BLife%2BCertificate%2BDLC%2Bfacility%2Bfor%2Bpensioners%2Bunder%2Bthe%2BUPS.pdf
- Revised PoP charge implementation date, 26 October 2026:  
  https://www.pfrda.org.in/documents/33652/154928/2026-53-REG-POP-09%2BE%2BSigned.pdf/53330251-20e8-846b-3e61-b6a9cbdaece0?download=true&t=1793018545971&version=1.0
- Base PoP charge schedule, 28 August 2026:  
  https://pfrda.org.in/documents/33652/154928/Charge%2Bstructure%2Bapplicable%2Bto%2BPoPs%2Bfor%2BAll%2BSchemes%2Bunder%2BNPS%2Band%2BNPS%2BLite.pdf
- NPS scheme naming/display amendment, 2 November 2026:  
  https://www.pfrda.org.in/documents/33652/154008/Amendment%2Bto%2Bthe%2BCircular%2Bon%2Bthe%2BStandardised%2BFramework%2Bfor%2BClassification%2Band%2BPresentation%2Bof%2BSchemes%2Bunder%2Bthe%2BNPS.pdf
- NRI seafarer KYC amendment, 13 November 2026:  
  https://www.pfrda.org.in/documents/33652/154928/Amendment%2Bto%2BCircular%2Bdated%2B02.12.2025%2Bregarding%2BKYC%2Brequirements%2Bfor%2BNRI%2Band%2BOCI%2Bsubscribers%2Bto%2BNPS.pdf
- PFRDA Active Circulars register:  
  https://www.pfrda.org.in/en/regulatory-framework/circulars/active-circulars

## Integration and public verification

The three records were added to `app/data/research-watch.ts`; `WATCH_CHECKED_AT` advanced to 30 November 2026. The existing data-driven components surfaced the guides on:

- https://www.credonomics.in/
- https://www.credonomics.in/research/watch
- https://www.credonomics.in/updates/2026-11

The production sitemap returned HTTP 200 and includes all three new article slugs. Production-domain fetches returned HTTP 200 for each article, the Research Watch hub, November bulletin, homepage and sitemap. Article HTML contains the relevant scope limitations and exact PFRDA source links.

The existing search-index generator reads `app/data/research-watch.ts`; `SiteSearch` imports the generated index. The production build generated 167 search entries. The navigation already contained the Research Watch and November bulletin links, so no duplicate navigation item was added. No card/fund page was relevant to these pension notices.

## GitHub and Vercel provenance

- Repository: `aqdas1820/credonomics-site`
- Content PR: [#225 — Publish verified PFRDA NPS and UPS pension updates](https://github.com/aqdas1820/credonomics-site/pull/225)
- Content merge commit: `cc93161e7df26468c31b36b020216daf104dfaae`
- Exact pre-release main SHA: `df9840b51e30b732d74f16e9d8f26d23362b7719`
- Rollback branch: `backup/pre-pfrda-nps-ups-updates-20261130-1624`
- Preview deployment: `dpl_CDS69yjB9vKnWR2fowHRgboN3Zoo` — READY
- Production deployment: `dpl_BiKeaepeDwFMq9ihJffPkDEm8Tt4` — READY
- Production deployment commit matches the content merge commit; aliases `www.credonomics.in` and `credonomics.in` were assigned.

## Validation

The existing preview and production build workflows completed:

- Unit tests: **177/177 passed** across 29 test files.
- TypeScript: **passed**.
- IPO dashboard generation: **41 records**.
- Search index generation: **167 entries**.
- Next.js production build: **completed**, with **376 static pages** generated.
- Vercel preview: **READY**.
- Vercel production: **READY**.
- Public pages: **HTTP 200** for all three articles, Research Watch hub, November bulletin, homepage and sitemap.
- Sitemap: **all three new slugs present**.
- Official PFRDA source links: verified against the regulator's active-circular register and original PDFs.

Existing non-blocking Autoprefixer/ESLint warnings appeared in unrelated styles/components; no test, TypeScript or build errors occurred.

## Scope safeguards

No card-ranking formulas, reward valuations, card/fund records, payments, authentication, customer/financial records, infrastructure, secrets or paid resources were changed. No external messages or comments were sent. Automation schedules were not changed. Previously unresolved Kotak, incomplete ICICI and inaccessible AMC documents remain on HOLD.
