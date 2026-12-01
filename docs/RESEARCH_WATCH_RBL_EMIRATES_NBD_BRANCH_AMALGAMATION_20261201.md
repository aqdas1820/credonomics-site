# Research Watch release evidence — RBI revision to Emirates NBD India-branch amalgamation date

**Independent verification:** 1 December 2026  
**RBI announcement:** 30 November 2026  
**Original effective date:** 1 December 2026 (superseded)  
**Revised effective date:** 1 April 2027  
**Affected audience:** Customers of Emirates NBD Bank (P.J.S.C.)'s Indian branches  
**Pre-release main SHA:** 38b3d4406da2ceb98e9d0551330ef995e56e923d  
**Rollback branch:** backup/pre-rbl-emirates-date-20261201-2250  
**Feature branch:** research-watch/rbl-emirates-date-20261201-2250

## Additional verified finding — SGB 2021–22 Series II

RBI's 30 November 2026 press release sets the 1 December 2026 premature-redemption price for SGB 2021–22 Series II at ₹12,469 per unit. RBI's 21 August 2026 calendar lists the tranche as issued on 1 June 2021, with a request window from 31 October to 21 November 2026. That request window is closed. The price announcement does not reopen it and does not confirm an individual request, accepted units, payment-credit date or tax outcome.

Exact official sources:
1. RBI price notice (2026-2027/1606): https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64084
2. RBI SGB premature-redemption calendar, October 2026–March 2027, row 24: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416

## Editorial finding

RBI's 30 November 2026 press release states that, following a request received from the banks, the effective date of amalgamation of the Indian branches of Emirates NBD Bank (P.J.S.C.) with RBL Bank Limited has been revised from 1 December 2026 to 1 April 2027. RBI says all Indian branches of Emirates NBD Bank (P.J.S.C.) will function as branches of RBL Bank Limited from 1 April 2027.

The 16 October 2026 RBI approval had set 1 December 2026 as the original effective date. The later 30 November RBI release supersedes that date.

## Consumer scope and limits

- Applies to customers of Emirates NBD Bank (P.J.S.C.)'s Indian branches.
- Does not describe a merger of Emirates NBD's overseas operations into RBL Bank.
- Does not announce a migration for existing RBL Bank customers.
- The revised RBI release does not specify account-number, IFSC, cheque-book, card, digital-banking, standing-instruction, deposit/loan-contract, fee or service-channel changes.
- No customer-specific operational change or contractual consequence is inferred from the date revision.
- No reason for the banks' request is stated beyond the RBI's reference to a request received from the banks.

## Primary sources — exact official URLs

1. RBI revised effective-date press release, 30 November 2026 (2026-2027/1607): https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64085
2. RBI original amalgamation approval, 16 October 2026 (2026-2027/1342): https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63820
3. RBI-sanctioned Scheme of Amalgamation: https://rbidocs.rbi.org.in/rdocs/content/pdfs/Schemeofamalgamation16102026.pdf

## Website integration

The update is added as one data-driven item in `app/data/research-watch.ts`. Existing patterns automatically surface it in the article route, Research Watch hub, homepage, December bulletin, search index and sitemap. No new navigation item is required. No card or fund page is relevant. No card-ranking formula or reward valuation is changed.

## Release safety

- The rollback branch preserves the exact pre-release main SHA above.
- The feature branch is based on that exact main SHA.
- Payments, authentication, customer/financial records, infrastructure, secrets and paid resources are outside this change.
- No automation schedule or status is changed.
- No external messages or comments are sent.

## Validation and production evidence

The PR preview build and final production deployment identifiers, merged commit, public-route/source-link checks, unit-test result, TypeScript result and production build result are recorded in the merged PR's final release-verification section after deployment.
