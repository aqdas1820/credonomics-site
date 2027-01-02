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


## 2026-12-24 — RBI internal grievance-redress draft clarification: published

- **Change:** PR #280 merged the 24 December recheck and clause-level clarification of the existing 14 December RBI consultation article.
- **Merge commit:** b6b62f44173b6a50266eb15b2cec656f52a7b6ab.
- **Production deployment:** Vercel deployment dpl_3S71RjUdA4osvf3ZRdCWHid5vBDW; state READY; deployed commit b6b62f44173b6a50266eb15b2cec656f52a7b6ab; production aliases www.credonomics.in and credonomics.in.
- **Live pages checked:** https://www.credonomics.in/research/watch/rbi-internal-grievance-redress-draft-december-2026 ; https://www.credonomics.in/research/watch ; https://www.credonomics.in/updates/2026-12 .
- **Primary-source links checked:** RBI Press Release 2026-2027/1709 and all eight entity-specific draft pages (IDs 5256–5263) opened on 24 December. The commercial-bank draft retains its [date] commencement placeholder; no new operative right or universal 30-day deadline is claimed.
- **Checks on exact PR head 724b61898cb8f6d15f4e36239e775aa77a7073f4:** 29/29 unit-test files passed; 177/177 tests passed; `tsc --noEmit --pretty false` passed; IPO dashboard generator produced 41 records; search-index generator produced 189 entries; Next.js production build completed; Vercel deployment READY.
- **Base main SHA:** 8506d727571e3474d4ab9cf0e915880c7b59c763.
- **Rollback reference:** backup/pre-rbi-grievance-refresh-20261224.
- **Changed files:** app/data/research-watch.ts and this release note. No ranking formula, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed.

## 2026-12-24 — SEBI caution on unregulated fractional real-estate platforms

- **Change:** Added a new Research Watch item based on SEBI Press Release 84/2026, which cautions the public about certain platforms offering fractional real-estate exposure through shares, units or digital tokens.
- **Consumer scope:** Distinguishes the platforms described by SEBI as unregulated and outside the SEBI REIT Regulations from SEBI-registered REITs and SM-REITs. Explains that SEBI grievance mechanisms are not available for disputes involving the unregulated arrangements described in the notice. No blanket ban, illegality claim, refund process, compensation or guaranteed exit is inferred.
- **Primary sources:** https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797848868907.pdf ; https://www.sebi.gov.in/media-and-notifications/press-releases/dec-2026/cautionary-notice-to-public-regarding-unregulated-platforms-offering-fractional-ownerships-in-real-estate_106391.html ; https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=42 ; https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=48 .
- **Source-register qualification:** The REIT register page displays an “as on date Dec 23, 2026” note; the SM-REIT register page displays an “as on date Apr 01, 2025” note while also showing a registration entry with validity from 12 October 2026. The article flags this inconsistency and does not present the SM-REIT page as a definitive current snapshot.
- **Dates:** SEBI notice date 21 December 2026; independent check 24 December 2026; no separate commencement date stated.
- **Base main SHA:** b6b62f44173b6a50266eb15b2cec656f52a7b6ab.
- **Rollback reference:** backup/pre-sebi-fractional-real-estate-20261224.
- **Feature branch:** research-watch/sebi-fractional-real-estate-caution-20261224.
- **Changed files:** app/data/research-watch.ts and this release note.
- **Publication evidence:** Pending exact-head unit tests, TypeScript, generated search index/sitemap and production build; PR review/merge; Vercel production READY; and public-page/source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No card/fund ranking formula, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. Daily 10 AM research report preserved.


## 2026-12-24 — Full issuer/regulator recheck of the 24 October batch and new SEBI SME IPO approval

### Rechecked 24 October items

