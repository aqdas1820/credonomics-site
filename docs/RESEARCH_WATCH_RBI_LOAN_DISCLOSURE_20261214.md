# Research Watch verification — RBI loan-rate disclosure draft

- Checked: 14 December 2026
- RBI announcement: 8 December 2026
- Public feedback deadline: 29 December 2026
- Status: consultation draft; not operative customer rights
- Feature branch: `research-watch/rbi-loan-disclosure-20261214`
- Base production commit: `d571d6138707aa42735ce0d542e265f6e010a28b`
- Rollback reference: `backup/pre-rbi-loan-disclosure-20261214`

## Editorial scope

Added two data-driven Research Watch items: (1) RBI's 8 December consultation package with nine entity-specific draft directions on loan-interest-rate disclosures; and (2) RBI's 11 December consultation package with eight entity-specific draft directions on internal grievance redress. Both are clearly labelled as drafts, with their separate feedback deadlines. The loan-disclosure article uses the commercial-bank draft as a clearly labelled example and avoids treating its proposed 1 April 2027 commencement date as a final effective date for all regulated entities.

## Primary sources

- RBI press release (8 December 2026): https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64150
- Commercial Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5245
- Small Finance Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5246
- Local Area Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5247
- Regional Rural Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5248
- Urban Co-operative Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5249
- Rural Co-operative Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5250
- NBFCs: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5251
- All India Financial Institutions: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5252
- Housing Finance Companies: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5253

RBI internal grievance-redress consultation (11 December 2026):
- Press release: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64187
- Commercial Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5256
- Small Finance Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5257
- Payments Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5258
- Local Area Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5259
- Regional Rural Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5260
- Urban Co-operative Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5261
- Rural Co-operative Banks: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5262
- NBFCs: https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5263

## Editorial safeguards

- Announcement, verification and feedback deadline are separate dates.
- Draft status is explicit; no new operative entitlement, rate cap, automatic repricing or EMI reduction is claimed.
- Entity-specific applicability is preserved.
- No ranking formulas or financial product calculations changed.
- Existing Amex November coverage was re-read. Its current entry already separates the credit-card-only eligible refund/reversal adjustment from a resulting credit-balance refund request, records the conditional ₹50,000 document note, and notes that charge cards are excluded from the late-fee change. No duplicate article was added.

## Release evidence

- PR: https://github.com/aqdas1820/credonomics-site/pull/264
- Merged commit: `3b80ca252d61418772db9ff43b3587299d7cd285`
- Merge result: successful squash merge to `main`.
- Vercel production deployment: `dpl_72kzXBCHkQgeniLUx9veCdQN9uAt`
- Deployed commit: `3b80ca252d61418772db9ff43b3587299d7cd285`
- Deployment state: `READY` (14 December 2026).
- Prebuild: 29 test files / 177 tests passed; TypeScript completed; IPO dashboard generated 41 records; search index generated 183 entries.
- Next.js production build: compiled, generated 395 static pages, and deployment completed. Existing non-blocking lint/autoprefixer warnings were emitted.
- Public Research Watch and December bulletin routes were re-opened after deployment; the web index still returned the pre-release 8 December snapshot during this check. The Vercel production deployment itself is READY and aliases include `www.credonomics.in` and `credonomics.in`; live rendered content refresh remains to be confirmed independently.
- Original pre-release main / rollback SHA: `d571d6138707aa42735ce0d542e265f6e010a28b`; preserved as branch `backup/pre-rbi-loan-disclosure-20261214`.
- No payment, authentication, customer/financial record, infrastructure, secret, paid-resource, automation-schedule or card-ranking changes were made.
