export const WATCH_CHECKED_AT = '2026-12-20'
export type WatchItem = {
  slug: string; title: string; summary: string; category: 'Credit cards' | 'Debit cards' | 'Mutual funds' | 'Markets' | 'Bank deposits' | 'Banking' | 'Pensions'
  checkedAt: string; eventDate: string; dateLabel: string; source: string; sourceLabel: string
  sourceLocation: string; audience: string; facts: string[]; actions: string[]; limits: string
  publishedAt?: string; updateNote?: string
  announcementDate?: string; statusLabel?: 'Clarification checked' | 'Phased migration' | 'Investor advisory' | 'Subscription restrictions' | 'Availability checked' | 'Limited-time offer' | 'Directions extended' | 'Campaign underway' | 'Deadline passed' | 'Implementation date unconfirmed'
  additionalSources?: { url: string; label: string }[]
  cardIds?: string[]
}

/** Editorial snapshots. Future notices do not change the ranking engine before their effective dates. */
export const researchWatch: WatchItem[] = [
  {
    slug: 'icici-sms-alerts-500-and-below-january-2027',
    title: 'ICICI Bank to stop SMS alerts for electronic banking transactions of ₹500 and below from 7 January',
    summary: 'From 7 January 2027, ICICI Bank says it will discontinue SMS alerts for electronic banking transactions of ₹500 and below. Email alerts for all electronic banking transactions, regardless of amount, will continue. Customers should check that their email ID is current in the bank’s records.',
    category: 'Banking',
    checkedAt: '2026-12-08',
    publishedAt: '2026-12-08',
    eventDate: '2027-01-07',
    dateLabel: 'SMS-alert change takes effect',
    source: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/website-notice.pdf',
    sourceLabel: 'ICICI Bank notice: discontinuation of SMS alerts for electronic banking transactions of ₹500 and below',
    sourceLocation: 'One-page issuer notice: effective date and threshold on page 1; email alerts continue for all amounts; email-update steps for Savings Accounts, Credit Cards and Current Accounts.',
    additionalSources: [
      { url: 'https://www.icici.bank.in/about-us/notice-board', label: 'ICICI Bank Notice Board listing the January 7, 2027 SMS-alert notice' },
      { url: 'https://www.icici.bank.in/personal-banking/ways-to-bank/mobile-banking/alerts', label: 'ICICI Bank SMS Alerts & Requests service information' }
    ],
    audience: 'ICICI Bank customers who rely on SMS notifications for electronic banking transactions of ₹500 or less, including savings-account and credit-card customers. The notice gives separate email-update routes for savings accounts, credit cards and current accounts.',
    facts: [
      'ICICI Bank’s notice says that with effect from 7 January 2027, SMS alerts for electronic banking transactions of ₹500 and below will be discontinued. This is a future change as checked on 8 December 2026; it is not yet effective on the check date.',
      'The notice explicitly says email alerts for all electronic banking transactions, regardless of amount, will continue as usual. The change described is to SMS alerts; it does not say that the underlying transactions or electronic banking channels are being discontinued.',
      'For Savings Accounts, the notice lists Net Banking and iMobile as ways to update the email ID. In iMobile, the stated path is Services → Update personal details → Update email ID.',
      'For Credit Cards, the notice lists Net Banking and iMobile. Its stated iMobile path is Cards & Forex → select Credit Card → Manage → More → Update email ID.',
      'For Current Accounts, the notice directs customers to visit an ICICI Bank branch to update the email ID.',
      'The notice does not state that SMS alerts for transactions above ₹500 are being discontinued. It also does not state that all non-transaction SMS communications will stop.'
    ],
    actions: [
      'Before 7 January 2027, check that the email address recorded with ICICI Bank is one you can access and monitor.',
      'If you hold a Savings Account, use Net Banking or the stated iMobile personal-details route to check or update your email ID.',
      'If you hold an ICICI credit card, use Net Banking or the card-specific iMobile Manage → More → Update email ID route stated in the notice.',
      'If you hold a Current Account, follow the notice’s branch-visit instruction for updating the email address.',
      'After the effective date, do not rely on SMS as the alert channel for electronic banking transactions of ₹500 or less; check the bank’s email alerts and account statements as appropriate.'
    ],
    limits: 'Announcement date: not separately stated in the one-page notice or the Notice Board entry inspected. Independent verification date: 8 December 2026. Effective date: 7 January 2027. The stated threshold is ₹500 and below, inclusive. The notice says email alerts continue for all electronic banking transaction amounts. It does not say that SMS alerts for transactions above ₹500, OTPs, authentication messages, promotional messages or every other SMS category are being discontinued. It does not establish any refund, compensation or transaction-dispute outcome. Customers should use the update route applicable to their account/card type; Current Account customers are directed to a branch.'
  },

  {
    "slug": "rbi-expands-nri-oci-access-corporate-debt-december-2026",
    "title": "RBI makes wider non-resident debt-investment access effective immediately: what changed",
    "summary": "RBI Circular 31 dated 4 December makes the new non-resident debt-investment directions effective immediately. NRIs/OCIs may invest on a repatriation basis in FPI-eligible corporate debt without FPI registration or investment limits; other individual PROIs receive access to FPI-eligible debt instruments on the same basis. Fresh FPI corporate-debt investment moves to a Single Access Route; money-market instruments are excluded and existing VRR commitments continue under their terms.",
    "category": "Markets",
    "checkedAt": "2026-12-05",
    "publishedAt": "2026-12-05",
    "announcementDate": "2026-12-04",
    "eventDate": "2026-12-04",
    "dateLabel": "RBI Directions effective immediately from 4 December 2026",
    "source": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13778&Mode=0",
    "sourceLabel": "RBI/2026-27/325, A.P. (DIR Series) Circular No. 31, 4 December 2026: Non-resident Investment in Debt Instruments Directions, 2026",
    "sourceLocation": "RBI Circular 31 dated 4 December 2026, paragraphs 2–8: withdraws the 15% outstanding-stock limit, issue-wise limit and minimum residual maturity requirement for eligible fresh FPI corporate-debt investment under the Single Access Route; withdraws VRR for fresh investment while preserving existing commitments through their retention periods; grants individual PROIs specified repatriation-basis access; repeals the 2025 Master Direction; effective immediately.",
    "additionalSources": [
      {
        "url": "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118",
        "label": "RBI Statement on Developmental and Regulatory Policies, 4 December 2026: policy announcement preceding the final directions"
      },
      {
        "url": "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13779",
        "label": "RBI Non-resident Investment in Debt Instruments Directions, 2026: official consolidated Directions issued with Circular 31"
      },
      {
        "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12765&Mode=0",
        "label": "Superseded RBI Non-resident Investment in Debt Instruments Directions, 2025: prior framework repealed by the 2026 Directions"
      }
    ],
    "audience": "NRIs, OCIs and other individual persons resident outside India who are interested in eligible Indian government or corporate debt securities, plus families and advisers checking whether the new route may apply to a non-resident investor. This does not create a facility for persons resident in India.",
    "facts": [
      "RBI issued Circular RBI/2026-27/325, A.P. (DIR Series) Circular No. 31 on 4 December 2026. Paragraph 6 says the new Directions come into effect immediately. This is the operative instruction; it supersedes the earlier policy-statement-only position that detailed instructions were still awaited.",
      "For NRIs and OCIs, paragraph 4 permits investment on a repatriation basis, without FPI registration and without investment limits, in all corporate debt securities eligible for investment by FPIs. This is an eligibility-based category, not permission to buy every corporate bond or every debt product.",
      "For individual Persons Resident Outside India other than NRIs and OCIs, paragraph 4 permits investment on a repatriation basis, without FPI registration, in debt instruments eligible for investment by FPIs, without investment limits or constraints. FEMA residential status and the eligible-instrument category still matter.",
      "For registered FPIs, paragraph 3 creates a Single Access Route for investment in all eligible corporate debt securities except money-market instruments. The 15% limit of outstanding corporate-bond stock, issue-wise limit and minimum residual-maturity requirement under the previous General Route are withdrawn for the new route.",
      "The Voluntary Retention Route is withdrawn for fresh investments. Existing VRR commitments continue under the previous provisions until the applicable retention period is completed; they are not automatically converted into the Single Access Route.",
      "The 2026 Directions repeal the 7 January 2025 Master Direction and the circulars, directions and guidelines consolidated in it. Users and intermediaries should use the 2026 Directions rather than relying on the superseded 2025 document for current route rules.",
      "The circular is issued to all Authorised Persons and says AD Category-I banks may bring it to their constituents’ notice. The circular does not remove requirements under other laws or permissions/approvals that may separately apply."
    ],
    "actions": [
      "If you are an NRI or OCI, note that the RBI Directions are now effective, but confirm the specific security is eligible for FPI investment and obtain the authorised intermediary’s current onboarding, custody, settlement, tax and repatriation requirements before relying on availability.",
      "If you are another individual person resident outside India, first confirm your FEMA residential status and whether the specific debt instrument is FPI-eligible. The no-FPI-registration provision does not make every debt instrument eligible.",
      "Ask the AD Category-I bank or authorised intermediary to identify the applicable paragraph of the 2026 Directions and its operational process. The circular does not itself guarantee that every platform has completed system changes.",
      "If you already have an FPI investment under VRR, retain the original commitment and retention-period records. Existing VRR positions continue under their previous terms until the applicable retention period ends; fresh VRR investment is no longer permitted.",
      "Do not rely on the superseded 2025 Master Direction as the current consolidated rule. Use the 2026 Directions and check any other applicable FEMA, tax, custody, settlement and security-specific requirements."
    ],
    "limits": "Announcement and operative circular date: 4 December 2026. Independent recheck: 5 December 2026. Circular RBI/2026-27/325 says the 2026 Directions take effect immediately on 4 December; this corrects the 4 December announcement-only article status. NRIs/OCIs: repatriation-basis access without FPI registration or investment limits is limited to corporate debt securities eligible for FPI investment. Other individual PROIs: repatriation-basis access without FPI registration or investment limits is limited to debt instruments eligible for FPI investment. Registered FPIs: the Single Access Route covers eligible corporate debt securities but excludes money-market instruments; the prior 15% outstanding-stock cap, issue-wise limit and minimum residual maturity requirement are withdrawn for this route. VRR is withdrawn for fresh investment; existing commitments remain under prior terms until their retention period ends. The 2025 Master Direction and consolidated circulars are repealed. The circular does not disapply other laws or separate permissions/approvals, and does not establish a universal platform onboarding process, tax outcome, custody/settlement arrangement or guarantee of transaction acceptance."
  },
  {
    slug: 'rbi-fx-customer-support-and-historic-fdi-records-january-2027',
    title: 'RBI adds new forex customer-support channels from 1 January 2027 and digitises older FDI records',
    summary: 'From 1 January 2027, RBI will add walk-in, email and virtual customer-interface channels for foreign-exchange and cross-border queries. Companies can also request digitised FC-GPR records filed from June 2000 through August 2018 via their AD bank on FIRMS.',
    category: 'Banking',
    checkedAt: '2026-12-04',
    publishedAt: '2026-12-04',
    announcementDate: '2026-12-04',
    eventDate: '2027-01-01',
    dateLabel: 'RBI customer-service and historic-record facilities start 1 January 2027',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118',
    sourceLabel: 'RBI Statement on Developmental and Regulatory Policies, 4 December 2026, Press Release 2026-2027/1640',
    sourceLocation: 'RBI statement dated 4 December 2026, paragraphs 4–5: new Foreign Exchange Department customer-interface channels effective 1 January 2027; digitised FC-GPR records from 1 June 2000 to 31 August 2018 retrievable from 1 January 2027 through an online request to the AD bank on FIRMS; separate Account Aggregator expansion remains subject to draft amendments.',
    additionalSources: [
      { url: 'https://firms.rbi.org.in/', label: 'RBI Foreign Investment Reporting and Management System (FIRMS): official portal; AD bank is the first point of contact for filings and related requests' },
      { url: 'https://www.rbi.org.in/scripts/ReportingPlaform.aspx', label: 'RBI list of official reporting portals, including FIRMS' },
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64118', label: 'RBI primary announcement with the precise service hours, channels, commencement date and historic FC-GPR date range' }
    ],
    audience: 'Indian residents and businesses handling foreign-exchange or cross-border transactions with RBI, and Indian companies that received FDI and may need historical FC-GPR acknowledgements for compliance, dividend or sale-proceeds/repatriation records.',
    facts: [
      'RBI announced these measures on 4 December 2026 in its Statement on Developmental and Regulatory Policies. The new customer-interface arrangements for cross-border and foreign-exchange matters are scheduled to take effect on 1 January 2027; they are not available under the new format on the announcement date.',
      'From 1 January 2027, RBI says its Foreign Exchange Department (FED) will provide a walk-in help desk for one hour, 3:30 pm to 4:30 pm, on all working days at the RBI Central Office and all FED Regional Offices. This is a short daily interface window, not a 24-hour helpline or a promise that every query will be resolved during the visit.',
      'RBI also says it will hold quarterly engagement sessions with trade bodies and associations, assign dedicated email IDs for the various FED offices, and offer a one-hour virtual interface with the FED Central Office once a month. RBI says details of the virtual meetings and email contacts will be published on its website. Those specific email addresses and meeting schedules were not included in the 4 December announcement and should be checked on RBI’s website before use.',
      'The new FED interface channels are additional to existing channels for queries, approvals, complaints and grievances, including PRAVAAH and RBI’s Complaint Management System (CMS). The announcement does not say that existing portals are being replaced or that a customer obtains an automatic approval, compensation or favourable outcome by contacting the FED.',
      'RBI separately says physical FC-GPR filings made between 1 June 2000 and 31 August 2018 have been digitised. FC-GPR is a reporting form used by Indian companies receiving foreign direct investment. From 1 January 2027, users can access those past records and receive an electronic Foreign Investment Acknowledgement (e-FIA) by submitting an online request to their Authorised Dealer (AD) bank on the FIRMS portal.',
      'The RBI FIRMS portal identifies the AD bank as the first point of contact for filings; the new announcement likewise routes the historic-record request through the AD bank on FIRMS. Companies should therefore start with the AD bank associated with their reporting rather than assume that a walk-in FED help desk can retrieve or certify a specific company record.',
      'A separate measure announced on 4 December proposes expanding the Account Aggregator framework to include jointly held deposit accounts and accounts of legal entities. RBI says draft amendment directions will be issued for stakeholder consultation in due course. No commencement date or currently available joint-account sharing facility was announced; this proposal is not yet an operational change.'
    ],
    actions: [
      'For a foreign-exchange or cross-border query, use the existing RBI channels and your AD bank now. From 1 January 2027, check RBI’s official website for the dedicated FED email IDs and virtual-meeting schedule before relying on a new contact.',
      'If visiting an RBI FED office from 1 January, plan around the stated 3:30 pm–4:30 pm working-day help-desk window and verify the relevant office address and public-entry arrangements on RBI’s website first.',
      'If your Indian company received FDI and needs an FC-GPR acknowledgement filed from 1 June 2000 through 31 August 2018, contact the relevant AD bank and prepare the company/FIRMS details needed for an online request from 1 January 2027.',
      'Retain the original FC-GPR filing references, AD-bank correspondence and supporting transaction records. The announcement establishes digitisation and an access route, but does not guarantee that every historical filing will be found without correct identifying details.',
      'Do not treat the separate Account Aggregator joint-account proposal as live. Wait for RBI’s draft amendment, final instructions and implementation details before expecting a joint deposit account to appear in an AA consent flow.'
    ],
    limits: 'Announcement and independent check date: 4 December 2026. Effective date for the new FED customer-interface arrangements: 1 January 2027. The walk-in desk is stated to operate for one hour, 3:30 pm–4:30 pm, on working days at the RBI Central Office and FED Regional Offices; dedicated email IDs and monthly virtual-meeting details are to be published later by RBI. The quarterly sessions are for trade bodies/associations. These channels supplement rather than replace PRAVAAH, CMS or the customer’s AD bank. Digitised historic FC-GPR records cover filings from 1 June 2000 through 31 August 2018; access/e-FIA requests begin 1 January 2027 and must be submitted online to the AD bank on FIRMS. This does not establish that every record will be immediately retrievable or that a missing record, repatriation, dividend or sale-proceeds claim is automatically approved. The Account Aggregator expansion to joint deposit accounts and legal-entity accounts is only a proposal pending draft amendments; no effective date or current availability is stated. No FEMA entitlement, transaction approval, compensation or grievance outcome is changed or guaranteed by this announcement.'
  },

  {
    slug: 'rbi-policy-repo-rate-increased-6-percent-december-2026',
    title: 'RBI raises policy repo rate by 50 bps to 6.00%: what floating-rate borrowers should check',
    summary: 'The MPC raised the policy repo rate from 5.50% to 6.00% with immediate effect on 4 December 2026. The change can affect repo-linked floating-rate bank loans at their contractual reset; it does not automatically raise every loan rate or EMI by 50 bps.',
    category: 'Banking',
    checkedAt: '2026-12-04',
    publishedAt: '2026-12-04',
    announcementDate: '2026-12-04',
    eventDate: '2026-12-04',
    dateLabel: 'New policy repo rate effective immediately',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116',
    sourceLabel: 'RBI Monetary Policy Statement, 2026-27: MPC Resolution dated 4 December 2026, Press Release 2026-2027/1638',
    sourceLocation: 'RBI resolution dated 4 December 2026, paragraphs 1–2 and 8–13: 50-basis-point increase from 5.50% to 6.00%, revised SDF/MSF/Bank Rate, calibrated-tightening stance and voting record. RBI Standing Liquidity Facility notification RBI/2026-27/323 confirms immediate effect.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13776&Mode=0', label: 'RBI Standing Liquidity Facility for Primary Dealers, 4 December 2026: confirms the policy repo rate rose from 5.50% to 6.00% with immediate effect' },
      { url: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13149', label: 'RBI Commercial Banks – Interest Rates on Advances Directions, 2025: benchmark definitions, floating-rate loan pricing and spread framework' },
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11677', label: 'RBI External Benchmark Based Lending circular, 4 September 2019: permitted external benchmarks, at-least-quarterly reset and transition treatment for existing MCLR/Base Rate/BPLR loans' },
      { url: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12529', label: 'RBI Reset of Floating Interest Rate on EMI-based Personal Loans, updated 1 October 2025: borrower communication, EMI/tenor choices, optional fixed-rate switch where offered, prepayment and quarterly statements' },
      { url: 'https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/FAQRFIR10012025.pdf', label: 'RBI FAQ, updated 1 October 2025: reset options apply to equated-instalment personal loans irrespective of internal or external benchmark' },
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63742', label: 'RBI October 2026 MPC resolution: previous policy repo rate of 5.50%, effective 7 October 2026' }
    ],
    audience: 'Borrowers with floating-rate retail/personal loans from banks, especially those whose contractual benchmark is the RBI policy repo rate. RBI’s external-benchmark framework applies to specified new floating-rate bank retail/personal loans; the change does not mean every loan, lender, borrower or EMI changes immediately.',
    facts: [
      'The Monetary Policy Committee met from 2 to 4 December 2026 and announced its decision on 4 December. It voted to raise the policy repo rate by 50 basis points, from 5.50% to 6.00%, with immediate effect. The previous 5.50% rate had been set in the 7 October 2026 policy resolution.',
      'With the repo-rate increase, RBI states that the standing deposit facility (SDF) rate is 5.75%, while the marginal standing facility (MSF) rate and Bank Rate are 6.25%. The MPC retained the stance of calibrated tightening. The decision is a policy-rate change, not a direction requiring every lender to raise every customer rate by exactly 0.50 percentage point.',
      'The actual customer rate depends on the benchmark written into the sanction letter or loan agreement and the contractual spread. RBI’s 2025 Commercial Banks – Interest Rates on Advances Directions define external benchmarks to include the policy repo rate, specified three-month and six-month Treasury-bill yields and other FBIL-published market rates; those Directions apply to commercial banks other than Small Finance Banks, Payments Banks and Local Area Banks. The 2019 external-benchmark circular separately covers scheduled commercial banks excluding RRBs, all Small Finance Banks and all Local Area Banks. It requires new floating-rate personal/retail loans (such as housing and auto loans) extended by banks from 1 October 2019 to be linked to one of the permitted external benchmarks. Check your lender category and loan contract rather than assuming every loan uses repo.',
      'The 2019 external-benchmark circular requires the interest rate under an external benchmark to reset at least once in three months. The date on which a borrower sees a change therefore depends on the loan’s reset terms and the benchmark actually used. Banks add the contractual spread to the reference benchmark; this policy announcement does not disclose or change an individual borrower’s spread.',
      'Existing loans linked to MCLR, Base Rate or BPLR are not automatically converted to repo-linked loans by this policy decision; the 2019 circular says they continue under the existing benchmark until repayment or renewal. It also provides a no-fee external-benchmark switch, apart from reasonable administrative/legal costs, for borrowers eligible under the extant rules to prepay without charges; other existing borrowers may switch at mutually acceptable terms. This is separate from a direct repo-linked reset.',
      'RBI’s 2023 reset framework, updated in 2025, applies to equated-instalment personal loans irrespective of whether the loan uses an external or internal benchmark. At a rate reset, the lender must provide the choice of increasing the EMI, extending the number of instalments or combining both, and the borrower may prepay part or all of the loan subject to applicable instructions. A switch to fixed rate is available only where the lender offers it under its Board-approved policy; applicable switching or administrative charges must be disclosed. The framework also requires communication of rate-driven EMI/tenor changes and quarterly loan statements.',
      'The December policy statement says headline CPI inflation reached 6.1% in October 2026, above the upper tolerance level, and that the inflation outlook had been revised upwards. It also says the quantum and duration of the tightening cycle remain uncertain and will depend on incoming data. The MPC minutes for this meeting are scheduled for publication on 18 December 2026.'
    ],
    actions: [
      'Read your sanction letter, Key Facts Statement and latest loan statement. Identify whether the loan is fixed-rate or floating-rate and, if floating, whether its benchmark is RBI repo, a Treasury-bill/FBIL benchmark, MCLR, Base Rate or another contractual reference rate.',
      'If the loan is repo-linked, note the contractual reset date and ask the lender to confirm the revised benchmark, spread, resulting annualised rate and the date the change will apply to your account. Do not assume the EMI changes on 4 December itself.',
      'When the lender communicates a reset for an equated-instalment personal loan, compare the offered EMI increase and/or tenure-extension options. The RBI framework applies irrespective of whether the loan is linked to an external or internal benchmark. A fixed-rate switch is not universal; ask whether the lender offers it and what disclosed charges apply.',
      'Check the next quarterly loan statement for the annualised rate, EMI, principal and interest recovered, and number of instalments remaining. If the lender’s communicated change does not match the benchmark and reset clause in your documents, raise the discrepancy with the lender using the loan account reference.'
    ],
    limits: 'Announcement and independent source-check date: 4 December 2026. The new RBI policy repo rate is 6.00% from 4 December 2026, up 50 basis points from 5.50%; RBI confirms immediate effect. This is not an automatic 50-basis-point increase for every loan or an immediate EMI change for every borrower. Direct transmission depends on the benchmark and reset clause in the loan contract. New floating-rate bank retail/personal loans may use permitted external benchmarks including repo, specified Treasury-bill yields or other FBIL market benchmarks; existing MCLR/Base Rate/BPLR loans continue under their existing benchmark until repayment or renewal, subject to RBI transition provisions. Fixed-rate loans are governed by their fixed-rate terms. RBI’s 2019 external-benchmark circular covers scheduled commercial banks excluding RRBs, all Small Finance Banks and all Local Area Banks; the 2025 Commercial Banks – Interest Rates on Advances Directions exclude Small Finance Banks, Payments Banks and Local Area Banks. The separate 2023 EMI-reset framework applies to equated-instalment personal loans irrespective of internal or external benchmark and covers scheduled commercial banks, RRBs, UCBs, co-operative banks and NBFCs including HFCs. Fixed-rate conversion is only where the lender offers it under its Board-approved policy. No individual rate, EMI, savings or total-interest impact is calculated or guaranteed. The next MPC minutes are scheduled for 18 December 2026; future policy moves are uncertain.'
  },
  {
    slug: 'rbi-cross-border-fx-service-disclosures-december-2026',
    title: 'RBI makes bank-wise cross-border and forex service requirements easier to compare',
    summary: 'RBI says Authorised Dealer Category-I banks now publish standardised service details on their homepages, including required documents, charges, processing time, approval authority and an appeal contact for rejection or delay. FEDAI also hosts bank-specific links.',
    category: 'Banking',
    checkedAt: '2026-12-04',
    publishedAt: '2026-12-04',
    announcementDate: '2026-12-03',
    eventDate: '2026-12-03',
    dateLabel: 'RBI disclosure update announced',
    statusLabel: 'Clarification checked',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64111',
    sourceLabel: 'RBI Press Release 2026-2027/1633: Transparency in Cross-border and FX Transactions — Disclosure by ADs',
    sourceLocation: 'RBI press release dated 3 December 2026, paragraphs 1–4: scope of AD Category-I banks, standardised disclosure fields, prominent homepage link, FEDAI directory and continuing update responsibility.',
    additionalSources: [
      { url: 'https://www.fedai.org.in/InnerPageContent.aspx?Cid=19&SCid=0&SSCid=0', label: 'FEDAI FX Policies & Charges of Banks: bank-specific links for daily FX card rates, FX/trade charges, documentation, processes and turnaround timelines; information maintained by member banks' },
      { url: 'https://www.fedai.org.in/UploadPopupPageFiles/NewsletterNov2026.pdf', label: 'FEDAI November 2026 Newsletter: description of the enhanced FX Policies & Charges of Banks information hub' }
    ],
    audience: 'Retail customers and small businesses using an RBI-authorised AD Category-I bank for personal remittances, overseas investments, exports, imports, foreign direct investment or external commercial borrowings. This is not a blanket statement about every bank, money changer, forex app or unauthorised platform.',
    facts: [
      'RBI announced the disclosure update on 3 December 2026. It says Authorised Dealer Category-I banks (AD I banks), which it authorises under FEMA to facilitate specified cross-border and foreign-exchange transactions, have been advised to publish a prominent link on their website homepages to standardised service information. RBI says the information is now available on the homepages of all AD I bank websites.',
      'For each covered service, the standardised table is to show five practical items: documents required; charges levied; time taken for approval or processing; the authority that approves the transaction; and the authority to which a customer may appeal if the transaction is rejected or delayed.',
      'The RBI release identifies exports, imports, foreign direct investment, overseas investments, personal remittances and external commercial borrowings among the relevant service areas. The exact service list, documents, charges, processing time and approval route can differ by transaction and bank; the customer should open the relevant service row rather than assume one schedule applies to every transfer.',
      'RBI also points customers to the Foreign Exchange Dealers’ Association of India (FEDAI) homepage, under “FX Policies & Charges of Banks”, where bank-specific links are listed. FEDAI says the linked information is published and maintained directly by the respective member banks and is subject to periodic updates.',
      'This is a transparency and access-to-information update. The RBI press release does not announce a cap on forex charges, a common processing-time guarantee, a new remittance allowance, a change to FEMA eligibility, or a universal approval right. The appeal authority shown in a bank’s table is not a promise that every rejected transaction must be approved.',
      'The RBI release is dated 3 December 2026 and says the disclosures are now available; it does not specify a separate future commencement date. Banks have been advised to keep the information complete and updated at all times.'
    ],
    actions: [
      'Before initiating a covered cross-border or FX service, open your AD Category-I bank’s official homepage and locate its “FX Policies & Charges”, “Cross-border transactions” or equivalent disclosure link. If you cannot find it, use FEDAI’s bank-specific directory and confirm the destination is the bank’s own website.',
      'For the exact service you need, compare the required documents, bank charges, stated processing/approval time, approving authority and appeal contact. Save or download the relevant bank page on the date you make the request so you can refer to the version shown then.',
      'Ask the bank to identify any additional transaction-specific documents, intermediary or correspondent-bank charges, exchange-rate margin and dependencies that are not clear from the table. Do not assume the listed bank charge is necessarily the entire cost of a cross-border transaction.',
      'If a request is rejected or delayed, first use the authority/contact stated in the bank’s disclosure and retain the application reference and correspondence. Check the applicable RBI complaint route separately if the issue remains unresolved; the table itself does not create an automatic approval or compensation entitlement.'
    ],
    limits: 'Announcement date: 3 December 2026. Independently checked: 4 December 2026. RBI says standardised disclosures are now available on AD Category-I bank homepages; it does not specify a separate effective date. Scope is AD I banks and their covered cross-border/FX services, including exports, imports, FDI, overseas investments, personal remittances and ECBs. The five disclosure fields are documents, charges, processing/approval time, approving authority and appeal authority for rejection/delay. FEDAI provides bank-specific links, while member banks maintain their own information and may update it. This is not a fee cap, exchange-rate guarantee, processing-time SLA, new FEMA permission, remittance limit change or guaranteed approval. Service-specific terms, correspondent/intermediary costs and exchange-rate margins may require separate confirmation.'
  },
  {
    slug: 'sebi-advisory-unregulated-products-foreign-securities-december-2026',
    title: 'SEBI warns about unregulated investments and overseas trading-account risks',
    summary: 'A 2 December advisory reiterates that disputes involving unregulated products and trades executed on overseas platforms may fall outside SEBI and Indian exchange investor-protection and grievance channels. Investors are urged to secure accounts and review statements and data-sharing consents.',
    category: 'Markets',
    checkedAt: '2026-12-03',
    publishedAt: '2026-12-03',
    announcementDate: '2026-12-02',
    eventDate: '2026-12-02',
    dateLabel: 'SEBI advisory issued',
    statusLabel: 'Investor advisory',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1796222224123.pdf',
    sourceLabel: 'SEBI Press Release 79/2026: Advisory regarding Investment in Unregulated Products, including Foreign Securities',
    sourceLocation: 'SEBI two-page press release dated 2 December 2026, page 1: overseas-platform trades fall outside SEBI jurisdiction; page 2: unavailable investor-protection and SCORES/ODR recourse, account-security steps.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/dec-2026/advisory-regarding-investment-in-unregulated-products-including-foreign-securities_106036.html', label: 'SEBI official press-release page, PR No. 79/2026, dated 2 December 2026' },
      { url: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=6&ssid=23', label: 'SEBI official press-release register: publication date and advisory listing' },
      { url: 'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListingAll=yes&search=Foreign', label: 'SEBI official records for earlier foreign-investment advisories and related notices' },
      { url: 'https://scores.sebi.gov.in/', label: 'SEBI SCORES investor grievance portal: scope is limited to matters within the applicable Indian securities regulatory framework' },
      { url: 'https://smartodr.in/', label: 'Exchange/depository online dispute resolution portal referenced in the SEBI advisory' }
    ],
    audience: 'Indian investors who hold, or are considering, unregulated investment products or foreign securities/derivatives offered through web portals or entities where trades are executed on overseas platforms or foreign stock exchanges. The warning is especially relevant to investors whose trading or demat accounts are maintained abroad.',
    facts: [
      'SEBI issued this advisory on 2 December 2026 after investor complaints and media reports concerning losses in foreign-securities investments held abroad following a suspected data breach and compromised trading accounts. SEBI says transactions executed on overseas platforms or foreign stock exchanges fall outside its regulatory purview and jurisdiction.',
      'The advisory reiterates earlier cautions concerning unlisted securities, digital gold (Digi Gold), foreign derivative products and overseas-platform transactions. It specifically warns that disputes from such participation do not receive investor-protection benefits under SEBI or recognised Indian stock exchanges.',
      'For the transactions described in the advisory, investors should not assume access to SEBI’s SCORES grievance-redressal mechanism or the exchange/depository online dispute-resolution portal. The availability of a complaint route depends on the product, intermediary, execution venue and applicable Indian regulatory jurisdiction.',
      'This is not a statement that every investment in a foreign company or every cross-border holding is automatically illegal. The advisory addresses unregulated products and transactions executed on overseas platforms; the legal and regulatory treatment of a particular arrangement must be assessed on its actual structure and applicable rules.',
      'SEBI recommends safeguarding login credentials, enabling multi-factor authentication on trading and demat accounts, regularly reviewing account statements and trade confirmations, checking data-sharing consents, never sharing OTPs or passwords, and promptly reporting unauthorised account activity to the concerned authorities.',
      'The advisory does not announce a new effective date, compensation scheme, recovery process or guarantee that a reported loss will be reimbursed. It is a risk and jurisdiction warning, not an individual determination of liability or claim eligibility.'
    ],
    actions: [
      'Before using an investment app or portal, identify the legal entity, regulator, execution venue, custody arrangement and complaint mechanism. Do not assume an Indian-facing website or rupee payment creates SEBI or exchange investor protection.',
      'For existing trading or demat accounts, enable multi-factor authentication, use unique credentials, review recent statements and trade confirmations, and check which third parties have data-sharing access.',
      'Never disclose OTPs, passwords or recovery codes. If you notice an unauthorised transaction or account access, promptly contact the platform/custodian and the relevant authorities through their official channels; preserve statements and transaction confirmations.',
      'If a dispute concerns an Indian SEBI-regulated intermediary or recognised exchange transaction, check whether the matter falls within the applicable SCORES or exchange/depository ODR process. Do not assume those channels cover a transaction executed wholly on an overseas platform.'
    ],
    limits: 'Announcement date: 2 December 2026. Checked: 3 December 2026. This is an investor advisory, not a new ban or commencement notification. SEBI says transactions executed on overseas platforms/foreign stock exchanges fall outside its jurisdiction and identifies the absence of SEBI/recognised-exchange investor-protection benefits and SCORES/exchange ODR recourse for the described unregulated transactions. The advisory does not establish that every foreign security holding is unlawful, nor does it determine the legal status of every cross-border structure. Product, intermediary, execution venue, custody and applicable law matter. No recovery entitlement, compensation, refund process or claim outcome is inferred. Security recommendations are limited to the steps stated by SEBI: MFA, credential protection, statement/trade-confirmation review, consent review and prompt reporting of unauthorised activity.'
  },
  {
    slug: 'rbi-proposes-nbfc-hfc-deposit-maturity-and-premature-repayment-changes-april-2027',
    title: 'RBI proposes new NBFC deposit maturity instructions and revised premature-repayment interest',
    summary: 'RBI’s 2 December drafts propose clearer maturity instructions and revised early-repayment interest for public deposits at deposit-taking NBFCs, with related HFC alignment. The drafts are not final; comments close 24 December 2026 and proposed commencement is 1 April 2027.',
    category: 'Bank deposits',
    checkedAt: '2026-12-03',
    publishedAt: '2026-12-03',
    announcementDate: '2026-12-02',
    eventDate: '2027-04-01',
    dateLabel: 'Proposed commencement if finalised',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64105',
    sourceLabel: 'RBI Press Release 2026-2027/1627: draft amendments to NBFC and HFC public-deposit directions',
    sourceLocation: 'RBI press release dated 2 December 2026, paragraphs 1–3; linked draft NBFC amendment paragraphs 4–5 and draft HFC amendment paragraphs 4–5.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5237', label: 'RBI Draft NBFC Public Deposits Amendment Directions, 2026: maturity instructions, designated bank account and proposed premature-repayment interest table' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5236', label: 'RBI Draft HFC Fourth Amendment Directions, 2026: proposed alignment of HFC premature-repayment provisions' },
      { url: 'https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12958', label: 'Current RBI NBFC Acceptance of Public Deposits Directions, 2025, updated 15 April 2026: applicability, three-month lock-in, emergency and death exceptions, current interest table and uninsured-deposit disclosure' },
      { url: 'https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12939', label: 'Current RBI Housing Finance Companies Directions, 2025: existing HFC premature-repayment table and maturity-instruction provisions' },
      { url: 'https://www.rbi.org.in/scripts/Bs_Connect2Regulate.aspx', label: 'RBI Connect 2 Regulate: official channel for consultation feedback' }
    ],
    audience: 'Existing and prospective depositors in RBI-authorised deposit-taking NBFCs (NBFC-D) and deposit-taking housing finance companies (HFCs). These proposals do not apply to every NBFC, and they do not turn an ordinary loan or bond into an insured bank deposit.',
    facts: [
      'RBI announced both draft amendments on 2 December 2026 and invited comments from NBFCs, HFCs, members of the public and other stakeholders until 24 December 2026. The drafts propose commencement from 1 April 2027, but they are consultations, not final operative directions. Existing rules continue unless and until RBI issues final directions.',
      'The NBFC draft applies to deposit-taking NBFCs registered with RBI and the deposit-taking HFC category covered by the 2025 directions. The HFC draft separately amends the Housing Finance Companies Directions. Non-deposit-taking NBFCs are not thereby authorised to accept public deposits.',
      'For NBFC deposits, the current rule already requires an intimation of maturity at least 14 days before maturity. The draft would additionally require maturity instructions to be obtained when a deposit is accepted or renewed, permit the depositor to change those instructions during the deposit term, and remit the maturity amount to the depositor’s designated bank account where there is no specific instruction or the instruction is repayment. The NBFC draft also asks firms to obtain designated bank-account details for existing deposits where those details are missing, within six months of issuance; the draft leaves the exact calendar date blank.',
      'For an NBFC public deposit repaid at the depositor’s request after three months but before six months, the draft proposes a maximum interest rate of 4% per annum for an individual depositor and no interest for other depositors. Under the current NBFC directions, the corresponding three-to-six-month band pays no interest. The proposed 4% is a ceiling, not a guaranteed rate or an unconditional right to withdraw. Under current paragraph 36, a non-problem NBFC may permit premature repayment at its discretion and, where the deposit terms allow it, must repay after the three-month lock-in when the depositor requests it; the draft does not turn every deposit into an unconditional early-exit facility.',
      'For an NBFC deposit repaid after six months but before maturity, the draft proposes interest one percentage point below the rate applicable to a public deposit for the period it ran; if no rate is specified for that period, the fallback would be two percentage points below the NBFC’s minimum public-deposit rate. The current NBFC directions use a two-percentage-point reduction, with a three-percentage-point fallback. The final amount would still depend on the deposit contract and applicable final directions.',
      'The NBFC draft also proposes adding wording to the death-related exception in the three-month lock-in provision so that repayment in that circumstance carries interest at the contracted rate up to the repayment date. The existing three-month lock-in, death documentation requirement and separate emergent-expense provisions remain relevant; the draft does not create a general right to break every deposit during the lock-in.',
      'For HFCs, the current directions already contain a three-to-six-month maximum of 4% per annum for individuals and no interest for other depositors, and a one-percentage-point reduction after six months with a two-percentage-point fallback. The HFC draft proposes replacing its separate paragraph with a reference to the NBFC premature-repayment paragraph. On the published draft wording, this appears primarily to align the text rather than introduce the same numerical change proposed for NBFCs. The existing HFC note already provides for maturity payment to the designated account when no specific maturity instruction exists.',
      'RBI’s current NBFC deposit directions require deposit advertisements to state that the deposits solicited are not insured and say RBI does not guarantee the company’s financial soundness or repayment. These draft changes do not create DICGC cover. A depositor should distinguish an RBI-regulated deposit-taking NBFC/HFC from a bank deposit protected under the DICGC framework.'
    ],
    actions: [
      'If you hold a public deposit with a deposit-taking NBFC or HFC, keep the signed deposit receipt, current maturity instruction and designated bank-account details together. Check that the account is in the depositor’s name and ask the company to confirm the recorded maturity instruction; the proposed changes are not yet in force.',
      'Before requesting premature repayment, check the deposit contract, lock-in date, depositor category, emergency/death provisions and whether the company is a problem NBFC. Do not assume the draft 4% ceiling or proposed one-percentage-point reduction is already payable.',
      'If you are comparing a new company deposit, verify that the company is specifically authorised to accept public deposits, review its current credit rating and read the advertisement/application disclosures. Do not treat RBI regulation as a repayment guarantee or assume DICGC insurance.',
      'Public comments on both drafts are invited until 24 December 2026 through RBI Connect 2 Regulate or the contact route stated in the RBI release. Any final direction and its actual commencement wording should be checked before relying on the proposed 1 April 2027 date.'
    ],
    limits: 'Checked 3 December 2026. RBI announcement date: 2 December 2026. Public-comment deadline: 24 December 2026. Proposed commencement: 1 April 2027, subject to finalisation. The NBFC draft changes the three-to-six-month premature-repayment interest band from the current no-interest rule to a proposed maximum 4% p.a. for individuals (no interest for other depositors), and reduces the post-six-month rate deduction from 2% to 1% (fallback 3% to 2%). It also adds maturity-instruction and designated-account requirements and proposed contracted-rate interest for the death exception. The HFC draft largely aligns its wording with the NBFC paragraph; the existing HFC rate table already contains the same proposed numerical rates. Existing three-month lock-in, death and emergent-expense exceptions, problem-NBFC limits, contract conditions and deposit-taking authorisation remain material. The draft’s six-month deadline for obtaining missing bank details is left as a blank calendar date. NBFC/HFC company deposits are not DICGC-insured by these proposals; no repayment guarantee, automatic premature-withdrawal entitlement or customer-specific payout is inferred.'
  },

  {
    slug: 'rbi-extends-nasik-jilha-mahila-vikas-bank-directions-march-2027',
    title: 'RBI extends Nasik Jilha Mahila Vikas Sahakari Bank directions to 9 March 2027',
    summary: 'RBI has extended its existing directions on this Nashik co-operative bank through 9 March 2027, subject to review. The original ₹35,000 total-depositor withdrawal cap and other terms continue; the extension is not a declaration that the bank’s financial position is satisfactory.',
    category: 'Bank deposits',
    checkedAt: '2026-12-02',
    publishedAt: '2026-12-02',
    announcementDate: '2026-12-02',
    eventDate: '2027-03-09',
    dateLabel: 'Extended directions end · close of business',
    statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64101',
    sourceLabel: 'RBI Press Release 2026-2027/1623: extension of directions on Nasik Jilha Mahila Vikas Sahakari Bank Ltd., Nasik',
    sourceLocation: 'RBI press release dated 2 December 2026, paragraphs 1–4: further three-month extension from close of business on 9 December 2026 to close of business on 9 March 2027, subject to review; other terms remain unchanged; extension is not an indication that RBI is satisfied with the bank’s financial position.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61785', label: 'RBI Press Release 2025-2026/1669 dated 9 December 2025: original directions, ₹35,000 total-depositor withdrawal cap, operating restrictions and DICGC statement' },
      { url: 'https://www.dicgc.org.in/sites/default/files/2025-02/dicgc-information-booklet.pdf', label: 'DICGC Information Booklet: ₹5 lakh ceiling, same-right/same-capacity aggregation across branches, loan set-off and willingness guidance for banks under All Inclusive Directions' },
      { url: 'https://www.dicgc.org.in/FAQs', label: 'DICGC current FAQs: ₹5 lakh maximum including principal and interest, branch aggregation in the same right/capacity, and loan set-off' },
      { url: 'https://www.dicgc.org.in/guide-to-deposit-insurance', label: 'DICGC current Guide to Deposit Insurance: covered deposit types, exclusions and same-capacity aggregation examples' }
    ],
    audience: 'Depositors and account holders of Nasik Jilha Mahila Vikas Sahakari Bank Ltd., Nasik. This is a bank-specific RBI direction and does not apply to other co-operative banks or ordinary RBL Bank customers.',
    facts: [
      'RBI announced on 2 December 2026 that it has extended the existing Section 35A read with Section 56 directions on Nasik Jilha Mahila Vikas Sahakari Bank Ltd., Nasik, for a further three months: from the close of business on 9 December 2026 through the close of business on 9 March 2027, subject to review. The original directive was dated 8 December 2025 and took effect from the close of business on 9 December 2025.',
      'The 2 December extension says all other terms and conditions of the existing directive remain unchanged. Under RBI’s original 9 December 2025 public notice, the bank was directed to permit withdrawals not exceeding ₹35,000 of a depositor’s total balance across savings, current or any other account. This is a total-depositor limit, not ₹35,000 for each separate account.',
      'The original directions also restrict the bank, without prior written RBI approval, from granting or renewing loans and advances, making investments, incurring liabilities including accepting fresh deposits, disbursing payments and disposing of assets, except as permitted in the directive. The extension does not announce a general relaxation of those terms.',
      'RBI says the latest extension or modification should not by itself be construed as meaning that it is satisfied with the bank’s financial position. The original RBI notice also clarified that the directions should not be construed as cancellation of the bank’s banking licence; the bank continues banking business subject to the restrictions.',
      'The original RBI notice says eligible depositors would be entitled to a DICGC deposit-insurance claim up to ₹5 lakh in the same capacity and same right, subject to the DICGC Act, submission of willingness and due verification. DICGC’s current FAQ and Information Booklet explain that the ₹5 lakh ceiling includes principal and interest, accounts in the same right and capacity across all branches of the same bank are clubbed, and loans with interest are set off before claim settlement.',
      'For banks placed under All Inclusive Directions with withdrawal restrictions, DICGC advises depositors to contact the bank, submit the applicable willingness form with alternate bank details and required documents, and follow the cut-off date communicated to the bank. The 2 December RBI extension itself does not announce a new DICGC claim deadline, individual claim acceptance, payment date or reopening of any claim window.'
    ],
    actions: [
      'If you hold an account at this bank, read the bank’s latest displayed RBI directions and contact bank officials before planning withdrawals or relying on the account for a payment. Do not assume the ₹35,000 limit applies separately to each account.',
      'If you are seeking information about DICGC cover, ask the bank for the current willingness-declaration instructions and any cut-off date communicated by DICGC. Keep relevant passbooks, deposit receipts, statements and loan records for reconciliation; do not assume the extension itself creates a new claim window or guarantees an immediate payment.',
      'Do not treat this extension as a clean bill of health, a licence cancellation or a relaxation of the restrictions. Check for a later RBI notice before relying on 9 March 2027 as an unconditional end date, because the extension is subject to review.'
    ],
    limits: 'Checked 2 December 2026. Announcement date: 2 December 2026. The existing directions were originally issued on 8 December 2025 and took effect at close of business on 9 December 2025. The latest three-month extension runs from close of business on 9 December 2026 to close of business on 9 March 2027, subject to review. The latest notice says all other terms remain unchanged; the ₹35,000 total-depositor withdrawal cap and operating restrictions are stated in the original RBI notice, not repeated in the extension. The original RBI notice describes DICGC cover only for eligible depositors, up to ₹5 lakh in the same capacity and same right, subject to willingness and verification. DICGC aggregates accounts in the same right/capacity across branches and applies loan set-off. The 2 December extension does not specify a new DICGC cut-off, individual claim status or payment date. The RBI’s financial-position caveat remains explicit; no cause beyond the RBI’s stated supervisory concerns is inferred.'
  },

  {
    slug: 'rbi-proposes-wilful-defaulter-threshold-50-lakh-april-2027',
    title: 'RBI draft proposes ₹50 lakh wilful-defaulter threshold from April 2027',
    summary: 'RBI’s 2 December draft proposes raising the threshold for classifying and reporting wilful defaulters at commercial banks from ₹25 lakh to ₹50 lakh prospectively, if finalised. It is not in force; public comments close on 28 December 2026. This is not a change to ordinary missed-EMI or NPA rules.',
    category: 'Banking',
    checkedAt: '2026-12-02',
    publishedAt: '2026-12-02',
    announcementDate: '2026-12-02',
    eventDate: '2026-12-28',
    dateLabel: 'Draft feedback deadline',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64107',
    sourceLabel: 'RBI Press Release 2026-2027/1629: draft Treatment of Wilful Defaulters and Large Defaulters Directions, 2026',
    sourceLocation: 'RBI press release dated 2 December 2026, paragraphs 1–5: current ₹25 lakh threshold; proposed prospective ₹50 lakh threshold from 1 April 2027; proposed one-stage classification process and Board review of material cases; consultation deadline 28 December 2026; draft scope limited to commercial banks, with separate directions for other regulated-entity categories.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5238', label: 'RBI draft Reserve Bank of India (Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters) Directions, 2026, issued for consultation' },
      { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13144', label: 'Current RBI Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters Directions, 2025: existing ₹25 lakh threshold, definition of wilful default, two-stage process and natural-justice safeguards' },
      { url: 'https://www.rbi.org.in/scripts/Bs_Connect2Regulate.aspx', label: 'RBI Connect 2 Regulate: official public-consultation platform' }
    ],
    audience: 'Borrowers and guarantors with credit facilities from commercial banks, particularly where the outstanding amount is between ₹25 lakh and ₹50 lakh, as well as bank stakeholders. This is a proposal about wilful-default classification and reporting, not a general change for every missed payment, credit-card balance, NPA or NBFC deposit. RBI says other regulated-entity categories will receive separate directions.',
    facts: [
      'RBI announced on 2 December 2026 that it had issued a draft Reserve Bank of India (Commercial Banks – Treatment of Wilful Defaulters and Large Defaulters) Directions, 2026 for public comments. Under the current 2025 Directions, a borrower or guarantor may be classified as a wilful defaulter where the outstanding amount is ₹25 lakh or above and the specified wilful-default features are established; banks must also examine the wilful-default aspect in NPA accounts at ₹25 lakh and above. RBI’s press release says the draft proposes raising the threshold for classification and reporting from ₹25 lakh to ₹50 lakh prospectively from 1 April 2027, if finalised. The press release does not separately explain every related review provision, so the full draft and any final direction control the exact scope. Until a final direction is issued and takes effect, the existing instructions remain the operative reference.',
      'The ₹25 lakh / proposed ₹50 lakh figure is not a general minimum loan size for all defaults. Under the current Directions, wilful default requires a payment or repayment default together with one or more specified features, such as a borrower having the capacity to pay but not doing so, diversion or siphoning of credit-facility funds, disposal of secured assets without the lender’s approval, or a guarantor failing to honour an invoked guarantee despite having sufficient means. The Directions say classification must consider the borrower’s track record and must not be based on isolated transactions or incidents.',
      'The current process generally uses an Identification Committee followed by a separate Review Committee, with a show-cause notice, written representation and an opportunity for a personal hearing. The 2025 Directions allow non-foreign banks to use different committee compositions for lower-value credit facilities below a threshold set in the bank’s Board-approved policy; this is a committee-composition exception, not a blanket removal of the two-stage process. The current Directions also say the in-house classification proceeding does not confer a right to lawyer representation. For company borrowers/guarantors, promoters and directors are subject to specific tests; a non-whole-time, independent or nominee director is not automatically liable unless the stated consent/connivance or awareness-and-failure-to-object conditions are established. RBI’s draft press release proposes a one-stage process involving a Competent Authority under the bank’s Board-approved policy, with natural-justice safeguards, plus a Special Committee of the Board to review material cases. The release does not summarise how every detailed exception or safeguard will be worded in the final text.',
      'RBI says accounts with outstanding amounts below ₹50 lakh form about 30 per cent of wilful-default cases by number but account for about 0.6 per cent of the total outstanding liabilities of wilful defaulters. The release cites this distribution and banks’ operational challenges as reasons for proposing the higher threshold.',
      'The consultation draft is being issued for commercial banks. RBI says that, after examining feedback, final directions for other regulated-entity categories—including small finance banks, local area banks, regional rural banks, urban and rural co-operative banks, all-India financial institutions, NBFCs and asset reconstruction companies—will be issued separately. Comments on this draft may be submitted by regulated entities, other stakeholders and members of the public on or before 28 December 2026 through RBI’s Connect 2 Regulate platform or the email address specified in the press release.'
    ],
    actions: [
      'If you are a borrower or guarantor who has received a wilful-default notice, rely on the current bank notice and the Directions presently in force; do not treat the consultation draft as an operative threshold change or as a decision about your individual account.',
      'Do not confuse wilful-default classification with an ordinary missed EMI, a temporary cash-flow problem, a general NPA threshold or a credit-card late-payment fee. The current framework requires the specified intentional or deliberate features and a formal classification process.',
      'For a case-specific notice or dispute, review the bank’s stated grounds and the current RBI Directions and obtain qualified professional advice where needed. Monitor RBI’s final notification after the consultation; do not change repayment arrangements or assume a credit-record entry will be removed solely because of this draft.'
    ],
    limits: 'Checked 2 December 2026. RBI announcement date: 2 December 2026. Public-feedback deadline: 28 December 2026. Proposed effective date: 1 April 2027 only if the draft is finalised as proposed. The existing ₹25 lakh threshold remains the current reference until a final direction takes effect. The draft consultation described in RBI Press Release 2026-2027/1629 is for commercial banks; RBI says directions for other regulated-entity categories will be issued separately. This proposal concerns wilful-default classification and reporting, not ordinary payment delay, general NPA recognition, a loan write-off, debt waiver, amnesty or automatic removal of an existing credit-information entry. The press release summarises key proposals; the linked draft and any later final direction control the complete wording, exceptions and commencement.'
  },