- **IDFC FIRST / IndiGo:** Current IDFC FIRST pages and the 13 September bank communication were re-opened. The 13 September notice confirms zero forex markup across variants and says international rewards continue as applicable per card. Select and Millennia currently list 10X on Dining, Travel, International and birthday spends, subject to their own exclusions, validity and credit-limit caps. Select still has a stale ₹20,000 image label; its 18 June cardholder PDF resolves the detailed rule. Wealth’s current fee section now says zero forex and no longer displays the earlier 1.5% + GST line, but its 10X headline conflicts with detailed birthday-only terms for international spends; non-birthday Wealth 10X remains HOLD. IndiGo’s current page confirms 1 BluChip per ₹100 international spend, the billing-cycle cap, cash/EMI exclusions and the minimum-payment condition for crediting points. No fixed BluChip INR value or ranking change.
- **Amex:** The 15 November MITC remains the current accessible issuer document and the Consumer Experience Updates page is now accessible. No later issuer revision was found. The credit-balance FAQ could not be retrieved on 24 December; the previously noted ₹50,000 documentation detail is HOLD. No refund eligibility or processing timeline is inferred, and no blanket reward devaluation is claimed.
- **HDFC Notice 1370:** Direct notice and the 9 November Balanced Advantage KIM rechecked. The 6 November 3 pm exit deadline is closed and the 9 November change date remains. No extension or superseding notice was located; pledge, freeze and Children’s Fund lock-in exceptions remain.
- **HDFC Notice 1378:** Direct notice rechecked. The change remains upcoming for 30 December; the optional exit window runs through 3 pm on 29 December only for eligible existing holders whose valid applications were received by 3 pm on 18 November. Pledge, lock-in and scheme-specific exceptions remain.
- **Tata Neu HDFC:** Tata Neu’s current official page confirms manual claims for statements generated on/after 25 November, automatic transfer for earlier statements, the 12-month claim window and up-to-seven-working-day credit timing. The HDFC claim PDF dated 21 October could not be retrieved on 24 December; its 100-NeuCoin minimum, three-successful-claims-per-day limit and detailed blocked/closed-card/reissue rules are not independently reconfirmed in this check and are qualified in the article. Follow the live app display.
- **SBM ZET:** The current official KFS PDF on sbm.bank.in explicitly dates the 5% late-payment fee (₹50 minimum/₹1,000 maximum) and ₹499 + GST cancellation fee for cancellation within two years of activation to 23 October 2026. The separate legacy MITC path remains a different document with a conflicting older fee; no issuer version/replacement notice was located. No retrospective or account-specific charge and no refund are inferred.

### Other primary-source checks and HOLD decisions

- **NPCI OC 240/2026–27:** Already covered by the existing Research Watch article. The official circular changes URCS workflow names, reason-code descriptions and evidence mappings; it does not create a customer-facing refund deadline or new complaint channel. OC 241 remains a separate P2M routing circular effective 23 December, with existing RBI TATs and compensation unchanged.
- **NPCI OC 239/2026–27:** Official circular dated 14 October concerns the process for resolving MCC-misclassification disputes for domestic UPI transactions where interchange applies, excluding RuPay Credit Card on UPI. It is a participant/merchant-interchange process, not a verified new customer-facing entitlement; HOLD.
- **RBI December circular index:** The 22 December CIC/NBFC/ARC items reviewed are governance or institution-level directions, not a new immediate consumer action. No article added.
- **SEBI PR 85/2026:** New Board approval dated 22 December for SME IPO framework amendments. The ₹1 lakh minimum application value (four ₹25,000 lots), retail minimum-lot allotment subject to availability, 500-allottee threshold and related changes are marked upcoming only. The press release says Gazette notification is pending, a 90-day transition begins after notification, and one-share trading lot/market-making changes require separate circulars. No current IPO formula or ranking changed.
- **SEBI PR 84/2026:** The new fractional-real-estate platform caution remains in this branch. The official SM-REIT register page has an “as on date Apr 01, 2025” header while showing an entry with validity beginning 12 October 2026; the article explicitly flags that snapshot-date inconsistency and does not present the register as a definitive current list.

### Automation and release safeguards

