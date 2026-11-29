# CredoNomics Research Watch — RBI white-label ATM customer-protection clarification

## Editorial decision

Update the existing RBI card/ATM guide in place. This is a material clarification from the third RBI Direction issued with the 27 November card and ATM/PoS Directions; it is not a duplicate article. The current guide already linked the White Label ATM Operators Directions but did not explain the consumer-facing effect of paragraphs 12–14 and 33–34. The correction adds the free-transaction counting rule, prohibition on direct WLA-operator customer fees, and failed-transaction complaint responsibility.

## Dates and affected audience

- Original article publication date: 27 November 2026.
- RBI announcement / issue date: 27 November 2026.
- Effective date: 27 November 2026; the WLA Direction states it is effective immediately.
- Independent full-text check: 29 November 2026.
- Correction check date: 29 November 2026.
- Affected audience: savings-bank account holders using authorised white-label ATMs; debit/prepaid-card holders using WLAs; and customers who need to complain about failed WLA transactions.

## Verified consumer provisions

1. The White Label ATM Operators Directions, 2026 (RBI/DPSS/2026-27/479) apply to authorised WLA operators and are effective immediately.
2. Paragraph 12 says the monthly free-transaction count applicable to customers using other-bank ATMs includes transactions at WLAs.
3. Paragraphs 13–14 permit the WLA operator to receive fees from banks for use of ATM resources but prohibit it from charging the bank customer directly for using the WLA. The customer’s issuing bank may still apply its normal post-free-count charge policy; the separate ATM/PoS Direction caps charges beyond the mandated free count at ₹23 per transaction plus applicable taxes.
4. Paragraph 33 places primary responsibility for redressing failed-WLA-transaction complaints with the issuing bank. The sponsor bank must support it, and the WLAO must provide relevant records.
5. Paragraph 34 applies the existing RBI turnaround-time and compensation directions for failed bank-ATM transactions to WLAs. The WLA Direction does not prescribe a new compensation amount or separate TAT.
6. Paragraphs 25–26 permit optional interoperable card-less cash withdrawal (ICCW), including UPI-authorised transactions, subject to existing interchange/customer-charge instructions and regular on-us/off-us ATM withdrawal limits. This facility is not guaranteed at every WLA.

## Practical customer actions

- Count WLA visits within the other-bank ATM free-transaction allowance.
- Do not accept a separate direct customer-use fee imposed by the WLA operator; distinguish this from a bank charge that may apply after the free count is exhausted.
- For a failed WLA transaction, complain to the issuing bank and retain the ATM ID, date/time, amount and transaction reference.
- Use the existing RBI failed-ATM TAT/compensation framework; do not infer a new fixed compensation amount.

## Scope and limitations

- The WLA operator’s prohibition on direct customer charges does not eliminate the issuing bank’s normal post-free-count customer charge.
- The ₹23 plus taxes ceiling is taken from the separate ATM/PoS Direction and applies to charges beyond the mandated free count; credit-card cash advances and overseas ATM withdrawals have separate treatment.
- The existing failed-ATM TAT and compensation framework continues; no new timeline, compensation amount, guaranteed outcome or customer-specific entitlement is inferred.
- Optional ICCW availability depends on the operator; it is not available at every WLA.
- No ranking formula, card fee model, reward valuation, payments, authentication, customer/financial records, infrastructure, secrets or paid resource is changed.

## Exact official primary sources

1. RBI White Label ATM Operators Directions, 2026 (RBI/DPSS/2026-27/479), paragraphs 12–14, 25–26 and 33–34:
   https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13762
2. RBI notification page for the White Label ATM Operators Directions:
   https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13762&Mode=0
3. RBI Cash Withdrawal Transactions through ATMs and PoS Directions, 2026 (RBI/DPSS/2026-27/478), commencement and ₹23 customer-charge ceiling:
   https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13761
4. RBI Digital Payments – Card-based Transaction Directions, 2026 (RBI/DPSS/2026-27/477):
   https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13760

## Existing data-driven website pattern

The correction changes only the existing `rbi-card-atm-directions-november-2026` record in `app/data/research-watch.ts`. Its existing slug is preserved. The shared Research Watch hub, homepage, November bulletin, article metadata and card/fund-page placements (where relevant) consume this record. The current search-index generator reads Research Watch data, and `app/sitemap.ts` enumerates the existing slug. No navigation edit or separate card-page edit is required.