{
    slug: 'rbi-revises-emirates-nbd-india-branch-amalgamation-april-2027',
    title: 'RBI shifts Emirates NBD India-branch amalgamation with RBL Bank to 1 April 2027',
    summary: 'RBI has replaced the earlier 1 December 2026 date with 1 April 2027 for the amalgamation of Emirates NBD Bank (P.J.S.C.)’s Indian branches into RBL Bank. The revised notice does not specify customer-level account, IFSC, card or digital-banking changes.',
    category: 'Banking',
    checkedAt: '2026-12-01',
    publishedAt: '2026-12-01',
    announcementDate: '2026-11-30',
    eventDate: '2027-04-01',
    dateLabel: 'Revised branch-amalgamation effective date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64085',
    sourceLabel: 'RBI Press Release 2026-2027/1607: Revision of Effective date of amalgamation of Indian branches of Emirates NBD Bank (P.J.S.C.) with RBL Bank Limited',
    sourceLocation: 'RBI press release dated 30 November 2026: confirms the revised effective date and states that all Indian branches of Emirates NBD Bank (P.J.S.C.) will function as branches of RBL Bank Limited from 1 April 2027.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63820', label: 'RBI Press Release 2026-2027/1342 dated 16 October 2026: original approval with the now-superseded 1 December 2026 effective date' },
      { url: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/Schemeofamalgamation16102026.pdf', label: 'RBI-sanctioned Scheme of Amalgamation for the Indian branches of Emirates NBD Bank (P.J.S.C.) with RBL Bank Limited' },
    ],
    audience: 'Customers of Emirates NBD Bank (P.J.S.C.)’s Indian branches. This notice is not a change announcement for all RBL Bank customers or for Emirates NBD customers outside India.',
    facts: [
      'On 30 November 2026, the Reserve Bank of India announced that, following a request received from the banks, it had revised the effective date of amalgamation of Emirates NBD Bank (P.J.S.C.)’s Indian branches with RBL Bank Limited from 1 December 2026 to 1 April 2027.',
      'RBI’s 16 October 2026 approval had originally set 1 December 2026 as the effective date. The 30 November revision supersedes that earlier date. RBI now states that all Indian branches of Emirates NBD Bank (P.J.S.C.) will function as branches of RBL Bank Limited with effect from 1 April 2027.',
      'The revised RBI press release does not explain why the banks requested the date change. It does not specify customer-level changes to account numbers, IFSCs, cheque books, cards, digital-banking access, standing instructions, deposit or loan contracts, fees or service channels. None of those changes should be inferred from the revised branch-amalgamation date alone.',
      'The announcement concerns the Indian branches of Emirates NBD Bank (P.J.S.C.) and their amalgamation with RBL Bank Limited. It does not say that Emirates NBD’s overseas operations are merging into RBL Bank, or that existing RBL Bank customers are subject to a new migration.'
    ],
    actions: [
      'If you are a customer of an Emirates NBD Indian branch, note 1 April 2027 as the revised effective date; the earlier 1 December 2026 date no longer applies.',
      'Do not change beneficiary details, standing instructions or payment arrangements solely because the earlier date has passed. Wait for specific instructions issued directly by the bank through its official channels.',
      'Before 1 April 2027, check official Emirates NBD and RBL Bank communications for any separately notified changes to account details, IFSC, cheques, cards, digital access or service arrangements. The RBI date revision itself does not specify those operational details.'
    ],
    limits: 'Checked 1 December 2026. RBI announcement date: 30 November 2026. The original effective date announced on 16 October was 1 December 2026; RBI revised it on 30 November to 1 April 2027. The current RBI press release confirms that all Indian branches of Emirates NBD Bank (P.J.S.C.) will function as branches of RBL Bank Limited from the revised date. It does not state the reason for the banks’ request or give customer-specific migration instructions, account-number/IFSC changes, card or digital-channel changes, fee changes, or revised terms for deposits and loans. This guide does not infer any such changes or apply the notice to RBL Bank’s existing customers or Emirates NBD’s overseas operations.'
  },