- Research Watch task 6adc4a968f4881919162894e39d400bc was found paused; run_now did not execute because the task is paused. No schedule or enabled state was changed. Fresh official-source searches and current repository/public-page checks were completed independently.
- Daily 10 AM research report preserved.
- Base main SHA: b6b62f44173b6a50266eb15b2cec656f52a7b6ab.
- Rollback reference: backup/pre-sebi-fractional-real-estate-20261224.
- Feature branch: research-watch/sebi-fractional-real-estate-caution-20261224.
- **Publication evidence:** PR #282 remains open. Exact latest-head tests, TypeScript, generated search index/sitemap, production build, merge, production READY and public-page/source-link checks are still pending. This preparation record is not proof of live publication.
- No payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. No external messages or comments sent.


## 2026-12-26 — RBI recovery-agent safeguards scheduled for 1 January 2027

- **Change:** Added a new data-driven Research Watch guide covering the final RBI recovery-conduct amendments for covered commercial banks and customer-facing NBFCs. The guide distinguishes the 6 August announcement, 26 December independent check and 1 January 2027 effective date.
- **Consumer scope:** Covers advance identification of outsourced recovery agencies, agent credentials and authorisation, 08:00–19:00 contact/visit hours and the express-request exception, prohibited harsh conduct, call-record retention, grievance channels, and the narrow financed-device restriction framework. The ₹250/hour compensation is expressly limited to wrongful device restriction or delayed reversal attributable to the lender and capped at the amount of the loan disbursed.
- **Limitations:** The bank and NBFC directions have different entity exclusions; separate category-specific directions exist for other regulated entities. The article does not claim that all lender categories have identical wording, does not waive debt or lawful enforcement, and does not infer a general compensation/refund right. New directions are upcoming at the 26 December check.
- **Primary sources:** https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0 ; https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13672 ; https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63305 .
- **Dates:** RBI announcement 6 August 2026; independent verification 26 December 2026; effective date 1 January 2027.
- **Exact base main SHA:** 7ba0a9f3cf3ba601096f27a1a81538784016108e.
- **Rollback reference:** backup/pre-rbi-recovery-agent-20261226.
- **Feature branch:** research-watch/rbi-recovery-agent-safeguards-20261226.
- **Changed files:** app/data/research-watch.ts and this release note. Homepage/research-watch/monthly-bulletin visibility, search-index inclusion and sitemap entry are data-driven; no ranking formula or navigation structure is changed.
- **Publication evidence:** Pending exact-head tests, TypeScript, generated search index/sitemap and production build; PR merge; Vercel production READY; and public-page/source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. Daily 10 AM research report preserved.


## BOBCARD January 2027 issuer changes — prepared 27 December 2026

- **Editorial change:** Adds a data-driven Research Watch entry for BOBCARD's issuer-hosted revision notice effective 5 January 2027. It distinguishes reward-rounding exclusions, cashback-fee exclusions, minimum-redemption exclusions, DCC variant rates, EMI reward reversals and replacement-fee exceptions.
- **Affected audience:** BOBCARD holders; Eterna/Eterna FD and HPCL Energie are called out separately. No blanket card devaluation or forex-markup statement is made.
- **Dates:** Independent check 27 December 2026; issuer-stated effective date 5 January 2027. The PDF does not state a separate announcement/publication date, so none is inferred.
- **Primary source:** https://media.bobcard.co.in/media/nkgjmmtc/bobcard_revision_product_features_benefits_charges-effective-050127.pdf . Issuer MITC index: https://www.bobcard.co.in/most-important-terms-and-condition .
- **Exact base main SHA:** 3acbd6e8fe8e928fb603dc15f65d8adaecf47b7d.
- **Rollback reference:** backup/pre-bobcard-research-20261227.
- **Feature branch:** research-watch/bobcard-january-2027-changes-20261227.
- **Changed file planned:** app/data/research-watch.ts. Existing Research Watch, homepage, monthly bulletin, article route, navigation, search-index and sitemap patterns are data-driven; no ranking formula or product normalized-data record is changed.
- **Publication evidence:** Pending review of the feature-branch diff, unit tests, TypeScript, production build, PR merge, Vercel production READY and public-page/source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets or paid resources changed. Automation schedules and the daily 10 AM report were not changed.


