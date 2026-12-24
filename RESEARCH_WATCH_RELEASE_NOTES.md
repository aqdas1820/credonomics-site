# Research Watch release notes

## 2026-12-23 — NPCI UPI P2M dispute-routing status recheck

- **Change:** Updated the existing UPI P2M dispute-routing guide from “upcoming at check” to “effective at check” after the announced 23 December 2026 implementation date arrived. Preserved the prior publication date (20 November 2026), original circular date (4 November 2026), and the exact effective date.
- **Scope:** The existing article still distinguishes Payee PSP routing from the listed beneficiary-bank exceptions, and explicitly states that NPCI did not change dispute timelines, customer compensation, complaint channels, or refund eligibility.
- **Primary source:** https://www.npci.org.in/uploads/UPI_URCS_OC_241_Revision_of_dispute_routing_logic_for_UPI_P2M_transactions_in_URCS_1c6c076393.pdf
- **Independent current-source check:** NPCI Circular UPI/OC No. 241/2026–27 says implementation is effective from 23 December 2026 in URCS and also records implementation in UDIR and MyUPI.
- **Checked:** 23 December 2026.
- **Base main SHA:** dd24faa9274c2c5dd2626a109594519f445f86dc
- **Rollback reference:** backup/pre-npci-p2m-effective-20261223
- **Feature branch:** research-watch/npci-p2m-effective-date-20261223
- **Publication evidence:** Pending PR review, required checks, merge, and production verification. Append the final merge commit, Vercel deployment ID/status, public article/bulletin verification, and source-link check after a successful release. Do not treat this preparation record as proof of publication.

## 2026-12-23 — SEBI caution on IPO grey-market premium

- **Change:** Added a consumer-facing investor advisory using SEBI Press Release No. 75/2026 dated 23 November 2026 and the follow-up SEBI advisory dated 16 December 2026.
- **Consumer scope:** Explains that GMP is unofficial and unverified; investors should not treat it as a listing-price or return indicator and should avoid GMP-linked transactions. Distinguishes the lack of SEBI/exchange investor-protection and grievance mechanisms for GMP-linked disputes from ordinary regulated IPO applications.
- **Regulatory scope limitation:** The 16 December advisory is addressed to MIIs, SEBI-registered intermediaries, other SEBI-regulated entities and associated persons. It is not described as a blanket ban on every independent website. No refund, compensation or listing-price prediction is inferred.
- **Primary sources:** https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795441481174.pdf ; https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf
- **Checked:** 23 December 2026.
- **Publication evidence:** Pending PR checks, merge and production verification.


## 2026-12-24 — RBI internal grievance-redress draft: clause-level clarification

- **Change:** Rechecked the existing 14 December article against RBI Press Release 2026-2027/1709 and the linked entity-specific draft texts on 24 December. Added practical, explicitly proposed examples from the Commercial Banks Seventh Amendment draft: applicable-timeline hierarchy and 30-day fallback only where no specific RBI/NPCI/card-network or other regulatory timeline exists; complaint registration/reference and acknowledgement proposals; tracking and non-misclassification; periodic updates; accessibility and language provisions; website complaint facility; and monthly Grievance Redress Day.
- **Scope:** The 30-day fallback and detailed examples are labelled as wording in the commercial-bank draft, not current rules and not a universal deadline for all entity categories. The other seven entity-specific drafts remain separately linked. The commercial-bank draft still shows a commencement placeholder “[date]”; no effective date, enforceable new customer right, compensation, refund, or automatic escalation entitlement is inferred. Existing complaint routes remain applicable until final directions take effect.
- **Primary sources:** https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64187 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5256 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5257 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5258 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5259 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5260 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5261 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5262 ; https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5263
- **Dates:** RBI announcement 11 December 2026; first publication 14 December 2026; independent recheck 24 December 2026; public-feedback deadline 1 January 2027; implementation date unconfirmed.
- **Exact base main SHA:** 8506d727571e3474d4ab9cf0e915880c7b59c763.
- **Rollback reference:** backup/pre-rbi-grievance-refresh-20261224 (created at the exact base SHA above).
- **Feature branch:** research-watch/rbi-grievance-detail-refresh-20261224.
- **Changed files:** app/data/research-watch.ts and this release note.
- **Publication evidence:** Pending exact-head tests, TypeScript, generated search-index/sitemap and production build; PR review/merge; Vercel production READY; and public article, bulletin and source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No card/fund ranking formula, payment, authentication, customer/financial-record, infrastructure, secret, paid-resource or automation-schedule changes. Daily 10 AM research report preserved.
