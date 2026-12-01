# Research Watch release evidence — RBL rent and utility card benefits

**Independent source check:** 2 December 2026  
**RBL FAQ effective date:** 1 December 2026  
**Official FAQ announcement/publication date:** Not stated in the document  
**Original article publication:** 26 November 2026  
**Affected audience:** RBL Bank credit-card holders whose transactions are reported under utility MCC 4900 or rental MCC 6513  
**Pre-release main SHA:** 7efd7e24d6da46e87851d816a7c22184d01a7834  
**Rollback branch:** backup/pre-rbl-rent-utility-benefits-20261202-0321  
**Feature branch:** research-watch/rbl-rent-utility-benefits-20261202  
**Review PR:** https://github.com/aqdas1820/credonomics-site/pull/236

## Editorial correction

The existing Research Watch article is updated rather than duplicated. The earlier article attributed the rent/utility fee change to the general MITC and said rewards/milestones were not established. On the 2 December recheck, the current linked general MITC and current Schedule of Charges (document code RBL-CC-SOC-V2-28-11-2026) did not reproduce the rent/utility-specific rows. RBL's official four-page Utility and Rental Benefits FAQ is therefore treated as the specific current issuer clarification. It explicitly confirms both the 1% fee discontinuation and the additional benefit eligibility. The earlier ₹50,000 utility-fee threshold is not carried forward because it is absent from the current FAQ, MITC and Schedule of Charges.

Effective 1 December 2026, RBL says purchases reported under Utility MCC 4900 and Rental MCC 6513 are eligible for:
- Reward Points/Cashback under the specific card's earn rate, limits, exclusions and terms;
- applicable milestone benefits;
- spend-based lounge-access eligibility; and
- membership-fee-waiver eligibility.

The FAQ states that the existing 1% transaction fee on rental MCC 6513 and utility MCC 4900 is discontinued from 1 December 2026. The current general MITC and 28 November Schedule of Charges do not reproduce the rent/utility-specific fee rows, so the FAQ is cited as the specific issuer source and no previous threshold or fee-calculation method is asserted.

## MCC, product and reversal limitations

- Utility benefits require the purchase to reach RBL as MCC 4900. The FAQ says this can include a direct utility merchant or an eligible Bills2Pay transaction.
- Rental benefits require MCC 6513.
- The acquiring bank assigns the MCC at merchant onboarding; the payment network passes it through. RBL processes the MCC received and does not assign or control it. A merchant/platform using another MCC does not qualify under these specific rules.
- Reward rates, limits, exclusions, milestone requirements, lounge thresholds and membership-fee-waiver thresholds vary by card. No universal rate or threshold is claimed.
- Spends across separate primary RBL cards cannot be combined for lounge-access or membership-fee-waiver eligibility; add-on-card spends combine with the linked primary card.
- A reversed/refunded purchase may cause related rewards/cashback or spend-based benefit progress to be adjusted under the card's terms. No individual refund eligibility or process is inferred.
- Third-party landlord, biller or payment-platform charges remain separate from RBL's discontinued 1% issuer fee.
- No card ranking, reward valuation or ranking formula is changed because full card-specific caps and valuations have not been normalized.

## Exact primary sources

1. RBL Bank, Utility and Rental Benefits FAQ (four-page PDF; effective 1 December 2026; no separate announcement date stated):  
   https://webassets.rbl.bank.in/document/credit-cards/faqs-rewards-reinstatement-1126.pdf
2. RBL Bank, current general Most Important Terms and Conditions for Credit Cards (57-page PDF; rechecked, but does not reproduce the rent/utility-specific rows):  
   https://webassets.rbl.bank.in/document/Credit%20Cards/RBL-MITC-final.pdf
3. RBL Bank, current Schedule of Charges, document code RBL-CC-SOC-V2-28-11-2026 (three-page PDF; rechecked, but does not reproduce the rent/utility-specific rows):  
   https://webassets.rbl.bank.in/document/Credit%20Cards/CardsScheduleCharges.pdf
4. RBL Bank, official Terms and Conditions page linking the credit-card MITC:  
   https://www.rbl.bank.in/terms-and-conditions
5. RBL Bank, official credit-card page linking the Most Important Terms and Conditions and Schedule of Charges:  
   https://www.rbl.bank.in/personal-banking/cards/credit-cards

## Website integration

The existing data-driven item in `app/data/research-watch.ts` is updated in place. Its existing article route, Research Watch hub, homepage feed, December bulletin, search-index and sitemap patterns are retained. No duplicate article, navigation entry or card/fund-page modification is required. Product-specific card ranking inputs remain unchanged.

## Release safety

- The rollback branch preserves the exact pre-release main SHA listed above.
- The feature branch was created from that exact SHA.
- Changes are limited to the Research Watch article data and this editorial release-evidence note.
- Payments, authentication, customer/financial records, infrastructure, secrets and paid resources are outside this change.
- Automation schedules and statuses are not changed.
- No external messages or comments are sent.

## Validation and deployment evidence

The PR's exact changed-file list, reviewed head SHA, preview build, unit-test result, TypeScript result and production build result must pass before merge. After merge, production READY state, deployed commit, public article/hub/bulletin/search/sitemap routes and official source links are to be verified. The merged PR and deployment record are the release audit trail.