## 2026-12-28 — RBI Ombudsman annual report: FY 2025-26 complaint patterns

- **Editorial change:** Adds a source-backed, data-driven Research Watch guide summarising RBI's Annual Report of Ombudsman Scheme, 2025-26 and explaining how the current RB-IOS 2026 complaint route differs from the historical reporting period.
- **Consumer scope:** Reports 3,67,855 complaints received in FY 2025-26 (up 24.14%); loans/advances 32.09%, credit cards 17.95%, and deposit-account complaints 16.13%. Clarifies that the 96.36% disposal rate includes 21,637 prior-year pending cases and is not a success rate.
- **Current-process safeguards:** Separately verifies RB-IOS 2026, effective 1 July 2026: first approach the regulated entity; wait for 30 days or a longer applicable RBI/NPCI/card-network timeline if there is no reply; a dissatisfied customer may approach after receiving the reply; observe the 90-day filing window and entity-coverage exclusions. The Scheme is cost-free; 14448 is a guidance/status channel, not a filing channel. Compensation limits are ceilings, not guaranteed awards.
- **Primary sources:** https://rbi.org.in/SCRIPTs/PublicationsView.aspx?id=24129 ; https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=153 ; https://cms.rbi.org.in/ .
- **Dates:** RBI annual report publication date 2 December 2026; independent recheck 28 December 2026; statistical period 1 April 2025–31 March 2026 under RB-IOS 2021; current RB-IOS 2026 effective 1 July 2026.
- **Exact base main SHA:** 4a6a77400352648f574c3c307e721e83a626c6db.
- **Rollback reference:** backup/pre-rbi-ombudsman-report-20261228.
- **Feature branch:** research-watch/rbi-ombudsman-annual-report-20261228.
- **Changed files:** app/data/research-watch.ts and this release note. Existing data-driven article, Research Watch, homepage, monthly bulletin, search-index and sitemap patterns are used; no ranking formula or card/fund valuation is changed.
- **Publication evidence:** Pending PR review, exact-head unit tests, TypeScript, generated search-index/sitemap, production build, merge, Vercel production READY, and public-page/source-link verification. This preparation entry is not proof of live publication.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. Daily 10 AM research report preserved.


## 2026-12-30 — RBI extends cross-border customer-service disclosures to all Authorised Persons

- **Editorial change:** Adds a data-driven Research Watch guide for RBI/2026-27/350, A.P. (DIR Series) Circular No. 32, dated 29 December 2026. It extends the 3 December disclosure initiative from AD Category-I banks to all Authorised Persons under FEMA.
- **Consumer scope:** Providers must publish, by 15 January 2027, transaction-specific documentation requirements, approval process/authority, charges, processing timelines and grievance escalation routes. Forex helpdesks are required at branches dealing with cross-border services and at centralised processing centres, on all working days.
- **Important limitation:** RBI prohibits customer charges for delays in adhering to regulatory guidelines prescribed under FEMA. This is not described as a blanket waiver of all service, intermediary or correspondent charges, nor as an automatic compensation entitlement. No uniform fee cap, exchange-rate guarantee or transaction approval is inferred.
- **Primary sources:** https://rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx?Id=13809 ; https://rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64111 ; https://www.fedai.org.in/ .
- **Dates:** Circular/announcement 29 December 2026; independent check 30 December 2026; provider website-disclosure deadline 15 January 2027.
- **Exact base main SHA:** 77ebcf2b8159e99c7899d4c302cc18cd3519dfa1.
- **Rollback reference:** backup/pre-rbi-cross-border-customer-service-20261230.
- **Feature branch:** research-watch/rbi-cross-border-customer-service-20261230.
- **Changed files:** app/data/research-watch.ts and this release note. Existing data-driven Research Watch, homepage, monthly bulletin, article, search-index and sitemap patterns are used. No ranking formula or normalized card/fund value is changed.
- **Publication evidence:** Pending exact-head tests, TypeScript, generated search-index/sitemap, production build, PR review/merge, Vercel production READY and public-page/source-link verification. This preparation entry is not proof of live publication.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets or paid resources changed. No automation schedule changed; daily 10 AM research report preserved. No external messages or comments sent.