{
    slug: 'sgb-2021-22-series-ii-premature-redemption-price-december-2026',
    title: 'SGB 2021–22 Series II: RBI sets ₹12,469 per unit for 1 December premature redemption',
    summary: 'RBI set ₹12,469 per unit for SGB 2021–22 Series II due on 1 December 2026. The investor request window closed on 21 November; the price notice does not reopen it.',
    category: 'Markets',
    checkedAt: '2026-12-01',
    publishedAt: '2026-12-01',
    announcementDate: '2026-11-30',
    eventDate: '2026-11-21',
    dateLabel: 'Investor request window closed',
    updateNote: 'Checked 1 December: the RBI price for the 1 December premature-redemption date is ₹12,469 per unit for this tranche only. The 31 October–21 November request window is closed; the price announcement does not reopen it.',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64084',
    sourceLabel: 'RBI Press Release 2026-2027/1606: SGB 2021–22 Series II premature-redemption price notice',
    sourceLocation: 'RBI press release dated 30 November 2026, paragraphs 1–2: tranche, 1 December 2026 premature-redemption date, ₹12,469 per-unit price and three-business-day IBJA 999-purity gold-price basis.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416', label: 'RBI SGB premature-redemption calendar for October 2026–March 2027, row 24: issue date, 1 December due date and 31 October–21 November investor request window' },
    ],
    audience: 'Holders of SGB 2021–22 Series II, issued on 1 June 2021, who submitted a premature-redemption request for 1 December 2026 through a receiving office, NSDL, CDSL or RBI Retail Direct.',
    facts: [
      'RBI’s press release dated 30 November 2026 sets the premature-redemption price for SGB 2021–22 Series II due on 1 December 2026 at ₹12,469 per unit.',
      'The price is based on the simple average of IBJA-published closing prices for 999-purity gold on the three preceding business days: 26, 27 and 30 November 2026. It applies to this tranche and redemption date only.',
      'RBI’s 21 August 2026 calendar identifies SGB 2021–22 Series II as issued on 1 June 2021, with premature redemption due on 1 December 2026 and an investor request window from 31 October to 21 November 2026. That request window has closed.',
      'The price notice states that premature redemption may be permitted after the fifth year from issue on an interest-payment date. It does not announce a fresh request window or reopen the calendar window that closed on 21 November.',
      'The announced price does not confirm whether an individual request was accepted, the number of units accepted, the date funds will be credited or the tax treatment of a particular holding.'
    ],
    actions: [
      'If you submitted a request within 31 October–21 November, match the series and 1 June 2021 issue date on your holding record, retain the request acknowledgement and check the accepted unit count and redemption entry with the receiving office, NSDL, CDSL or RBI Retail Direct through which you hold the bond.',
      'If no request was submitted by 21 November, do not treat the 30 November price announcement as reopening the request window.',
      'Do not use ₹12,469 as a current market quote or as the redemption price for another SGB tranche; RBI’s figure is specific to SGB 2021–22 Series II for the 1 December 2026 date.'
    ],
    limits: 'Checked 1 December 2026. Announcement date: 30 November 2026. Premature-redemption date: 1 December 2026. RBI’s calendar request window was 31 October–21 November 2026 and is closed. ₹12,469 per unit applies only to SGB 2021–22 Series II for this date and is based on the specified IBJA gold-price average. The price notice does not verify an individual request, accepted units, payment-credit date or tax outcome. It does not reopen the request window and is not a current secondary-market quote.'
  },
{
    slug: 'rbi-ucb-on-tap-licensing-rules-credit-societies-november-2026',
    title: 'RBI’s new UCB licensing rules: what credit co-operative society members should know',
    summary: 'RBI’s 30 November 2026 framework lets eligible credit co-operative societies apply on-tap for an urban co-operative bank licence, but the entry bar is high: at least 10 years in existence, ₹10,000 crore in deposits, ₹300 crore net worth, CRAR of 12% and net NPA no higher than 3%. Unlike the August draft, the final rules permit registration under either the Multi-State or relevant State Co-operative Societies Act. A licence and DICGC cover are not automatic.',
    category: 'Banking',
    checkedAt: '2026-12-01',
    publishedAt: '2026-12-01',
    announcementDate: '2026-11-30',
    eventDate: '2026-11-30',
    dateLabel: 'Final guidelines issued',
    source: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13772&Mode=0',
    sourceLabel: 'RBI/DOR/2026-27/319: Urban Co-operative Banks – Licensing, Scheduling and Regulatory Classification Guidelines, 2026',
    sourceLocation: 'Sections 2–5: eligibility, shareholder approval, application, in-principle approval and licence conditions; Sections 6–10: regulatory tiers and separate Second Schedule criteria.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13771&Mode=0', label: 'RBI: separate repeal guidelines for the 2025 UCB licensing framework, issued 30 November 2026' },
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64081', label: 'RBI press release dated 30 November 2026 confirming the final on-tap licensing and repeal guidelines' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5134', label: 'RBI: 5 August 2026 draft guidelines, which limited initial-phase applications to Multi-State Co-operative Societies' },
    ],
    audience: 'Members and shareholders of credit co-operative societies that may consider conversion to an urban co-operative bank, and depositors who need to understand what the new licensing framework does and does not mean for their existing society or bank.',
    facts: [
      'RBI issued the final Urban Co-operative Banks – Licensing, Scheduling and Regulatory Classification Guidelines, 2026 on 30 November 2026. A separate repeal guideline issued the same day replaces the 2025 UCB licensing framework. The notification does not state a separate later commencement date.',
      'Only credit co-operative societies in existence for at least 10 years may apply. They must show a positive and progressive trend in operating and financial parameters over the previous five years, CRAR of at least 12%, and Net NPA no higher than 3% as at 31 March of the previous financial year.',
      'The audited financials as at 31 March of the previous financial year must show deposits of at least ₹10,000 crore and net worth of at least ₹300 crore, excluding non-banking assets. The final guidelines permit registration under either the Multi-State Co-operative Societies Act, 2002 or the respective State Co-operative Societies Act. This broadens the 5 August 2026 draft, which said that in the initial phase only societies registered under the Multi-State Act would be considered. The other eligibility and governance tests remain; no member may hold more than 5% shareholding, and RBI assesses the Board’s fit-and-proper status and past defaults.',
      'Conversion requires a shareholder resolution approved by a majority representing two-thirds of shareholders both in number and value, present in person at the meeting. Notice must be published about a month in advance, at least once a week for three consecutive weeks in at least two local newspapers, with one in a language commonly understood locally. The application requires Form IIIA and a no-objection certificate from the Central Registrar or the relevant State Registrar of Co-operative Societies.',
      'Eligible societies may apply on-tap through RBI’s PRAVAAH portal with a detailed business plan. RBI screens applications, conducts due diligence and inspection, and considers an in-principle approval. That approval is valid for 18 months unless RBI decides otherwise; it is not a banking licence. RBI says licences will be issued very selectively.',
      'Before a final licence, the society must meet IT and cybersecurity requirements, implement a full Core Banking Solution, satisfy governance and board requirements, amend its byelaws and separate from activities not permitted to a bank. RBI issues the banking licence only after it verifies compliance. The new bank must commence business within six months of licensing, or a period specified by RBI, and meet any additional conditions in the licence letter.',
      'The licence letter may require the new bank to approach DICGC for deposit-insurance cover within a timeline set by RBI. The licensing guideline does not itself grant automatic DICGC cover to a society or its existing deposits.',
      'For regulatory purposes, Tier 1 includes all unit UCBs and salary-earners’ UCBs regardless of deposit size, plus other UCBs with deposits up to ₹100 crore. Tier 2 is above ₹100 crore up to ₹1,000 crore; Tier 3 is above ₹1,000 crore up to ₹10,000 crore; Tier 4 is above ₹10,000 crore. Deposits are measured using the audited balance sheet as at 31 March of the immediately preceding financial year. A UCB moving to a higher tier may receive up to a two-year glide path for higher-tier requirements.',
      'Scheduled-bank status is separate from licensing and tier classification. A licensed UCB, other than a Salary Earners’ Bank, may apply for inclusion in the Second Schedule only if it meets the other business-authorisation criteria, maintains the minimum Tier 3 deposit level for two consecutive years, has CRAR at least three percentage points above the applicable minimum and has no major regulatory or supervisory concerns.',
      'The separate repeal guideline preserves actions taken or initiated under the 2025 framework and states that prior rights, obligations, liabilities, penalties and legal proceedings are not prejudiced. It contains a separate transition provision for approvals and acknowledgements; pending or previously approved cases should be read against the actual repeal notice rather than assumed to restart or convert automatically.',
    ],
    actions: [
      'If you are a member or shareholder, check the society’s latest audited balance sheet and five-year financial trend before treating any conversion claim as credible. The ₹10,000 crore deposit and ₹300 crore net-worth tests are minimum eligibility requirements, not a general route available to every local credit society.',
      'If a conversion proposal is announced, read the official meeting notice and resolution. Check that the two-thirds approval test is measured both by number and value of shareholders present in person, and that the required newspaper notices were published.',
      'Do not treat an application or an in-principle approval as a banking licence. Treat the entity as a co-operative society until RBI actually issues the banking licence and the bank commences business.',
      'Do not assume DICGC deposit insurance automatically follows from this guideline. RBI says the licensed bank must approach DICGC within the timeline in its licence letter; verify the institution’s actual banking and insurance status separately.',
      'Do not confuse a UCB’s regulatory tier with scheduled-bank status. Inclusion in the Second Schedule is a separate application with additional financial and supervisory tests.',
    ],
    limits: 'Checked 1 December 2026; RBI announcement and issue date 30 November 2026. The notification does not specify a separate later commencement date. This is a licensing and regulatory-classification framework, not an approval for any named society and not an automatic conversion. Eligibility is restricted by the 10-year track record, five-year trend, CRAR, Net NPA, ₹10,000 crore deposit and ₹300 crore net-worth requirements. RBI says licences will be issued very selectively. The guideline does not itself grant DICGC cover or establish a deposit-refund or claim process; it says the licensed bank must approach DICGC within the timeline in its licence letter. Regulatory tier and Second Schedule status are distinct. The repeal notice contains transition rules for earlier actions, approvals and proceedings; no case-specific outcome is inferred.',
  },
{
    slug: 'icici-nri-savings-account-cash-ecs-charges-december-2026',
    title: 'ICICI Bank NRI savings accounts: cash and ECS return charges change from 1 December',
    summary: 'The NRI schedule raises eligible branch-cash value charges from ₹3.50 to ₹4 per ₹1,000 and sets second and third financial ECS returns at ₹550. Private/Premium programme allowances and legacy account variants have separate eligibility rules.',
    category: 'Banking',
    checkedAt: '2026-12-01',
    publishedAt: '2026-12-01',
    eventDate: '2026-12-01',
    dateLabel: 'Revised NRI savings charges effective',
    source: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/CSA_SR285515943_Web_Notice_NRI_M_Bhat_T-2.pdf',
    sourceLabel: 'ICICI Bank: NRI Savings Account service-charge notice effective 1 December 2026',
    sourceLocation: 'Pages 1–5: existing and revised cash-transaction charges for NRI Private Banking and Premium programmes, NRI Select and Savings accounts, named legacy variants, and ECS debit returns.',
    additionalSources: [
      { url: 'https://www.icici.bank.in/about-us/notice-board', label: 'ICICI Bank official Notice Board: NRI savings-account notice listed with 1 December 2026 update date' }
    ],
    audience: 'ICICI Bank NRI Savings Account holders across the NRI Private Banking Programme, NRI Premium Programme, NRI Select Programme and NRI Savings Account, plus the named legacy Private Banking, Premia, Seafarer Premia, Virtu Premia, Pro, Seafarer Pro, Virtu Pro, Regular, Seafarer Regular, Virtu Regular and NRI Sparsh variants. Exact limits depend on the account and, for the higher Private/Premium programme allowance, relationship eligibility.',
    facts: [
      'ICICI Bank’s official Notice Board lists the NRI Savings Account charge notice in its Important Notices and Fees & Charges sections with a date of updation of 1 December 2026. The linked five-page issuer PDF states that the revised charges take effect from 1 December 2026. The PDF does not state a separate announcement date; this guide therefore keeps the notice-board update date, checked date and effective date distinct.',
      'For branch cash deposits, branch cash withdrawals and deposits through Cash Recycler Machines, the standard allowance in the listed NRI account schedules remains three complimentary deposit transactions and three complimentary withdrawal transactions per month. The monthly value allowance remains ₹1 lakh for deposits and ₹1 lakh for withdrawals. Beyond the value limit, the revised charge is ₹4 per ₹1,000 or ₹150, whichever is higher; the previous rate was ₹3.50 per ₹1,000. Beyond the three free transactions in the relevant category, the count-based charge remains ₹150 per transaction.',
      'For NRI Private Banking Programme and NRI Premium Programme accounts, the notice provides a higher allowance only when the stated relationship test is met: relationship value of ₹1 crore or deposits and balances of ₹25 lakh. The higher allowance is 15 complimentary transactions per month, cumulative across deposits and withdrawals, plus a monthly value limit of ₹15 lakh each for deposits and withdrawals. Above the count limit, ₹150 per transaction applies; above the value limit, ₹4 per ₹1,000 or ₹150, whichever is higher. The PDF defines relationship value as deposits and balances plus mutual-fund value/AUM and demat holdings; for NRI Private Banking it also lists specified international private-banking investments held with ICICI Bank. Deposits and balances include savings/current-account balances and fixed/recurring deposits. The notice says eligibility for the higher limit is available if the criteria are met in any one of the last three months, including the month of the transaction.',
      'The standard cash schedule also lists NRI Select Programme and NRI Savings Account, as well as the legacy variants marked with a tilde: NRI Private Banking, NRI Premia, Seafarer Premia, Virtu Premia, NRI Pro, Seafarer Pro, Virtu Pro, NRI Regular, Seafarer Regular, Virtu Regular and NRI Sparsh. The PDF footnote defines the tilde-marked accounts as accounts opened before 4 August 2025. Do not apply the higher Private/Premium programme allowance to these legacy product names unless the account is separately confirmed as eligible under the current programme criteria.',
      'If both the transaction-count and value thresholds are crossed for the same cash transaction, the higher of the applicable count-based or value-based charges applies. The notice caps third-party cash transactions for non-programme customers at ₹25,000 per instance.',
      'For ECS debit returns due to financial reasons, the revised fee is ₹500 for the first return and ₹550 each for the second and third return. Recovery is capped at three instances per month for the same mandate. The previous schedule listed ₹500 per instance.',
      'Taxes at prevailing government rates apply in addition to the listed charges.'
    ],
    actions: [
      'Identify the exact NRI account name and whether it is one of the legacy variants marked in the notice as opened before 4 August 2025. Use that product’s own row rather than assuming every NRI account has identical programme benefits.',
      'For cash activity, track branch deposits, Cash Recycler deposits and branch cash withdrawals separately by monthly count and value. The notice describes these channels; do not apply these cash-transaction rates to ATM withdrawals or electronic transfers.',
      'If you hold an NRI Private Banking or NRI Premium programme account, ask ICICI to confirm whether the ₹1 crore relationship-value or ₹25 lakh deposits-and-balances test is met for any of the last three months, including the transaction month, before relying on the 15-transaction/₹15-lakh allowance.',
      'Keep sufficient funds available for ECS mandate debits. From 1 December, the second and third financially caused returns under the same mandate are ₹550 each, subject to the three-instance monthly cap.',
      'Add applicable GST or other government taxes when checking the final charge. For any account variant not expressly listed in this notice, consult its current account-specific schedule rather than extrapolating.'
    ],
    limits: 'Checked 1 December 2026. The ICICI Bank Notice Board lists the NRI notice with a date of updation of 1 December 2026; the linked issuer PDF states an effective date of 1 December 2026 but does not print a separate announcement date. The cash-charge scope is branch deposits, branch withdrawals and Cash Recycler deposits—not a general ATM, UPI, online-transfer or international-remittance fee. Standard limits are three free deposits and three free withdrawals per month and ₹1 lakh monthly value for each category; the value-based rate rises from ₹3.50 to ₹4 per ₹1,000 or ₹150, whichever is higher. The higher 15-transaction and ₹15-lakh limits apply only to eligible NRI Private Banking and NRI Premium programme accounts meeting the stated relationship test; the notice permits qualification in any one of the last three months including the transaction month. Tilde-marked legacy product variants are defined as accounts opened before 4 August 2025. Third-party cash transactions are capped at ₹25,000 per instance for non-programme customers. ECS debit-return fees apply for financial reasons and are capped at three instances per month for the same mandate. GST and applicable taxes are additional. The notice does not establish fees for products or channels it does not list, and no broader NRI fee or remittance change is inferred.'
  },
{
  "slug": "rbi-accessible-kyc-forex-authorised-persons-november-2026",
  "title": "RBI adds accessible-KYC compliance clause to money-changing rules",
  "summary": "A 30 November RBI circular directs foreign-exchange Authorised Persons to ensure strict compliance with the Supreme Court’s 2025 accessible digital-KYC order and updates the Money Changing Activities Master Direction. The same forex entities were already covered by an August 2025 RBI circular, so this is a specific Master Direction codification—not a new KYC waiver or first-time customer entitlement.",
  "category": "Banking",
  "checkedAt": "2026-11-30",
  "publishedAt": "2026-11-30",
  "announcementDate": "2026-11-30",
  "eventDate": "2026-11-30",
  "dateLabel": "RBI circular issued",
  "statusLabel": "Clarification checked",
  "source": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13770&Mode=0",
  "sourceLabel": "RBI/2026-27/317, A.P. (DIR Series) Circular No. 29, dated 30 November 2026",
  "sourceLocation": "Paragraphs 1–4: reference to the Supreme Court order, direction to all Authorised Persons, FEMA legal basis and modification of the Master Direction – Money Changing Activities.",
  "audience": "Persons with disabilities who use RBI-authorised foreign-exchange dealers or money changers, and the Authorised Persons covered by the Master Direction – Money Changing Activities. This circular specifically updates the foreign-exchange rulebook; the 14 August 2025 RBI circular separately covered banks, NBFCs, All-India Financial Institutions, credit information companies, payment-system providers/system participants and Authorised Persons in Foreign Exchange.",
  "facts": [
    "RBI Circular RBI/2026-27/317, A.P. (DIR Series) Circular No. 29, dated 30 November 2026, is addressed to all Authorised Persons. It directs them to undertake appropriate measures to ensure strict compliance with the Supreme Court’s 30 April 2025 order in Pragya Prasun (W.P.(C) 289 of 2024) and Amar Jain (W.P.(C) 49 of 2025).",
    "The circular is issued under sections 10(4) and 11(1) of the Foreign Exchange Management Act, 1999, without prejudice to permissions or approvals required under other laws. It says the Master Direction – Money Changing Activities is being modified accordingly.",
    "The RBI Master Direction page is marked “Updated as on November 30, 2026”. Section IX (Miscellaneous Provisions) now states that Authorised Persons must undertake appropriate measures to ensure strict compliance with the cited Supreme Court order.",
    "The Master Direction governs foreign-exchange money-changing activity by RBI-authorised entities, including Full Fledged Money Changers and non-bank Authorised Dealer Category-II entities. This 2026 circular is not a new general KYC direction for every financial institution.",
    "The Supreme Court’s judgment (2025 INSC 599) sets accessibility directions for persons with disabilities in digital KYC, including accessible onboarding and verification journeys, accessible grievance redressal and human review where an accessibility barrier caused a KYC rejection. These directions do not waive identity verification or other applicable KYC requirements.",
    "Important chronology: RBI’s 14 August 2025 circular RBI/2025-26/74 had already included “All Authorised Persons in Foreign Exchange” among the entities directed to take appropriate measures to comply with the same Supreme Court order. The 30 November 2026 circular therefore specifically codifies and reinforces the obligation in the Money Changing Activities Master Direction; it should not be described as the first time forex Authorised Persons were covered or as a new standalone customer entitlement.",
    "The 30 November 2026 circular does not state a separate compliance deadline or a separate effective date. It does not set a new customer fee, compensation amount, penalty or refund process. The updated Master Direction is marked as updated on 30 November 2026."
  ],
  "actions": [
    "If you are a person with a disability and a forex Authorised Person’s digital KYC process creates an accessibility barrier, ask the provider for an accessible accommodation under its applicable KYC process and refer to the Supreme Court judgment (2025 INSC 599) and RBI Circular 29 / Section IX of the updated Money Changing Activities Master Direction. This is an accessible verification request, not a waiver of identity checks.",
    "If an accessibility barrier leads to a KYC rejection, request human review and the Authorised Person’s accessible grievance channel. Keep the application or transaction reference and the provider’s written response. The Court’s order calls for human review and dedicated grievance mechanisms, but this RBI circular does not provide a new contact number or complaint deadline.",
    "If you operate an RBI-authorised forex business, read paragraph 18 of the Supreme Court judgment together with RBI Circular 29 and the updated Master Direction; map the applicable accessibility requirements to digital and assisted KYC journeys rather than relying on the circular’s short summary alone."
  ],
  "limits": "Checked 30 November 2026. The circular is dated 30 November and the Master Direction is marked updated as on that date; the circular does not state a separate commencement date, transition period or compliance deadline. The same forex Authorised Persons were already within the scope of RBI Circular RBI/2025-26/74 dated 14 August 2025, so this update is a specific Master Direction codification/reinforcement, not first-time coverage or a new KYC waiver. It does not exempt customers from applicable identity checks or create a new fee, penalty, compensation amount, refund process or service turnaround time. Its direct addressee is all Authorised Persons under FEMA; it should not be presented as a new blanket direction for every bank, NBFC or payment provider. The Supreme Court judgment and other applicable laws govern the underlying accessibility requirements.",
  "additionalSources": [
    {
      "url": "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=11518",
      "label": "RBI Master Direction – Money Changing Activities, updated as on 30 November 2026; Section IX"
    },
    {
      "url": "https://api.sci.gov.in/supremecourt/2024/17879/17879_2024_13_1501_61229_Judgement_30-Apr-2025.pdf",
      "label": "Supreme Court of India, 2025 INSC 599, judgment dated 30 April 2025; paragraph 18 (directives)"
    },
    {
      "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12892&Mode=0",
      "label": "Earlier RBI Circular RBI/2025-26/74, 14 August 2025, which already included Authorised Persons in Foreign Exchange"
    }
  ]
},
  {
    "slug": "ups-jeewan-setu-digital-life-certificate-deadline-november-2026",
    "title": "UPS pensioners: PFRDA’s Jeewan Setu digital life-certificate facility",
    "summary": "PFRDA’s 30 October circular operationalises an Aadhaar-based digital life certificate through the NPS, UPS and APY mobile app for Unified Pension Scheme pensioners. The circular says every UPS pensioner must submit the annual certificate by 30 November to support uninterrupted monthly assured payouts.",
    "category": "Pensions",
    "checkedAt": "2026-11-30",
    "eventDate": "2026-11-30",
    "dateLabel": "Annual UPS digital life-certificate deadline",
    "source": "https://www.pfrda.org.in/documents/33652/311487/PFRDA%2BCircular%2Bdated%2B30102026%2B%2BOperationalisation%2Bof%2BUPS%2BJeewan%2BSetu%2BDigital%2BLife%2BCertificate%2BDLC%2Bfacility%2Bfor%2Bpensioners%2Bunder%2Bthe%2BUPS.pdf",
    "sourceLabel": "PFRDA Circular PFRDA/2026/54/SUP-CG-SG/02, dated 30 October 2026",
    "sourceLocation": "Paragraphs 1–5 and Annexure, pages 1–2: facility scope, annual deadline and app-based generation steps.",
    "audience": "Pensioners covered by the Unified Pension Scheme (UPS), and family members or office staff helping them submit the annual life certificate. This circular is not a general instruction for all NPS or other pension-scheme pensioners.",
    "facts": [
      "PFRDA Circular PFRDA/2026/54/SUP-CG-SG/02 dated 30 October 2026 operationalises the UPS Jeewan Setu Digital Life Certificate facility. The circular describes it as a mobile-application-based facility using Aadhaar-based authentication.",
      "The circular says all UPS pensioners must submit their Digital Life Certificate annually by 30 November to support uninterrupted continuation of monthly assured payouts. The deadline stated in this circular is 30 November 2026.",
      "The annexure says to open the NPS, UPS and APY Mobile App, select “UPS Jeewan Setu – Digital Life Certificate”, enter PRAN and date of birth, verify the OTP sent to the registered mobile number, enter Aadhaar details and complete Aadhaar face authentication.",
      "After successful authentication, the system generates the Life Certificate and displays a confirmation. The annexure says the certificate is validated through Aadhaar.",
      "The circular is specific to UPS pensioners. It does not state that this app flow replaces the separate life-certificate procedures for NPS, EPFO or other pension schemes."
    ],
    "actions": [
      "If you are a UPS pensioner and have not yet submitted the annual certificate, use the stated app flow today and retain the on-screen success confirmation.",
      "Keep your PRAN, date of birth, registered mobile access and Aadhaar details available before starting; the annexure includes OTP and face-authentication steps.",
      "If the app does not generate a certificate or the submission is not reflected, contact your designated pension disbursing or nodal office through its official channel and retain the error or confirmation details.",
      "If the 30 November deadline has already passed when you act, ask the pension disbursing or nodal office for the current late-submission instructions. Do not assume a penalty, automatic suspension or restoration timeline from this circular."
    ],
    "limits": "Checked 30 November 2026. The circular is dated 30 October 2026 and states an annual UPS Digital Life Certificate deadline of 30 November. It applies to UPS pensioners, not automatically to every NPS or other pensioner. The annexure describes the app steps and Aadhaar face authentication. The circular does not specify a late-submission cure, penalty, automatic suspension rule or restoration timeline; none is inferred. It also does not establish that every bank or other pension-disbursing channel uses this same app flow.",
    "publishedAt": "2026-11-30",
    "announcementDate": "2026-10-30",
    "additionalSources": [
      {
        "url": "https://www.pfrda.org.in/en/regulatory-framework/circulars/active-circulars",
        "label": "PFRDA Active Circulars: current listing for PFRDA/2026/54/SUP-CG-SG/02"
      }
    ]
  },
  {
    "slug": "nps-december-pop-charges-scheme-display-december-2026",
    "title": "NPS from 1 December: PoP charges and scheme-display changes",
    "summary": "The scheduled 1 December implementation date has arrived. PFRDA's ₹200 one-time and 0.20% annual-AUM PoP charges apply only to covered PoP-onboarded accounts; eNPS, dormant-account and 4A-scheme exceptions remain.",
    "category": "Pensions",
    "checkedAt": "2026-12-01",
    updateNote: "1 December 2026 recheck: the date specified by PFRDA Circular 53 and the 2 November scheme-display amendment has arrived. The source documents require CRAs to apply the revised deductions from today and intermediaries to implement the display changes by today; this does not independently verify every CRA's first deduction or every platform's completed display update.",
    "eventDate": "2026-12-01",
    "dateLabel": "Revised PoP charge and scheme-display implementation date",
    "source": "https://www.pfrda.org.in/documents/33652/154928/2026-53-REG-POP-09%2BE%2BSigned.pdf/53330251-20e8-846b-3e61-b6a9cbdaece0?download=true&t=1793018545971&version=1.0",
    "sourceLabel": "PFRDA Circular PFRDA/2026/53/REG-POP/09, dated 26 October 2026",
    "sourceLocation": "Paragraphs 2–4: implementation date revised to 1 December 2026. Read with the 28 August base charge circular, paragraphs 3–9, and the 2 November scheme-display amendment linked below.",
    "audience": "NPS and NPS Lite subscribers whose accounts are onboarded through a Point of Presence (PoP), and subscribers choosing schemes through NPS Central, CRA or other PoP platforms. The fee schedule and display rules have different scope exceptions; this is not a universal charge for every NPS subscriber.",
    "facts": [
      "On 26 October 2026, PFRDA Circular PFRDA/2026/53/REG-POP/09 moved the implementation date of the revised PoP charge schedule from 1 October to 1 December 2026. Central Recordkeeping Agencies are to implement the deductions from 1 December; the other provisions of the 28 August charge circular remain unchanged.",
      "For covered PoP-onboarded PRANs, the 28 August schedule lists a one-time onboarding charge of ₹200 per PRAN. It is recovered through unit cancellation in ₹50 quarterly instalments, with payment to the PoP in the month after the quarter in which onboarding is completed.",
      "The schedule also lists an annual PoP charge of 0.20% of assets under management, adjusted through NAV and payable to the PoP quarterly. This is an AUM-based annual charge, not a flat fee on each contribution.",
      "PFRDA says subscribers onboarded through eNPS who make subsequent contributions through eNPS or D-Remit are not liable for PoP charges. Subscribers onboarded through a PoP remain liable for the prescribed PoP charges even if later contributions are made through eNPS or D-Remit.",
      "Dormant accounts are not charged under this schedule. PFRDA defines a dormant account by PAN across CRAs: after a contribution in a quarter, no contribution is made for four consecutive quarters, as assessed at each quarter-end.",
      "A fully digital, non-face-to-face PoP onboarding may have a reduced one-time charge of ₹100 only where the Authority determines this at the PoP’s registration and thereafter. It is not an automatic discount for every online signup. GST and other applicable taxes are additional.",
      "Paragraph 7 of the 28 August charge circular says the PoP charge structure for “4A Schemes” is governed by the respective guidelines or circulars. Do not assume this schedule covers every NPS product.",
      "Separately, PFRDA Circular PFRDA/2026/52/REG-PF/12 dated 2 November 2026 requires intermediaries to implement revised scheme naming and display rules by 1 December. Tier II scheme names must carry the “Tier II” suffix, and the full applicable scheme or growth category must be displayed with the scheme name in public-facing material.",
      "On NPS Central, CRA and other PoP platforms, schemes from all pension funds within the subscriber-selected category must be displayed. A PoP may place one fund’s schemes first or pre-select one, but it must continue to display all schemes in that category.",
      "A pension fund’s own website or app may display only that fund’s schemes when the subscriber specifically chooses the fund’s own platform and the fund operates the onboarding journey. This is an express platform exception, not a rule for every PoP."
    ],
    "actions": [
      "If your PRAN was opened through a PoP, ask the PoP or CRA how the one-time ₹200 charge and annual 0.20% AUM charge will appear in unit or NAV deductions from 1 December; keep the charge and applicable tax components separate.",
      "If you were onboarded through eNPS and contribute through eNPS or D-Remit, retain the onboarding confirmation and ask the CRA to confirm that your account is recorded under the stated eNPS exception. Do not assume the same exception if the PRAN was opened through a PoP.",
      "When selecting a scheme on NPS Central, a CRA or another PoP platform, select the category first and compare the schemes shown from all pension funds in that category.",
      "If you deliberately use a pension fund’s own website or app, note that the circular permits that fund-operated onboarding journey to show only that fund’s schemes under the stated conditions.",
      "For a fully digital PoP onboarding, confirm whether the Authority has specifically determined the reduced ₹100 charge for that PoP; do not assume it applies to all online signups."
    ],
    "limits": "Checked 1 December 2026. The fee schedule is PFRDA/2026/46/REG-POP/08 dated 28 August; PFRDA/2026/53/REG-POP/09 dated 26 October postponed its implementation from 1 October to 1 December. The separate scheme-naming and display amendment, PFRDA/2026/52/REG-PF/12, is dated 2 November and also requires implementation by 1 December. This guide describes PoP charges, not the complete NPS/CRA/trustee/custodian cost schedule. The fee circular carves out 4A Schemes, which follow their own guidelines or circulars. The eNPS exception is specific to subscribers onboarded through eNPS who make subsequent contributions through eNPS or D-Remit; PoP-onboarded subscribers remain liable even if later contributions use those channels. Dormant-account treatment, the conditional digital onboarding reduction and additional taxes follow the circular’s exact notes. No claim is made that every NPS subscriber pays these charges, that this is the only NPS cost, or that existing holdings automatically switch. Rechecked 1 December 2026: the scheduled effective date has arrived. This confirms the dates specified by PFRDA Circular 53 and Circular 52, not that every CRA has posted a first deduction or every platform has completed its display change.",
    "publishedAt": "2026-11-30",
    "announcementDate": "2026-10-26",
    "additionalSources": [
      {
        "url": "https://pfrda.org.in/documents/33652/154928/Charge%2Bstructure%2Bapplicable%2Bto%2BPoPs%2Bfor%2BAll%2BSchemes%2Bunder%2BNPS%2Band%2BNPS%2BLite.pdf",
        "label": "PFRDA Circular PFRDA/2026/46/REG-POP/08, 28 August 2026: base PoP fee schedule and exceptions"
      },
      {
        "url": "https://www.pfrda.org.in/documents/33652/154008/Amendment%2Bto%2Bthe%2BCircular%2Bon%2Bthe%2BStandardised%2BFramework%2Bfor%2BClassification%2Band%2BPresentation%2Bof%2BSchemes%2Bunder%2Bthe%2BNPS.pdf",
        "label": "PFRDA Circular PFRDA/2026/52/REG-PF/12, 2 November 2026: scheme naming and platform display rules"
      },
      {
        "url": "https://www.pfrda.org.in/en/regulatory-framework/circulars/active-circulars",
        "label": "PFRDA Active Circulars: current status of the relevant PoP, scheme-display and KYC circulars"
      }
    ]
  },
  {
    "slug": "pfrda-nps-nri-seafarer-kyc-address-proof-november-2026",
    "title": "NPS Tier I for NRI seafarers: PFRDA accepts two alternate address proofs",
    "summary": "A 13 November PFRDA circular lets NRI subscribers with a seafarer work profile use a valid employer or shipping-company contract for a fresh contract, or a Continuous Discharge Certificate with a disembarkation record no older than six months, as address proof for NPS Tier I onboarding.",
    "category": "Pensions",
    "checkedAt": "2026-11-30",
    "eventDate": "2026-11-13",
    "dateLabel": "Circular effective from",
    "source": "https://www.pfrda.org.in/documents/33652/154928/Amendment%2Bto%2BCircular%2Bdated%2B02.12.2025%2Bregarding%2BKYC%2Brequirements%2Bfor%2BNRI%2Band%2BOCI%2Bsubscribers%2Bto%2BNPS.pdf",
    "sourceLabel": "PFRDA Circular PFRDA/2026/55/REG-POP/10, dated 13 November 2026",
    "sourceLocation": "Paragraphs 2–5; inserted paragraph 8.3(a), note (iv), for NRI seafarers opening NPS Tier I accounts.",
    "audience": "Non-Resident Indian (NRI) subscribers with a seafarer work profile who are applying to open an NPS Tier I account, including eligible applicants currently onboard a ship. This is not a general KYC change for all NRI or OCI applicants.",
    "facts": [
      "PFRDA says NRI subscribers with a seafarer work profile were facing difficulty providing overseas address proof during NPS onboarding. Circular PFRDA/2026/55/REG-POP/10 adds a specific Proof of Address provision for this profile.",
      "For an NRI seafarer proceeding on a fresh contract, a valid employment contract with the employer or shipping company is accepted as Proof of Address.",
      "A Continuous Discharge Certificate (CDC) is also accepted, provided its disembarkation stamp or record is not more than six months old.",
      "For a qualifying subscriber currently onboard a ship, the current address may be furnished as either the employer’s overseas address or the subscriber’s Indian address.",
      "The amendment applies to opening NPS Tier I accounts and took effect on 13 November 2026. All other provisions of the 2 December 2025 circular and the 25 September 2025 KYC/AML/CFT Master Circular remain unchanged."
    ],
    "actions": [
      "If you are an NRI seafarer applying for an NPS Tier I account, ask the regulated entity or PoP to apply PFRDA Circular PFRDA/2026/55/REG-POP/10 and submit either the qualifying employment contract or the eligible CDC as Proof of Address.",
      "If you are currently onboard a ship, the circular permits the employer’s overseas address or your Indian address to be furnished as the current address.",
      "Continue to meet the other applicable Proof of Identity, Customer Due Diligence and Enhanced Due Diligence requirements; this amendment adds a specific address-proof route rather than removing the rest of KYC."
    ],
    "limits": "Checked 30 November 2026. The circular is dated 13 November 2026 and effective from issuance. Its new documents are limited to an NRI subscriber with a seafarer work profile opening an NPS Tier I account: a valid employer/shipping-company employment contract for a fresh contract, or a CDC with a disembarkation stamp/record no older than six months. It does not create a general address-proof exemption for all NRIs or OCIs, does not state a new route for Tier II accounts, and does not replace the other KYC/AML/CFT requirements. No additional document type, processing time or automatic onboarding approval is inferred.",
    "publishedAt": "2026-11-30",
    "announcementDate": "2026-11-13",
    "audience": "Customers of commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks, especially people offered loans, insurance, investments or other third-party financial products through a bank, its sales agents, website or app.",
    "facts": [
      "RBI issued the amendment on 15 June 2026 and states that it takes effect on 1 January 2027. Independent source check: 21 December 2026. This is a future effective date as at the check date.",
      "The amendment defines explicit consent as a specific, informed and unambiguous choice. A bank must obtain explicit consent before offering or selling its own or third-party financial products/services. If one form covers multiple products, each must be clearly listed and the customer must be able to select only the desired products. The bank must preserve the consent record until one year after the relevant contractual agreement ends.",
      "Before consent, the bank must prominently disclose key features including fees/charges, interest rate, risks, financial commitment, lock-in and exit terms/penalties. Where a regulator prescribes a format such as a Key Facts Statement or Most Important Terms and Conditions, the prescribed format must be used.",
      "A digital consent flow must be designed so the user cannot consent without going through applicable terms and conditions. The default consent choice must be 'No' / 'I do not agree'.",
      "Banks must not advertise or market a third-party product/service as their own. They must clarify their role, disclose relevant fees and charges, show terms at points of sale/digital channels, and send promotional communications only where the customer has given explicit consent. Unsubscribing must be easy and simple.",
      "A bank must publish and keep current a list of engaged Direct Selling Agents/Direct Marketing Agents, including identity/type, address, engagement period and products/services handled; the list must be updated within seven calendar days after a change. Sales representatives inside bank premises must be distinguishable from bank employees.",
      "The amendment prohibits compulsory bundling of a third-party product with a bank product. If a third-party product is required as a risk mitigant for the bank's own product, the customer must be allowed to choose any provider. Voluntary packages and genuinely complimentary products without additional direct or indirect customer cost are not treated as compulsory bundling.",
      "Banks and their DSAs/DMAs must not deploy dark patterns in user interfaces. The amendment gives examples relevant to banking, including false urgency, basket sneaking, confirm shaming, forced action, subscription traps, interface interference, bait-and-switch, drip pricing, disguised advertisements, nagging and trick wording.",
      "For products not designated suitable for all customers under the bank's policy, the bank must assess suitability and appropriateness against product features, risks, time horizon, complexity and fees, as well as the individual's age, income, financial literacy and risk tolerance.",
      "If mis-selling is established, the amendment says the bank must refund the entire amount paid for purchase of that product/service and also compensate for loss arising from mis-selling under its approved policy. The complaint timeline is the timeline set by the relevant financial-sector regulator; where none is specified, the amendment states 30 days from receipt of the signed terms/contract copy."
    ],
    "actions": [
      "When a bank offers an add-on product with a loan, deposit or other service, ask whether it is optional and whether the main product is available separately. Do not assume every bundled offer is prohibited: the amendment contains a specific risk-mitigation exception and permits voluntary or genuinely complimentary packages.",
      "Before agreeing to more than one product, check that each is separately identified and that you can select only the product(s) you actually want. Review fees, interest, risks, lock-in and exit penalties before giving consent.",
      "On a bank website or app, check the terms before confirming a product. From 1 January 2027, the prescribed default consent option is 'No / I do not agree'; do not treat a preselected add-on as your affirmative choice.",
      "If a bank sales agent or third-party representative approaches you, check the bank's published agent list and ask for clear identification. Bank representatives and agents are expected to disclose charges and provide product terms.",
      "If you believe a product was mis-sold, keep the signed terms, consent records and communications and use the bank's grievance channel. The applicable complaint window depends on the product regulator; the RBI amendment's 30-day period applies where that regulator has not specified a timeline."
    ],
    "limits": "Announcement date: 15 June 2026. Independent check: 21 December 2026. Effective date: 1 January 2027. Scope: commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks; separate directions may apply to excluded categories. The amendment does not prohibit every product package: voluntary packages and products offered without additional direct or indirect customer cost are excepted, and a risk-mitigation product may be required if the customer can choose any provider. A refund is not automatic for every disputed sale: the text makes the remedy conditional on mis-selling being established and refers to the bank's approved policy for compensation for loss. This article does not determine whether an individual sale qualifies, prescribe a complaint process beyond the stated rule, or promise a particular outcome."
  }
]

export function watchStatus(item: WatchItem): 'Upcoming at check' | 'Effective at check' | 'Clarification checked' | 'Phased migration' | 'Investor advisory' | 'Subscription restrictions' | 'Availability checked' | 'Limited-time offer' | 'Directions extended' | 'Campaign underway' | 'Deadline passed' | 'Implementation date unconfirmed' {
  if (item.statusLabel) return item.statusLabel
  return item.eventDate > item.checkedAt ? 'Upcoming at check' : 'Effective at check'
}
