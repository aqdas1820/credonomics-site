# Research Watch correction: RBI non-resident debt directions now effective

- Checked: 5 December 2026 (IST)
- RBI announcement: 4 December 2026
- Operative circular: RBI/2026-27/325, A.P. (DIR Series) Circular No. 31, dated 4 December 2026
- Effective date: immediately, 4 December 2026
- Existing article slug retained: `rbi-expands-nri-oci-access-corporate-debt-december-2026`
- Decision: correct the existing record; do not create a duplicate article.

## What changed

The 4 December policy statement said detailed instructions would follow. The subsequently issued Circular 31 is the operative instruction and paragraph 6 makes the 2026 Directions effective immediately. The existing article has been corrected to remove the “implementation date unconfirmed” status.

The corrected guide records:

1. NRIs and OCIs may, on a repatriation basis and without FPI registration or investment limits, invest in corporate debt securities eligible for FPI investment.
2. Other individual Persons Resident Outside India may, on a repatriation basis and without FPI registration or investment limits/constraints, invest in debt instruments eligible for FPI investment.
3. Fresh FPI investment in eligible corporate debt securities (excluding money-market instruments) is routed through the Single Access Route. The prior 15% outstanding-stock cap, issue-wise limit and minimum residual-maturity requirement are withdrawn for this route.
4. VRR is withdrawn for fresh investments. Existing VRR commitments continue under their extant terms until the applicable retention period is completed.
5. The 2025 Master Direction and the circulars/directions/guidelines consolidated in it are repealed.
6. The circular does not disapply permissions or approvals required under other laws.

## Primary sources

- RBI Circular 31 (full operative text): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13778&Mode=0
- RBI 2026 Directions landing page: https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13779
- RBI policy statement: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118
- Superseded 2025 Directions: https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12765&Mode=0

## Editorial safeguards

- The audience is limited to non-resident persons described by the circular; no new route is implied for persons resident in India.
- “Without investment limits” is not described as permission to invest in every debt instrument. FPI eligibility and FEMA residential status remain material.
- No platform onboarding, custody, settlement, tax or account-level process is invented.
- No investment recommendation or return claim is made.
- No card ranking, reward valuation, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules are changed.

## Repository release preparation

- Repository: `aqdas1820/credonomics-site`
- Exact pre-change main SHA: `07fbd099f97e9e4ae8a751430a214ad0db973a2c`
- Rollback branch: `backup/pre-rbi-nonresident-debt-final-directions-20261205-0117`
- Feature branch: `research-watch/rbi-nonresident-debt-final-directions-20261205`
- Main app data changed: `app/data/research-watch.ts`
- Existing article route is data-driven; Research Watch hub, December bulletin, homepage feed, search-index and sitemap generation consume the shared research-watch dataset.

## Merge and production publication evidence

- Pull request: https://github.com/aqdas1820/credonomics-site/pull/253
- PR merged: 5 December 2026
- Merge commit on main: 3c4bb899f45bc396798afda383a7d009a7adaf76
- Production deployment: dpl_DsDZbYtZ6sBADzGZS9ed9s9t6z8Y
- Deployment status: READY
- Deployed commit: 3c4bb899f45bc396798afda383a7d009a7adaf76
- Vercel deployment: https://vercel.com/aqdasshaikh1820-9566s-projects/credonomics-site/DsDZbYtZ6sBADzGZS9ed9s9t6z8Y
- Preview verification: PR-head preview dpl_5Z8NNUMN7WB7y8EV12mwNcezxFeu reached READY; Vercel reported a successful check.
- Production build: 177 unit tests passed across 29 test files; TypeScript check completed in the build pipeline; Next.js compiled and generated 394 static pages. Existing Autoprefixer and lint warnings were non-fatal.
- Public verification: not confirmed. The public Research Watch hub and December bulletin still served the 4 December snapshot at the post-deployment fetch; the corrected article route returned Internal Error to the independent web fetcher, and the public sitemap fetch was unavailable. The route was present in the production build output. No claim of confirmed public visibility is made.
- Rollback reference: `backup/pre-rbi-nonresident-debt-final-directions-20261205-0117`
- Exact pre-change main SHA: `07fbd099f97e9e4ae8a751430a214ad0db973a2c`

The GitHub merge and Vercel production deployment are confirmed. Public rendering and cache/index propagation remain unverified; no DNS, cache, infrastructure or project settings were changed.