## 2027-01-02 — RBI digital-fraud protections: clause correction and production release

- **Editorial change:** Adds a data-driven Research Watch guide for RBI/2026-27/167, the Commercial Banks – Responsible Business Conduct Third Amendment Directions, 2026, issued 24 June 2026 and applicable to electronic banking transactions undertaken on or after 1 January 2027.
- **Scope:** Covered commercial-bank customers using electronic banking, cards, internet banking or mobile banking. Separate directions apply to Small Finance Banks, Payments Banks, RRBs, LABs and co-operative banks; this guide does not assume identical wording for those categories.
- **Verified provisions:** zero liability for bank negligence; zero liability for third-party breach reported to the bank within five calendar days; 45-calendar-day complaint-response ceiling for domestic fraud and 60 days for cross-border fraud; five-calendar-day shadow reversal for notified credit-card fraud; 24x7 reporting channels and immediate complaint acknowledgement; SMS alerts mandatory above ₹500, optional but free at or below ₹500, and email alerts for all EBTs where an email address is provided.
- **Limited compensation:** Paragraph 76T covers eligible bona fide cases under paragraph 76N (customer negligence): gross loss up to ₹50,000, 85% of net loss after recoveries or ₹25,000 whichever is lower, once in a lifetime, with reporting to the cybercrime portal/1930 and bank within five calendar days. The mechanism is limited to qualifying fraud losses occurring within one year from 1 January 2027 (through 31 December 2027). It is not an automatic refund or universal fraud guarantee.
- **Correction recorded on 2 January:** The initial draft’s 30-day complaint-response figure was wrong; paragraph 76Q sets 45 days for domestic and 60 days for cross-border complaints. The initial draft also incorrectly described a paragraph 76M-to-76T cross-reference; paragraph 76M instead says late-reported third-party-breach liability is determined under the bank’s policy. Paragraph 76T is limited to eligible paragraph 76N cases. The credit-card shadow reversal is provisional, cannot be used by the customer while held, and carries no additional interest or charges during that period.
- **Primary source:** https://web.rbi.org.in/Scripts/NotificationUser.aspx?Id=13543
- **Dates:** RBI announcement 24 June 2026; independent check 2 January 2027; applicable transactions from 1 January 2027.
- **PR #318:** Merged by squash on 2 January 2027. Merge commit / deployed commit: 5600f98624924226b474aabff0b5ddc60a612d00.
- **Production evidence:** Vercel deployment dpl_69yEYRERaVZM5uQF76D5czwc1C7G reached READY and has aliases www.credonomics.in and credonomics.in. The public Research Watch index responded, but the web crawler did not expose the new article in its truncated result; PR #319 moves the item to the top, updates the checked-date banner and adds the January bulletin route before final route verification.
- **Original base SHA:** 17ea48b862583afd0206a30eaee655f6498171ff.
- **Rollback reference:** backup/pre-rbi-small-fraud-compensation-20270102.
- **No ranking formulas, card/fund valuations or product eligibility rules were changed.**

## 2027-01-02 — January bulletin and recheck of the 24 October initial batch (PR #319)

