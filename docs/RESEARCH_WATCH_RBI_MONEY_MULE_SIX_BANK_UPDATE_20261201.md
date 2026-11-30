# Research Watch correction evidence — RBI money-mule debit-hold SOP across six bank categories

**Independent recheck:** 1 December 2026  
**RBI announcement:** 27 November 2026  
**Default commencement:** 1 July 2027, or an earlier date chosen by the relevant bank  
**Pre-release main SHA:** cc2b6eaed1d0366e1223835f7a50ca5753301cee  
**Rollback reference:** backup/pre-rbi-money-mule-six-bank-20261201-0253  
**Feature branch:** research-watch/rbi-money-mule-six-bank-20261201-0253

## Editorial decision

Update the existing article in place; do not create a duplicate route.

The 28 November 2026 article correctly limited detailed procedural claims to four bank categories because the Small Finance Bank and Urban Co-operative Bank notification bodies were not extractable in that check. On 1 December, the complete official RBI notification pages for those two categories became readable and were independently checked. Their customer-facing SOP provisions are materially parallel to the four directions already checked. The earlier four-category limitation is therefore superseded as of this recheck.

## Affected audience

Customers of:
- Commercial Banks
- Small Finance Banks
- Payment Banks
- Local Area Banks
- Regional Rural Banks
- Urban Co-operative Banks

This is a future bank procedure. It does not mean any particular account is flagged, and not every suspicious transaction automatically qualifies for a debit hold.

## Verified final provisions

1. **High-suspicion threshold and scope:** Banks must use objective parameters while seeking to avoid false identification of genuine transactions/accounts. A bank may place a debit hold on the suspected transaction amount or the account. Its internal policy must require a high degree of suspicion and appropriately higher-level approval; mechanical account-level holds must be avoided.
2. **Customer notice:** After a hold, the bank must notify the account holder promptly through digital mode where mobile/email is on record, or otherwise by the end of the next working day. The notice must state reasons, removal process and the concerned officer's contact details.
3. **Customer explanation:** The notice seeks an explanation/justification and documents, if any, within seven calendar days from the date of the debit hold.
4. **Bank decision:** The bank must decide promptly and no later than seven calendar days after receiving the explanation: remove the hold if satisfied, or continue it and report to the jurisdictional police authority with reasons. If no explanation arrives within seven calendar days after notifying the customer, the bank continues the hold and reports it with reasons.
5. **Police reference and day-31 review:** After referral, the bank conducts enhanced due diligence. If no legally issued direction specifically requiring continuation is received within 30 calendar days of the reference, the bank must remove the hold on day 31 only if it is satisfied with the enhanced due diligence. Otherwise the hold may continue; this is not an unconditional 31-day maximum.
6. **Grievance redressal:** Banks must designate nodal officers at appropriate levels, publish their contact details on their websites and at branches, acknowledge complaints on receipt and resolve them within 30 calendar days. Banks must maintain an MIS to log, track and monitor complaints.
7. **Record retention:** Banks must retain specified debit-hold information for five years, including the amount/account, hold and release dates, reasons and correspondence with the account holder and jurisdictional police authority.
8. **Pre-existing holds:** The final directions permit banks to review holds placed before the SOP and apply its provisions suitably. They do not promise automatic release of existing restrictions.

The SOP paragraph is numbered 68 in the Commercial Bank and Small Finance Bank directions, and 67 in the Payment Bank, Local Area Bank, Regional Rural Bank and Urban Co-operative Bank directions. The record-retention paragraph numbering also differs.

## Draft-versus-final reconciliation

The September 2026 draft's ₹1,000 suspected-transaction threshold, 20-day explanation period, 60-day maximum hold and proposed 1 April 2027 start are not presented as final terms. The final default start is 1 July 2027, with earlier implementation permitted at a bank's discretion.

## Primary sources — exact official URLs

