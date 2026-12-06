# Research Watch: SGB 2021–22 Series VIII premature-redemption price

- Checked: 5 December 2026 (IST)
- RBI price announcement: 4 December 2026
- Premature-redemption date: 7 December 2026
- Tranche: SGB 2021–22 Series VIII, issue date 7 December 2021
- RBI price: ₹12,613 per unit
- Investor request window: 6–27 November 2026; closed before the price notice
- Decision: publish a tranche-specific price update; do not imply the request window has reopened.

## Verified facts

1. RBI Press Release 2026-2027/1649, dated 4 December 2026, fixes ₹12,613 per unit for premature redemption due 7 December 2026.
2. The price uses the simple average of IBJA-published closing prices for 999-purity gold on 2, 3 and 4 December 2026.
3. RBI's 21 August 2026 calendar identifies the tranche's 7 December 2021 issue date, 7 December 2026 premature-redemption date and 6–27 November request window.
4. The request window has closed. The 4 December price notice does not reopen it.
5. The notice does not confirm any holder's request acceptance, accepted unit count, payment-credit date or tax outcome.

## Primary sources

- RBI price notice (full text): https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64127
- RBI October 2026–March 2027 SGB premature-redemption calendar: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416
- Government of India SGB 2021–22 Series VIII issue notification: https://rbidocs.rbi.org.in/rdocs/content/pdfs/SGBN21102021.pdf

## Editorial safeguards

- Audience limited to holders of this exact tranche who submitted a request within the published window.
- ₹12,613 is not a current secondary-market quote or a price for another tranche.
- No fresh request process, payment date, tax outcome or redemption recommendation is inferred.
- No card rankings, reward valuations, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed.

## Repository preparation

- Repository: aqdas1820/credonomics-site
- Exact pre-change main SHA: 3b2765ea3164babbf97e734719c9202d00a03d44
- Rollback branch: backup/pre-sgb-series-viii-redemption-20261205-1126
- Feature branch: research-watch/sgb-series-viii-redemption-20261205
- Main app data: app/data/research-watch.ts
- Existing data-driven Research Watch article route and shared homepage, hub, December bulletin, search-index and sitemap patterns are retained.



## Merge, production deployment and public verification

- Pull request: https://github.com/aqdas1820/credonomics-site/pull/255
- PR merged: 6 December 2026 (IST), using squash merge after preview build and route verification.
- Main commit: 58b3e6153c701c747d2c870849c9cf3b00915c8e
- Exact pre-change main SHA: 3b2765ea3164babbf97e734719c9202d00a03d44
- Rollback reference: `backup/pre-sgb-series-viii-redemption-20261205-1126`
- Preview deployment: dpl_HZqnFETwErHRzTfcjwFVQk7GFaV2 — READY, built from PR head 9ed98876d9e38347aef29fb0ed9a3086ebaa86e8.
- Production deployment: dpl_8MEELHA9ixt49wzPwGrnghM6yziq — READY, deployed commit 58b3e6153c701c747d2c870849c9cf3b00915c8e.
- Build pipeline: `prebuild` ran `npm test`, `npm run typecheck`, IPO dashboard generation and search-index generation before `next build`.
- Unit tests: 29 test files passed. TypeScript command `tsc --noEmit --pretty false` ran as part of the successful production build. Next.js compilation, static generation and output deployment completed successfully; existing lint/Autoprefixer warnings were non-fatal.
- Production public checks: article route, Research Watch hub, December bulletin, homepage and sitemap each returned HTTP 200 through the deployment fetch. The article contains the ₹12,613 price, closed 6–27 November request window, affected-holder scope and limitations. The article URL is present in the production sitemap.
- Production article: https://www.credonomics.in/research/watch/sgb-2021-22-series-viii-premature-redemption-price-december-2026
- Hub: https://www.credonomics.in/research/watch
- December bulletin: https://www.credonomics.in/updates/2026-12
- Homepage: https://www.credonomics.in/
- Sitemap: https://www.credonomics.in/sitemap.xml
- Primary source links on the live article: RBI price notice https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64127 ; RBI redemption calendar https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416 ; Government of India issue notification linked by the RBI notice at https://rbidocs.rbi.org.in/rdocs/content/pdfs/SGBN21102021.pdf .
- RBI price notice and calendar were opened and verified against the published tranche, dates, price and closed request window. The Government of India issue-notification PDF is linked from the RBI notice; automated text extraction of that PDF was blocked by RBI's anti-bot page, so the PDF itself was not independently text-extracted.
- Public visibility is confirmed for the production article and shared surfaces as checked on 6 December 2026. No DNS, cache, infrastructure, project settings, payments, authentication, customer/financial records, secrets or paid resources were changed.
- No card ranking formula or reward valuation changed. Automation schedules were not modified; the separate daily 10 AM report remains untouched.