- **January bulletin/navigation:** Adds /updates/2027-01 using the existing ResearchWatchBrief month-filter pattern; links it from the homepage Research Watch brief and the December 2026 bulletin. The existing data-driven article, homepage, card-page and fund-page patterns remain in place. Search-index and sitemap generation remain on the existing build path.
- **RBI correction:** The current guide now states the 45-day domestic / 60-day cross-border complaint-response ceilings, bank-policy treatment after a late third-party-breach report, paragraph 76T’s narrow paragraph 76N scope, the one-year compensation window, 24x7 reporting/acknowledgement, and the provisional/non-usable shadow reversal with no additional interest or charges.
- **IDFC IndiGo:** Rechecked the current issuer page on 2 January. It still lists 1 BluChip per ₹100 international spend, the credit-limit-per-billing-cycle cap, credit one day after the due date only if the Minimum Amount Due is realised, cash/EMI exclusions and 0% forex. No new reward change, fixed BluChip rupee value or ranking change is inferred. Official source: https://www.idfcfirst.bank.in/credit-card/indigo-credit-card
- **Amex:** Rechecked the 15 November 2026 MITC PDF on 2 January. Page 16 states a card-account credit within 10 working days for a notified fraudulent transaction and 30-day dispute-case closure; an adverse decision can debit the amount back after written communication. This is not a cash refund or general credit-balance refund. The separate credit-balance FAQ and its possible ₹50,000 document request remain on HOLD because the FAQ could not be retrieved. Official source: https://www.americanexpress.com/content/dam/amex/in/legal/mitc/Lending_MITC_English.pdf
- **HDFC Notice 1370:** Rechecked the official notice and 9 November Balanced Advantage KIM. The optional exit window ran 8 October–3 pm on 6 November 2026; the covered-call change took effect 9 November. No extension or superseding notice was found. Pledge/encumbrance, freeze and Children’s Fund lock-in exceptions remain. Sources: https://files.hdfcfund.com/s3fs-public/2026-10/1370%20-%20Notice%20cum%20Addendum%20-%20Change%20in%20Fundamental%20attributes%20of%20Schemes%20-%20w.e.f.%20-%20November%2009,%202026.pdf and https://files.hdfcfund.com/s3fs-public/KIM/2026-11/KIM%20-%20HDFC%20Balanced%20Advantage%20Fund%20dated%20November%2009%2C%202026.pdf?VersionId=Yz8lz0_R_QJ4Ym_DtoHQd6bRlvc34wXb
- **Tata Neu HDFC:** Rechecked the Tata Neu official page and attempted the HDFC claim PDF. The page is JavaScript-only in this retrieval and the PDF could not be fetched. The last accessible official check still confirms manual claims from 25 November, a 12-month claim window and up to seven working days after a successful claim. Minimum-claim and daily-request limits remain on HOLD; no new claim/refund process is inferred. Sources: https://www.tataneu.com/creditcard/ and https://www.hdfc.bank.in/kannada/content/dam/hdfcbankpws/in/en/pdfs/TataNeuCC_neucoins_Claim.pdf
- **SBM ZET:** Current KFS last successfully checked 24 December dates the 5% late fee (₹50 minimum, ₹1,000 maximum) and ₹499 + GST cancellation fee within two years to 23 October 2026. The newer consolidated MITC also lists 5%; an older notice-board PDF still lists ₹299. The historical applicability of the older amount and any retrospective/account-specific charge remain on HOLD; no refund is inferred. Sources: https://www.sbm.bank.in/pdf/kfs/SBM-Bank-ZET-Credit-Card-KFS.pdf ; https://www.sbm.bank.in/smart_banking/pdf/kredit-pe-mitc.pdf ; https://www.sbm.bank.in/pdf/notice-board/SBM-ZET-Credit-Card-MITC.pdf
- **Other regulatory rechecks:** RBI Card-based Transaction, ATM/PoS and White Label ATM Operators Directions 13760/13761/13762 were re-opened on 2 January; all remain dated 27 November 2026 and effective immediately, with no superseding amendment found. The HDFC Notice 1378 window for Conservative Hybrid and Retirement Fund plans closed at 3 pm on 29 December and the covered-call change took effect on 30 December; no extension was found. RBI A.P. (DIR Series) Circular No. 32 remains upcoming: covered Authorised Persons must publish the required cross-border service disclosures by 15 January 2027; no revised date was found. SEBI Direct Plan default remains on HOLD for AMC-by-AMC implementation because no operational implementation notice was located; no ranking formula changed.
- **Validation/release gate:** PR #319 must pass existing unit tests, TypeScript, production build, search-index/sitemap generation and Vercel preview checks. Verify the article route, January bulletin, homepage link and official source links before merge; then verify production READY, deployed commit and public URLs.
- **Base main SHA:** 5600f98624924226b474aabff0b5ddc60a612d00.
- **Rollback reference:** backup/pre-january-bulletin-20270102.
- **Feature branch:** research-watch/january-bulletin-20270102.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets or paid resources changed. No automation schedule changed; the daily 10 AM research task remains in its existing paused state. No external messages or comments sent.

