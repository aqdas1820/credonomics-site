# Research Watch correction record — Amex November source reconciliation

- Independent recheck: 4 December 2026
- Original issuer update effective date: 15 November 2026
- Audience: Amex India cardholders; late-fee change applies only to the four credit cards named by Amex, not charge cards.
- Primary source: https://www.americanexpress.com/en-in/support/digital/consumer-experience-updates/
- Membership Rewards T&Cs: https://www.americanexpress.com/content/dam/amex/in/benefits/Membership_Rewards_Terms_Others.pdf
- Current generic MITC: https://www.americanexpress.com/content/dam/amex/in/legal/mitc/Lending_MITC_English.pdf
- Credit-balance FAQ: https://www.americanexpress.com/in/customer-service/faq.payments-statements-and-balance.claim-a-refund-of-the-credit-balance.html

## Material correction
Amex's official experience-update page confirms a 14-to-30-day ATM cash-withdrawal limit period and INR display from 15 November, but does not publish the revised numeric limit. The generic MITC currently linked on 4 December says updated 31 March 2026 and still shows the prior USD 333 / 14-day limit and ₹500–₹1,000 late-fee table. The revised cash amount is therefore HOLD; the prior ₹35,000 figure has been removed.

The official experience-update page states ₹500–₹1,250 late-fee bands based on Total Amount Due for four named credit cards only; charge cards are excluded. Eligible refund/reversal adjustment is credit-card-only and does not define which credits qualify. No blanket refund entitlement or processing timeline is inferred. Membership Rewards T&Cs confirm posting-date milestones and separate Basic-card balances.

## GitHub and rollback
- Pre-release main SHA: 50ce3f126ab4fb6458386dbc1169e998c33802a7
- Rollback branch: backup/pre-amex-november-source-reconciliation-20261204-0023
- Rollback SHA: 50ce3f126ab4fb6458386dbc1169e998c33802a7
- Content PR: https://github.com/aqdas1820/credonomics-site/pull/246
- Content merge commit: 19de2540a58d31cc466b7e8e495bc8f1e232574d
- Feature branch: research-watch/amex-november-source-reconciliation-20261204-0023

## Engineering verification
- Initial preview build failed once with TS1117 because the first edit accidentally duplicated the `additionalSources` property. The duplicate field was removed and the source entry merged into the existing list; no code outside the editorial dataset was changed.
- Final corrected preview build: READY at deployment `dpl_6uuXDBGtrDUeB5kfdka1MumAYXAr`, commit `8e17af500550da1b2e40324e2e374de04f8b69c9`.
- Unit tests: 177 passed across 29 test files.
- TypeScript: `tsc --noEmit --pretty false` completed successfully.
- Search-index generation: 175 entries.
- IPO dashboard generation: 41 records.
- Static-page generation: 387 pages.
- Next.js production build: completed successfully. Existing Autoprefixer, React Hooks, image and edge-runtime warnings were non-blocking.
- Production deployment: READY.
- Deployment ID: `dpl_HeRtVjmXFtZ2CuzBX6YSRU2cDqoj`.
- Deployed commit: `19de2540a58d31cc466b7e8e495bc8f1e232574d`.
- Custom domains `www.credonomics.in` and `credonomics.in` are assigned to the deployment.

## Public verification limitation
Post-deployment web fetches for the Amex article, RBI FX article, Research Watch hub, December bulletin, homepage and sitemap all returned Internal Error. The Vercel deployment is READY and the custom domains are assigned, but page-level public rendering, article content visibility and sitemap discovery could not be independently verified in this run. Do not treat deployment readiness or alias assignment alone as proof that every public route is reachable.

## Safeguards
No ranking formulas, payment flows, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. No external messages or comments sent.
