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

Pending PR review, preview build, unit tests, TypeScript, production build, merge, production READY verification, deployed-commit match, public article/hub/homepage/bulletin/search/sitemap checks and official source-link verification. Final PR, merge commit and deployment identifiers will be appended to the release record after successful production verification.