## 2027-01-02 — RBI agency-business and referral-services safeguards

- **Editorial change:** Adds a separate data-driven Research Watch guide on the final RBI amendments governing how covered commercial banks sell or refer customers to third-party regulated financial products and services. This is distinct from the existing mis-selling/dark-pattern guide: it explains the agency-versus-referral distinction and the corresponding disclosures, platform boundaries and provider grievance arrangements.
- **Consumer scope:** Commercial-bank customers offered third-party products such as insurance, mutual funds or pension products through bank branches, employees, websites or apps. The article states that agency business is fee-based and without risk participation, that the provider must have robust grievance arrangements, and that referral-only arrangements must be labelled, must not become bank sales, and require publication of the covered provider/product list.
- **Limitations:** The article does not imply that the bank guarantees the third-party product, that every product is suitable, or that every bank/regulated-entity category has identical rules. Separate entity-specific directions apply to SFBs, Payments Banks, RRBs, Local Area Banks, co-operative banks and NBFCs. No refund entitlement, compensation route or universal grievance process is inferred.
- **Primary sources:** https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13495 ; https://web.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13162 ; https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=62938 ; https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13485 .
- **Dates:** RBI announcement/notification 15 June 2026; effective date 1 January 2027; independent check 2 January 2027 against the current RBI Master Direction updated 1 January 2027.
- **Exact base main SHA:** 00a89fe6009a25331579cf012870324342a092d2.
- **Rollback reference:** backup/pre-bobcard-mitc-recheck-20270102.
- **Feature branch:** research-watch/bobcard-mitc-recheck-20270102.
- **Changed files:** app/data/research-watch.ts and this release note. Existing data-driven article, homepage Research Watch, January bulletin, search-index and sitemap patterns are used. No ranking formula or card/fund valuation is changed.
- **Publication evidence:** Pending exact-head unit tests, TypeScript, generated search-index/sitemap, production build, PR review/merge, Vercel production READY, and public article/bulletin/source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. Daily 10 AM research report preserved. No external messages or comments sent.

## 2027-01-02 — RBI launches UDGAM 2.0 for unclaimed-deposit searches

- **Editorial change:** Adds a source-backed guide to RBI’s 1 January 2027 launch of UDGAM 2.0, which the central bank says provides centralised search for unclaimed deposits across 40 banks, with further onboarding planned progressively.
- **Consumer scope:** Depositors, families, nominees and legal heirs checking eligible unclaimed bank deposits transferred to the RBI Depositor Education and Awareness (DEA) Fund. The guide explains the portal’s search-only role and that claims are handled by the respective bank, not RBI/UDGAM.
- **Limitations:** Only participating banks and eligible records furnished by those banks are searchable. RBI’s release does not name all 40 banks or give a date for complete coverage. A search result is not proof of current balance, ownership or claim approval; no refund/claim eligibility or timeline is inferred. The article directs readers only to official RBI channels and cautions against sharing personal identifiers or OTPs with intermediaries.
- **Primary sources:** https://www.rbi.org.in/press-releases/reserve-bank-india-launches-four-key-digital-initiatives-645779 ; https://web.rbi.org.in/Scripts/FAQDisplay.aspx?Id=166 ; https://udgam.rbi.org.in/unclaimed-deposits/#/login .
- **Dates:** RBI launch announcement 1 January 2027; independent check 2 January 2027.
- **Feature branch:** research-watch/bobcard-mitc-recheck-20270102.
- **Changed file:** app/data/research-watch.ts (existing data-driven article, homepage Research Watch, January bulletin, search-index and sitemap patterns).
- **Publication evidence:** Included in PR #320. Pending exact-head unit tests, TypeScript, generated search-index/sitemap, production build, PR review/merge, Vercel production READY and public article/bulletin/source-link verification. This preparation record is not proof of live publication.
- **Safeguards:** No ranking formula, card/fund valuation, payment, authentication, customer/financial record, infrastructure, secret, paid resource or automation schedule changed. Daily 10 AM research report preserved. No external messages or comments sent.

