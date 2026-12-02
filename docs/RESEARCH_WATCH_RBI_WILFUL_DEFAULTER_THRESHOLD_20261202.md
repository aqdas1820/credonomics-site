# Research Watch release evidence — RBI draft wilful-defaulter threshold proposal

**Independent source check:** 2 December 2026, 23:26 IST  
**RBI announcement date:** 2 December 2026  
**Public-feedback deadline:** 28 December 2026  
**Proposed effective date:** 1 April 2027, only if finalised as proposed  
**Affected audience:** Borrowers and guarantors with commercial-bank credit facilities, particularly outstanding amounts of ₹25–50 lakh; commercial-bank stakeholders  
**Pre-release main SHA:** 8e99a9e5d8bfe345967b68571d54b4d3fea2ef81  
**Rollback branch:** backup/pre-wilful-defaulter-draft-20261202-2326  
**Feature branch:** research-watch/rbi-wilful-defaulter-threshold-draft-20261202-2326

## Editorial finding

RBI Press Release 2026-2027/1629 dated 2 December 2026 announces a draft Reserve Bank of India (Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters) Directions, 2026 for public comments. The existing commercial-bank Directions use a ₹25 lakh outstanding-amount threshold for wilful-defaulter classification and review. The draft proposes raising the threshold to ₹50 lakh prospectively from 1 April 2027, if finalised. Comments are due by 28 December 2026.

This is a draft, not an operative rule change. The article therefore labels the implementation date unconfirmed and does not apply the proposed threshold to current cases.

## Current-rule and exception reconciliation

The current 2025 Directions define wilful default as a payment/repayment default accompanied by one or more specified features, including capacity to pay but failure to pay, diversion or siphoning of funds, disposal of secured assets without lender approval, and specified guarantor conduct. The Directions require the borrower’s track record to be considered and say classification must not be based on isolated transactions or incidents.

The existing process generally uses an Identification Committee and a Review Committee, with show-cause notice, written representation and personal-hearing opportunity. The 2025 Directions permit non-foreign banks to use alternate committee compositions for lower-value facilities below a bank-policy threshold; this is not a blanket removal of the two-stage process. The current Directions also say the in-house proceeding does not confer a right to lawyer representation. For company borrowers/guarantors, promoters and directors are subject to specific tests; non-whole-time, independent and nominee directors are not automatically classified unless the stated consent/connivance or awareness-and-failure-to-object conditions are established. RBI’s 2 December draft press release proposes a one-stage Competent Authority under a Board-approved policy, with natural-justice safeguards, and a Special Committee of the Board to review material cases. The press release does not summarise how every detailed exception or safeguard will be worded in the final text.

RBI states that the current draft is for commercial banks. It says final directions for other regulated-entity categories will be issued separately after feedback. The article does not extend the proposed threshold to NBFCs, co-operative banks or other categories. It does not confuse wilful-default classification with ordinary missed payments, general NPA recognition, a loan waiver, write-off, amnesty or automatic deletion of a credit-information entry.

The current Directions separately define a large defaulter at ₹1 crore and above in specified cases. The RBI press release describes the proposed ₹25 lakh to ₹50 lakh change specifically for wilful-defaulter classification/reporting; it does not announce a revision to that separate large-defaulter figure. The article does not infer any unannounced change.

## Exact primary sources

1. RBI Press Release 2026-2027/1629, 2 December 2026 — proposal, proposed threshold, process changes, consultation deadline and entity scope:  
   https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64107
2. RBI draft Reserve Bank of India (Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters) Directions, 2026:  
   https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5238
3. Current RBI Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters Directions, 2025 — existing ₹25 lakh threshold, definition, scope and current process:  
   https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13144
4. RBI Connect 2 Regulate — official consultation platform:  
   https://www.rbi.org.in/scripts/Bs_Connect2Regulate.aspx

## Website integration

The new item is added to the existing `app/data/research-watch.ts` collection. The shared dataset feeds the static article route, Research Watch hub, homepage Research Watch brief, December 2026 bulletin, generated search index and sitemap.

No separate navigation entry, card/fund-page change, card-ranking formula, reward valuation or financial calculation is required. No other finding with an incomplete primary document was promoted.

## Other findings held

- RBI’s 2 December draft amendments for NBFC and HFC public-deposit directions: official consultation notices are visible, but the linked draft PDFs could not be independently retrieved in this check. Keep details on HOLD.
- RBI Annual Report of Ombudsman Scheme 2025-26: the official release and publication listing are visible, but the report PDF contents were not independently retrieved here. Do not publish unverified complaint statistics.
- SEBI foreign-securities caution: no matching primary SEBI notice was retrieved; keep on HOLD.

## Scope safeguards

Only the Research Watch editorial dataset and this release-evidence note are changed. Payments, authentication, customer/financial records, infrastructure, secrets and paid resources remain outside this change. Automation schedules and statuses are not changed. No external messages or comments are sent.

## Validation and deployment evidence

Pending PR review, preview build, unit tests, TypeScript, production build, merge, production READY verification, deployed-commit match, public article/hub/homepage/bulletin/search/sitemap checks and official source-link verification. Final PR, merge commit and deployment identifiers will be appended after successful production verification.