- RBI press release 2026-2027/1584, 27 November 2026: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64062
- RBI Amendment Directions index: https://www.rbi.org.in/Scripts/Fs_AmendmentDirections.aspx
- Commercial Banks KYC Second Amendment Directions (RBI/2026-27/311): https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13763&Mode=0
- Small Finance Banks KYC Second Amendment Directions (RBI/2026-27/312): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13764&Mode=0
- Payment Banks KYC Amendment Directions (RBI/2026-27/316): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13768&Mode=0
- Local Area Banks KYC Second Amendment Directions (RBI/2026-27/313): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13765&Mode=0
- Regional Rural Banks KYC Second Amendment Directions (RBI/2026-27/314): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13766&Mode=0
- Urban Co-operative Banks KYC Second Amendment Directions (RBI/2026-27/315): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13767&Mode=0
- RBI 11 September 2026 draft, historical comparison only: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5170

## Website integration

- Existing slug retained: `rbi-final-money-mule-debit-hold-sop-july-2027`.
- Existing article route retained: https://www.credonomics.in/research/watch/rbi-final-money-mule-debit-hold-sop-july-2027
- The existing data-driven record in `app/data/research-watch.ts` is updated with `checkedAt: 2026-12-01`; original `publishedAt: 2026-11-28` is preserved.
- The shared Research Watch data feeds the homepage, Research Watch hub, article route, monthly bulletin, search-index generation and sitemap.
- Because the item retains its November publication date and has a 1 December check date, it remains in the November archive and is also included in the December bulletin through the existing `checkedAt` filter.
- No new route is required, so the existing canonical article URL and sitemap route are preserved.
- No card/fund detail page is relevant. No card-ranking formula, reward valuation or investment-return assumption is changed.

## GitHub and Vercel release

- Content PR: [#230](https://github.com/aqdas1820/credonomics-site/pull/230), merged after reviewing head `1063ac2ef31cbba09de7f526f0a12e7680720bd9`.
- Content merge commit: `dcaf0be2092d024cf43c507c9d433950a660d1bd`.
- Preview deployment: `dpl_3cat99PQfWdoukf5gdFf6w8u3SDM`, READY for the reviewed PR head.
- Production deployment: `dpl_GuNfniXJmGD9qdu5jM9HcL8vzGRf`, READY.
- Production deployment's Git commit matches main at the content-release commit: `dcaf0be2092d024cf43c507c9d433950a660d1bd`.
- Production aliases assigned: `www.credonomics.in` and `credonomics.in`.
- Exact pre-release main SHA preserved at `backup/pre-rbi-money-mule-six-bank-20261201-0253`: `cc2b6eaed1d0366e1223835f7a50ca5753301cee`.
- Feature branch: `research-watch/rbi-money-mule-six-bank-20261201-0253`.

## Public verification

All checks below were fetched from the production custom domain through the deployed Vercel project; each returned HTTP 200:

- [Updated article](https://www.credonomics.in/research/watch/rbi-final-money-mule-debit-hold-sop-july-2027)
- [Research Watch hub](https://www.credonomics.in/research/watch)
- [December 2026 bulletin](https://www.credonomics.in/updates/2026-12)
- [November 2026 bulletin](https://www.credonomics.in/updates/2026-11)
- [Homepage](https://www.credonomics.in/)
- [Search results for “money mule”](https://www.credonomics.in/search?q=money%20mule)
- [Sitemap](https://www.credonomics.in/sitemap.xml)

The updated title, six-bank scope, 1 December check date and corrected seven-day/day-31 summary are visible in the article and Research Watch hub. The December bulletin contains the rechecked item; the November archive retains the original publication. Search results return the revised title and `Updated 2026-12-01`. The sitemap contains the existing canonical article URL. The article HTML contains the exact RBI press-release, amendment-index and all six final notification URLs listed above.

## Validation

The existing Vercel `npm run build` lifecycle completed successfully for both preview and production:

- Unit tests: 29 test files, 177 tests passed.
- TypeScript: `npm run typecheck` / `tsc --noEmit --pretty false` passed.
- IPO dashboard generator: 41 records generated.
- Search index generator: 168 entries generated; the live search result shows the revised article title and 1 December check date.
- Next.js production build: compiled successfully and generated 377/377 static pages, including the existing Research Watch article, hub, December bulletin and sitemap.
- Existing non-blocking Autoprefixer, ESLint and webpack cache warnings remain; no build errors occurred.

No payment, authentication, customer/financial record, infrastructure, secret, paid-resource or automation-schedule changes are included.