## 2027-01-02 — BOBCARD revised MITC reconciliation (two variants on HOLD)

- **Recheck:** BOBCARD’s issuer revision notice effective 5 January 2027 was rechecked against its Generic MITC updated 31 December 2026.
- **Material discrepancy:** The 5 January revision notice lists Easy FD and Select FD among exceptions to the 2,000-point minimum for cashback-to-statement redemption. The later 31 December Generic MITC lists Easy and Select but omits Easy FD and Select FD. The two issuer documents conflict on those two FD-backed variants.
- **Editorial treatment:** Easy FD and Select FD minimum-redemption exception status is marked HOLD pending issuer clarification. No assumption is made that the 2,000-point minimum either applies or is waived for those variants. Other product-specific exceptions remain separately scoped; no blanket fee/devaluation claim or ranking formula change.
- **Primary sources:** https://media.bobcard.co.in/media/nkgjmmtc/bobcard_revision_product_features_benefits_charges-effective-050127.pdf ; https://media.bobcard.co.in/media/4wnez0dz/bobcard-generic_mitc_31-dec26-updated.pdf .
- **Dates:** Issuer revision effective 5 January 2027; Generic MITC updated 31 December 2026; independent check 2 January 2027. The revision notice does not state a separate announcement date.
- **Publication evidence:** Included in PR #320. The exact updated head still requires its own full Vercel build and public preview verification; no production deployment is claimed.

## 2027-01-02 — production deployment evidence and public-page verification status

- **PR:** #320, merged. https://github.com/aqdas1820/credonomics-site/pull/320
- **Merge commit / deployed Git commit:** aa1eebb28b236b846a3fe54cccbd2876551c24af.
- **Vercel production deployment:** dpl_25Eupm1A3jh3L7FPhAdBxxDJDDKD — READY. Production aliases reported by Vercel: https://www.credonomics.in and https://credonomics.in. Deployment inspector: https://vercel.com/aqdasshaikh1820-9566s-projects/credonomics-site/25Eupm1A3jh3L7FPhAdBxxDJDDKD .
- **Checks:** Vercel prebuild completed the existing Vitest suite (29 files, 177 tests passed), `tsc --noEmit --pretty false`, IPO dashboard generation (41 records), and search-index generation (204 entries). Next.js production build compiled and generated all 430 static pages; deployment reached READY. Existing CSS/autoprefixer and lint warnings were non-fatal; no build errors were observed.
- **Public-page verification limitation:** The web retrieval tool could not fetch the new RBI article URLs or January bulletin URL; it also returned the older BOBCARD page body despite the deployed commit containing the updated checked date and the Easy FD/Select FD HOLD. Therefore this record does **not** claim that the individual public article bodies or source links were independently verified over HTTP. Vercel reports the production deployment READY with the custom-domain aliases attached, but direct public-page content verification remains blocked by retrieval access/cache behaviour.
- **Rollback reference:** backup/pre-bobcard-mitc-recheck-20270102, preserving pre-change main SHA 00a89fe6009a25331579cf012870324342a092d2.
- **Scope:** No payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. Daily 10 AM research report preserved. No external messages/comments sent.
