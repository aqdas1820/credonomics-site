# Research Watch release evidence — RBI Nasik Jilha Mahila Vikas Sahakari Bank directions extension

**Independent source check:** 2 December 2026, 18:34 IST  
**RBI announcement date:** 2 December 2026  
**Existing directive:** dated 8 December 2025; effective from close of business on 9 December 2025  
**Further extension:** close of business on 9 December 2026 through close of business on 9 March 2027, subject to review  
**Affected audience:** Depositors and account holders of Nasik Jilha Mahila Vikas Sahakari Bank Ltd., Nasik  
**Pre-release main SHA:** 590c3b5b77b880b31fdc54383e68028d959a4cab  
**Rollback branch:** backup/pre-rbi-nasik-bank-extension-20261202-1834  
**Feature branch:** research-watch/rbi-nasik-bank-extension-20261202-1834

## Editorial finding

RBI Press Release 2026-2027/1623 dated 2 December 2026 extends the existing Section 35A read with Section 56 directions on Nasik Jilha Mahila Vikas Sahakari Bank Ltd., Nasik, by a further three months. The extension runs from close of business on 9 December 2026 to close of business on 9 March 2027, subject to review. The release says all other terms and conditions remain unchanged and expressly cautions that the extension should not be read as RBI being satisfied with the bank's financial position.

The article explains the existing ₹35,000 total-depositor withdrawal cap from the original 9 December 2025 RBI notice. It is not described as a per-account allowance. The original notice also records operating restrictions, the limited banking-licence clarification and the DICGC statement.

## DICGC scope and limitations

The original RBI notice says eligible depositors are entitled to a DICGC claim up to ₹5 lakh in the same capacity and same right, based on willingness and due verification. DICGC's current FAQ confirms the ₹5 lakh maximum includes principal and interest, accounts in the same right/capacity across all branches are clubbed, and loans/dues are set off. The Information Booklet additionally advises depositors of banks under All Inclusive Directions to contact bank officials for the current willingness form, alternate bank details, required documents and bank-specific cut-off date.

The 2 December extension does not announce a new DICGC deadline, individual claim acceptance, payment date or reopened claim window. No such outcome is inferred.

## Exact primary sources

1. RBI Press Release 2026-2027/1623, 2 December 2026 — extension through 9 March 2027, subject to review:  
   https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64101
2. RBI Press Release 2025-2026/1669, 9 December 2025 — original directions, ₹35,000 total-depositor withdrawal cap, operating restrictions, DICGC statement and licence clarification:  
   https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61785
3. DICGC current FAQs — ₹5 lakh maximum including principal and interest, same-right/same-capacity aggregation across branches and loan set-off:  
   https://www.dicgc.org.in/FAQs
4. DICGC current Guide to Deposit Insurance — covered deposit types, exclusions and aggregation examples:  
   https://www.dicgc.org.in/guide-to-deposit-insurance
5. DICGC Information Booklet — willingness guidance for banks under All Inclusive Directions:  
   https://www.dicgc.org.in/sites/default/files/2025-02/dicgc-information-booklet.pdf

## Website integration

The new item is added to the existing `app/data/research-watch.ts` collection. That shared dataset feeds:
- the static article route at `/research/watch/[slug]`;
- the Research Watch listing and homepage Research Watch brief;
- the December 2026 bulletin;
- `scripts/generate-search-index.mjs`; and
- `app/sitemap.ts`.

No duplicate article, navigation entry, card/fund-page modification, card-ranking formula or reward valuation change is required. The item is specific to one co-operative bank.

## Scope safeguards

Only the Research Watch editorial dataset and this release-evidence note are changed. Payments, authentication, customer/financial records, infrastructure, secrets and paid resources are outside this change. Automation schedules and statuses are not changed. No external messages or comments are sent.

## Validation and deployment evidence

- **PR:** [#237 — Research Watch: RBI extends Nasik Jilha Mahila Vikas Bank directions](https://github.com/aqdas1820/credonomics-site/pull/237), merged by squash.
- **Merge / production commit:** `fba522b0995caf77d7a40d0a10d270769ce7671c`.
- **Preview deployment:** `dpl_7qkKYA6fkynVEYMiFW2qBDbD4bdT` — READY for reviewed head `7a0a492424a035b6e585a6821916799d51447179`.
- **Production deployment:** `dpl_6Z888Je7m47PCgNboYnYamjSwGAf` — READY; Vercel reports deployed commit `fba522b0995caf77d7a40d0a10d270769ce7671c`.
- **Production aliases:** Vercel confirms `www.credonomics.in` and `credonomics.in` are assigned to the production deployment; the apex redirects to `www` with HTTP 308.
- **Tests:** 29 test files and 177 tests passed.
- **TypeScript:** `npm run typecheck` completed successfully; the build continued to both generators.
- **Data generation:** 41 automated IPO dashboard records and 173 CredoNomics search entries generated.
- **Production build:** Next.js build completed; 384 static pages generated, including `/research/watch/rbi-extends-nasik-jilha-mahila-vikas-bank-directions-march-2027`, the Research Watch hub and December bulletin.
- **Build warnings:** Existing Autoprefixer mixed-support, Next.js `<img>` optimization and React Hook dependency warnings remain non-blocking; no build error was reported.
- **Official-source checks:** Current RBI extension notice, original RBI directions and DICGC current FAQ/guide were independently opened and checked on 2 December 2026.

### Public-page verification limitation

The public web-fetch layer returned an internal error for the new article route, search endpoint and sitemap. Its fetches of the homepage, Research Watch hub and December bulletin returned a stale 1 December snapshot without the new Nasik entry, despite Vercel confirming the custom aliases are assigned to the READY production deployment and the production build containing the new static route. The public fetch layer did not expose origin request logs for these page fetches. Therefore, page-level public rendering and search/sitemap discovery are **not independently confirmed** in this run. No DNS, cache, infrastructure or protection settings were changed. Do not describe the page as independently public-verified until a fresh origin-level fetch confirms it.

- **Pre-release main SHA:** `fba522b0995caf77d7a40d0a10d270769ce7671c`.
- **Rollback branch for content release:** `backup/pre-rbi-nasik-bank-extension-20261202-1834`.
- **Rollback branch for this evidence-only follow-up:** `backup/pre-rbi-nasik-release-evidence-20261202-1849`.
- **Evidence follow-up branch:** `docs/research-watch-nasik-release-evidence-20261202-1849`.

The release is recorded as a READY Vercel production deployment, with public-page verification caveat retained above.
