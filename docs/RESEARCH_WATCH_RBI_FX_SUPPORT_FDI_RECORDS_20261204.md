# Research Watch publication evidence — RBI FX customer support and historic FDI records

- **Research checked:** 4 December 2026
- **Announcement date:** 4 December 2026
- **Scheduled commencement:** 1 January 2027
- **Audience:** Indian residents and businesses handling foreign-exchange/cross-border queries; Indian companies that received FDI and may need historic FC-GPR acknowledgements.
- **Primary RBI source:** https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118
- **Official FIRMS portal:** https://firms.rbi.org.in/

## Editorial scope

The entry records RBI's new Foreign Exchange Department customer-interface channels from 1 January 2027: a 3:30 pm–4:30 pm working-day walk-in help desk at the Central Office and FED Regional Offices, dedicated FED email IDs, quarterly engagement with trade bodies, and a monthly one-hour virtual interface with the FED Central Office. Email IDs and virtual-meeting details were not yet published in the announcement and must be checked on RBI's website before use.

It also records the digitisation of physical FC-GPR filings from 1 June 2000 through 31 August 2018. From 1 January 2027, users may request the historical record/e-FIA online through their AD bank on FIRMS. This is not a guarantee that every record will be found or that any repatriation, dividend or sale-proceeds request is automatically approved.

RBI's separate proposal to extend the Account Aggregator framework to joint deposit accounts and legal-entity accounts remains draft-only; draft amendments and an effective date were not available in the announcement.

## Repository and deployment evidence

- **Initial pre-release main SHA:** `a390b038850f628e71a411961df0586ee6d5cdd8`
- **Rollback branch:** `backup/pre-rbi-fx-support-fdi-records-20261204-2019`
- **Content PR #249:** https://github.com/aqdas1820/credonomics-site/pull/249
- **Content merge commit:** `3c9cde541c6e8293307ee93ffac56476cc21c0cc`
- **Feed-order correction PR #250:** https://github.com/aqdas1820/credonomics-site/pull/250
- **Current main after content/feed correction:** `331c6c1452bc5844092b00ae4a0f3e05f1396a29`
- **Current-main rollback branch for this evidence note:** `backup/pre-rbi-fx-release-evidence-20261204-2019`
- **Preview deployment for feed-order correction:** `dpl_BJ67NMM5g7gL7zNi14wrnMf9Zqxw` — READY
- **Production deployment:** `dpl_5p92ZDn6oKYbXuxZn4mj6w5Yp3h7` — READY, deployed commit `331c6c1452bc5844092b00ae4a0f3e05f1396a29`
- **Production deployment URL:** https://vercel.com/aqdasshaikh1820-9566s-projects/credonomics-site/5p92ZDn6oKYbXuxZn4mj6w5Yp3h7

## Checks

- Unit tests: 177/177 passed across 29/29 test files.
- TypeScript: passed.
- Next.js production build: completed; 391 static pages generated.
- Search-index generation: 179 entries.
- IPO dashboard generation: 41 records.
- Existing non-blocking Autoprefixer and React Hook warnings remain unchanged.

## Public verification limitation

Vercel reports the production deployment READY and both custom domains assigned. The public homepage, Research Watch hub and December bulletin are accessible, but the fetched public hub/bulletin snapshots did not show this new RBI item after deployment. The direct article URL returned an Internal Error to the public verification service, and the sitemap endpoint was also inaccessible. Therefore this release is **merged and deployed READY, but public article visibility and sitemap discovery are not independently verified**. Do not describe the article as confirmed publicly live until a fresh public fetch shows the article and its feed links.

## Safeguards

No card-ranking formulas, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules were changed. No external messages or comments were sent.