## Git baseline and rollback

- Exact pre-edit main SHA: `bbcc751923733a4289b2096c90c98167de0a43ad`.
- Feature branch: `research-watch/rbi-wla-customer-protection-20261129-1021`.
- Rollback branch created at the exact pre-edit SHA: `backup/pre-rbi-wla-customer-protection-20261129-1021`.
- Research Watch data file blob SHA before edit: `4e3ada1a437230d6fe9d5f38028c24c2883f4b61`.
- Content commit SHA: `d821810ed0f9c3bf1b0cf71efc121dc599ddbf02`.

## Pre-edit public inspection

On 29 November 2026, the existing Research Watch hub, November bulletin, homepage and RBI article were opened. The RBI article and the three shared surfaces were accessible and already showed the 29 November correction to the two card/ATM Directions. The article linked the WLA Direction but omitted the consumer-specific paragraphs above. The exact RBI WLA Direction and its notification page were accessible. The public search and sitemap endpoints returned Internal Error in the web reader; this is recorded as a reader-access limitation, not proof that the site endpoints themselves are broken.

## Preview and production evidence

- Content PR: [#223](https://github.com/aqdas1820/credonomics-site/pull/223), merged after reviewing exact head `6dbfc341c209d0d984a574a18ad1e287cd701fff`.
- Content merge commit: `0f58e1aa15ebc9062abb778cefa566b266ec3019`; the merge commit's parent is the exact pre-edit main SHA `bbcc751923733a4289b2096c90c98167de0a43ad`.
- Preview deployment: `dpl_HMkjGQq4E68kyunf43XmpBD5k4PG`, state READY, preview commit `6dbfc341c209d0d984a574a18ad1e287cd701fff`.
- Preview build: 177/177 unit tests passed across 29/29 files; TypeScript passed; search-index generation produced 167 entries; IPO dashboard generation produced 41 records; Next.js production build completed and 373 static pages were generated.
- Production deployment: `dpl_AKXCahdtNMDUkS6CUgGLctW3exCh`, state READY, target production, deployed commit `0f58e1aa15ebc9062abb778cefa566b266ec3019` matching current main at content-release time. Vercel assigned both `credonomics.in` and `www.credonomics.in`; GitHub Vercel status is success.
- Build emitted existing non-blocking Autoprefixer mixed-support warnings, React Hook dependency warnings, `<img>` optimisation warnings and the existing edge-runtime/static-generation warning. No warning was promoted to a release blocker.

## Post-deployment public verification

Checked after the production deployment was READY on 29 November 2026:

- The canonical RBI article route returned the previous HTML snapshot: its old two-Direction title/summary and old audience/facts remained visible; the new WLA paragraphs were not present in the fetched public response.
- The Research Watch hub and November bulletin also returned the earlier two-Direction title/summary.
- The homepage was accessible, but its public snapshot did not establish that the WLA clarification had propagated.
- The public search URL and sitemap URL returned Internal Error in the web reader. Cache-busting query variants and Vercel deployment-specific preview URLs were not accessible through that reader.
- The official RBI WLA Direction link itself was accessible and its full text was checked. The production deployment's Git commit and READY status are verified, but public content propagation is **not** confirmed by the available external page reader.

This is a public-delivery verification limitation, not evidence that the source document or build failed. No DNS, CDN/cache purge, middleware, routing, project configuration or infrastructure change was attempted. Do not describe the WLA correction as publicly live-confirmed until a fresh public response shows the new title, WLA paragraphs and source links.

## Final safeguards

- No card/fund ranking formula, rewards valuation, card fee model or refund rule changed.
- No payments, authentication, customer/financial records, infrastructure, secrets or paid resources were changed.
- No automation schedules were changed and no external messages/comments were sent.
- Exact pre-content rollback branch remains `backup/pre-rbi-wla-customer-protection-20261129-1021`, pointing to `bbcc751923733a4289b2096c90c98167de0a43ad`.
- Evidence-only branch created from post-content main: `research-watch/rbi-wla-release-evidence-20261129-1050`.
- Evidence-only rollback branch created at post-content main: `backup/pre-rbi-wla-evidence-20261129-1050`.

