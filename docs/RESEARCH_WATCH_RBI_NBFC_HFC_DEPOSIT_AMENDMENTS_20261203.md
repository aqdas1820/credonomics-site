# Research Watch release evidence — RBI draft NBFC and HFC public-deposit amendments

**Independent source check:** 3 December 2026, 04:21 IST  
**RBI announcement date:** 2 December 2026  
**Public-feedback deadline:** 24 December 2026  
**Proposed commencement:** 1 April 2027, only if finalised  
**Affected audience:** Depositors in RBI-authorised deposit-taking NBFCs (NBFC-D) and deposit-taking HFCs  
**Pre-release main SHA:** bcf6a77017e38b7c6cd9331aa1ab785a46011ba3  
**Rollback branch:** backup/pre-rbi-nbfc-hfc-deposit-draft-20261203-0421  
**Feature branch:** research-watch/rbi-nbfc-hfc-deposit-maturity-draft-20261203-0421

## Editorial finding

RBI Press Release 2026-2027/1627 dated 2 December 2026 invites public comments until 24 December 2026 on two draft amendments: the NBFC public-deposit directions and the HFC directions. Both drafts propose commencement from 1 April 2027. They are not final or operative.

## Consumer-relevant proposed changes

### Deposit-taking NBFCs

- Existing paragraph 22 already requires an intimation of maturity at least 14 days before maturity. The draft adds that maturity instructions be obtained on acceptance/renewal, be changeable during the deposit term, and that maturity proceeds be remitted to the depositor's designated bank account where no specific instruction exists or the instruction is repayment.
- For existing deposits lacking designated bank details, the draft asks NBFCs to obtain those details within six months of issuance. The draft leaves the exact calendar date blank.
- Current paragraph 40: after 3 months but before 6 months, no interest; after 6 months, 2 percentage points below the rate for the period (or 3 points below the minimum rate if no rate is specified).
- Proposed paragraph 40: after 3 months but before 6 months, maximum 4% p.a. for individual depositors and no interest for other depositors; after 6 months, 1 percentage point below the rate for the period (or 2 points below the minimum rate if no rate is specified).
- Proposed addition to the death-related paragraph 35 exception: contracted interest up to the date of repayment.
- The existing three-month lock-in, death-proof requirements, emergency-expense provisions and problem-NBFC restrictions remain relevant. Current paragraph 36 permits a non-problem NBFC to allow premature repayment at its discretion and, where the deposit terms allow it, requires repayment on request after the three-month lock-in. No general early-withdrawal right is inferred.

### Housing Finance Companies

The current HFC directions already have a maximum 4% p.a. for individuals and no interest for other depositors in the 3–6 month band, and a one-percentage-point reduction after six months with a two-point fallback. The HFC draft proposes replacing its separate paragraph 93 with a reference to the NBFC paragraph 40. This appears primarily to align the wording, not to introduce the same numerical change proposed for NBFCs. The existing HFC maturity note already directs payment to the designated account where no specific maturity instruction exists.

## Deposit safety and scope

The current NBFC directions require deposit advertisements to state that solicited public deposits are not insured and state that RBI does not guarantee the company's financial soundness or repayment. These drafts do not create DICGC cover. The proposals concern deposit-taking NBFCs/HFCs, not every NBFC or ordinary bank deposits.

## Primary sources

1. RBI press release 2026-2027/1627: https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64105
2. Draft NBFC amendment (Id=5237): https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5237
3. Draft HFC amendment (Id=5236): https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5236
4. Current NBFC directions, updated 15 April 2026 (Id=12958): https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12958
5. Current HFC directions (Id=12939): https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12939
6. RBI consultation portal: https://www.rbi.org.in/scripts/Bs_Connect2Regulate.aspx

## HOLD findings from this run

- Mahindra Manulife Money Market Fund: SEBI filing is explicitly Draft; scheme dates, riskometer and full final scheme terms not established. Not published.
- Aditya Birla Sun Life Fixed Maturity Plan-Series VD (93 days): AMFI and NSE show the NFO window (1–8 December) and allotment information, but the full current issuer SID was not retrieved for a sufficiently complete product review. Not published as a recommendation or detailed product guide.
- SEBI Direct Plan default announcement: implementing circular / operational directions remain unverified.
- RBI draft wilful-defaulter threshold: already published on the preceding release; no duplicate.
- RBI Nasik bank extension: already published on the preceding release; no duplicate.

## Publication integration

The new entry is added to `app/data/research-watch.ts`, which feeds the existing homepage Research Watch block, /research/watch, December bulletin, dynamic article route, search-index generator and sitemap generation. No card/fund ranking formulas, card records or unrelated navigation were changed.

## Validation and deployment evidence

**Pre-release main SHA:** bcf6a77017e38b7c6cd9331aa1ab785a46011ba3

## Release results — 3 December 2026

- PR #241 merged by squash; content merge SHA: `7c77ab280fca0d996435b41700d63ea302e2b325`.
- Pre-release main SHA preserved on `backup/pre-rbi-nbfc-hfc-deposit-draft-20261203-0421`: `bcf6a77017e38b7c6cd9331aa1ab785a46011ba3`.
- Preview deployment `dpl_5j7KKzKMWgPMi8zatZWTcbpznTC6` reached READY on the final feature-branch head `53c7cf41a0f8c4c80e2cda1d0591c95fd4ef6be6`.
- Production deployment `dpl_rpXGcZ6foZg1fbQVQBFSR9i7KEfB` reached READY; Vercel reports both `www.credonomics.in` and `credonomics.in` assigned. Deployed commit matches the PR #241 merge SHA.
- Production build prebuild: 29/29 test files and 177/177 tests passed; TypeScript check completed; IPO dashboard generator produced 41 records; search-index generator produced 175 entries; Next.js production build generated 386 static pages and the new `/research/watch/` route. Existing Autoprefixer, webpack-cache and ESLint warnings were non-blocking.
- Public fetch verification on 3 December is not fully successful: `/research/watch` and `/updates/2026-12` still returned the 2 December snapshot; homepage likewise returned the previous Research Watch date; the direct new article route returned Internal Error; `/search` and `/sitemap.xml` fetches also returned Internal Error. The Vercel deployment is READY, but these responses do not establish that the new article is publicly visible. No DNS, cache or infrastructure setting was changed. Treat public visibility as pending independent confirmation.
- Primary source URLs in this record were reachable during the independent check; the new item is generated in the preview build and its slug appears in the Next.js route manifest.

No deployment is considered publicly verified until the article, hub, bulletin, search and sitemap are independently checked against the new production content.

## Safeguards

No payments, authentication, customer/financial records, infrastructure, secrets, paid resources, or automation schedules were changed. No external messages or comments were sent.
