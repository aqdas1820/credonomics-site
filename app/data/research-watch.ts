export const WATCH_CHECKED_AT = '2027-01-02'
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
    slug: 'rbi-udgam-2-unclaimed-deposits-40-banks-january-2027',
    title: 'RBI launches UDGAM 2.0: search unclaimed deposits across 40 banks',
    summary: 'RBI says UDGAM 2.0 now provides a central search facility for unclaimed deposits across 40 banks, with broader bank coverage planned progressively. The portal helps locate eligible unclaimed accounts; it does not itself settle or pay a claim.',
    category: 'Banking',
    checkedAt: '2027-01-02',
    publishedAt: '2027-01-02',
    announcementDate: '2027-01-01',
    eventDate: '2027-01-01',
    dateLabel: 'RBI launched UDGAM 2.0',
    source: 'https://www.rbi.org.in/press-releases/reserve-bank-india-launches-four-key-digital-initiatives-645779',
    sourceLabel: 'RBI Press Release 2026-2027/1838: Reserve Bank of India Launches Four Key Digital Initiatives, 1 January 2027',
    sourceLocation: 'RBI press release dated 1 January 2027: UDGAM 2.0 provides centralised search for unclaimed deposits of 40 banks, with a roadmap to onboard all banks progressively.',
    additionalSources: [
      { url: 'https://web.rbi.org.in/Scripts/FAQDisplay.aspx?Id=166', label: 'RBI UDGAM Portal FAQ, updated 1 January 2027: eligible records, search scope, access and claim limitations' },
      { url: 'https://udgam.rbi.org.in/unclaimed-deposits/#/login', label: 'Official RBI UDGAM portal' }
    ],
    audience: 'Depositors, families, nominees and legal heirs checking whether an old bank deposit or account has been transferred to the RBI Depositor Education and Awareness (DEA) Fund. The portal covers participating banks and eligible records only; it is not a complete search of every bank account.',
    facts: [
      'RBI announced the launch of UDGAM 2.0 on 1 January 2027 in Press Release 2026-2027/1838. The release says the upgraded central search facility covers unclaimed deposits of 40 banks and that additional banks are planned to be onboarded progressively. Independent check: 2 January 2027.',
      'UDGAM is an information-search portal developed by RBI. RBI’s FAQ, updated 1 January 2027, says it searches unclaimed deposits/accounts across banks that are onboarded to the portal.',
      'The searchable records are limited to unclaimed deposits/accounts that form part of the RBI Depositor Education and Awareness (DEA) Fund and have been furnished by the respective banks for UDGAM. A missing search result does not prove that no deposit exists; the bank may not be onboarded or the record may not fall within the portal’s scope.',
      'A successful search displays identifying information such as the account-holder/entity name, address without PIN code, bank name and a unique Unclaimed Deposit Reference Number (UDRN). The UDRN is designed to let the bank locate the record without exposing the account or branch identity to third parties.',
      'UDGAM does not settle or pay unclaimed-deposit claims. RBI’s FAQ states that the claim must be made with the respective bank; the search result may provide a link to that bank’s claim-settlement information where available.',
      'The portal does not mean the money belongs to RBI or that ownership is lost when a deposit is transferred to the DEA Fund. It is a discovery facility; the bank remains the institution that handles the customer’s claim under its applicable process.'
    ],
    actions: [
      'Use only the official RBI UDGAM portal linked below when checking whether a deposit appears in the participating-bank search. Do not enter account-holder identity details into an unofficial website or a link received in an unsolicited message.',
      'Check whether the relevant bank is listed in UDGAM’s participating-bank list. If it is not listed, contact that bank through its official website or branch to ask about its unclaimed-deposit search facility.',
      'If a matching record appears, note the bank name and UDRN shown by the portal. Contact the bank through its official channel for the applicable claim requirements; the UDGAM portal itself does not release funds.',
      'If you are checking an account belonging to a family member or someone who has died, involve the account holder or the appropriate nominee/legal heir and follow the bank’s identity and authority requirements. Do not share personal identifiers or OTPs with intermediaries.',
      'If no record appears, do not assume that the deposit does not exist. Check other banks and the relevant bank’s own official unclaimed-deposit facility.'
    ],
    limits: 'RBI launch announcement: 1 January 2027. Independent check: 2 January 2027. The 40-bank coverage figure is the scope stated in the launch release; the RBI FAQ says only onboarded banks and eligible DEA Fund records can be searched. The release does not name all 40 banks or state a date for complete onboarding. UDGAM is a search facility, not a claim-settlement or payment portal. A search result is not proof of current balance, ownership or claim approval; the bank verifies the record and handles the claim under its applicable process. No claim/refund eligibility or timeline is inferred.'
  },
  {
    slug: 'rbi-bank-agency-referral-third-party-products-january-2027',
    title: 'RBI updates how banks sell or refer third-party financial products from 1 January',
    summary: 'RBI’s revised framework distinguishes agency sales from simple referrals for regulated third-party products such as insurance, mutual funds and pensions. Banks acting as agents must disclose upfront that the arrangement is fee-based and without risk participation; referral-only arrangements must be clearly labelled and redirect customers to the provider.',
    category: 'Banking',
    checkedAt: '2027-01-02',
    publishedAt: '2027-01-02',
    announcementDate: '2026-06-15',
    eventDate: '2027-01-01',
    dateLabel: 'Revised agency-business and referral-services directions effective',
    source: 'https://web.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13162',
    sourceLabel: 'RBI: Commercial Banks – Undertaking of Financial Services Directions, 2025, updated 1 January 2027',
    sourceLocation: 'Chapter IV, paragraphs 58 and 62: agency-business scope, fee basis and no-risk-participation disclosure; permitted regulated products; provider grievance arrangements; referral-only role, disclaimer, product-list publication and platform restrictions. The current Master Direction records amendments effective 1 January 2027.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13495', label: 'RBI/DoR/2026-27/125: Commercial Banks – Undertaking of Financial Services Third Amendment Directions, 2026, dated 15 June 2026' },
      { url: 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=62938', label: 'RBI Press Release 2026-2027/460, 15 June 2026: final responsible-business-conduct and agency/referral amendments' },
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13485', label: 'RBI: Commercial Banks – Responsible Business Conduct Second Amendment Directions, 2026, dated 15 June 2026' }
    ],
    audience: 'Customers of commercial banks who are offered third-party regulated financial products or services—such as insurance, mutual funds or pension products—through a bank branch, employee, website or mobile app. Small Finance Banks, Payments Banks, Regional Rural Banks, Local Area Banks and co-operative banks have separate entity-specific directions; their wording should not be assumed identical.',
    facts: [
      'RBI issued the Commercial Banks – Undertaking of Financial Services Third Amendment Directions, 2026 on 15 June 2026. The amendments took effect on 1 January 2027. The current RBI Master Direction is marked updated as on 1 January 2027; this independent check was completed on 2 January 2027.',
      'Under an agency-business arrangement, a bank or its group entity acts as an agent of a third-party product or service provider without risk participation. The framework covers only regulated financial products and services that the bank is permitted to deal in under the Banking Regulation Act, 1949. Examples in the definition include insurance, mutual-fund and pension products.',
      'For agency business, the bank must disclose upfront that it is acting on a fee basis and without risk participation. The bank or group entity must have an agreement with the third-party provider for sale of regulated products or services. The provider must have robust customer grievance-redressal arrangements; the bank may facilitate grievance redressal.',
      'Referral services are different: the bank may provide information and refer customers to a third-party provider only for regulated financial products and services, subject to the relevant product regulator’s instructions. The bank’s role must be purely referral; it may market and refer but must not sell under the referral arrangement. This limited role must be made clear upfront through a disclaimer.',
      'For a referral arrangement, the bank’s name or brand must not appear in the product or service documents. The bank must publish the list of third-party products and providers covered by its referral arrangements on its website, mobile app and other digital banking channels. The bank must not integrate the third-party product process into its own platform or premises, or provide a microsite/micro-application, except for an access link redirecting the customer to the provider.',
      'The bank must conduct due diligence on a referral provider to address reputational risk, and the provider must have robust customer grievance-redressal arrangements. The directions distinguish referral from agency distribution; they do not say that the bank guarantees the third-party product or assumes the provider’s product obligations.',
      'The rules are product- and entity-specific. Commercial banks may handle only regulated financial products and services permitted under the Banking Regulation Act and applicable RBI and product-regulator instructions. Separate amendment directions were issued for other bank and regulated-entity categories.'
    ],
    actions: [
      'When a bank offers a third-party product, ask whether it is an agency sale or a referral. The bank’s role and the applicable disclosure should be clear before you proceed.',
      'For an agency sale, read the upfront disclosure about the bank’s fee-based role and absence of risk participation. Identify the actual product provider and read that provider’s product documents and risk disclosures.',
      'For a referral, check the bank’s published list of third-party providers and the upfront referral disclaimer. Expect the bank’s link to redirect you to the provider; do not assume the bank is selling or administering the product.',
      'Before sharing documents or making a payment, verify the provider, its relevant regulator registration or authorisation where applicable, the product terms, charges, and the provider’s grievance channel. Keep the bank’s disclosure and provider documents.',
      'If a problem arises, use the grievance route stated in the product/provider documents. In an agency arrangement the bank may facilitate grievance redressal, but the third-party provider must have its own robust arrangement; a referral arrangement has a narrower bank role.'
    ],
    limits: 'RBI announcement/notification date: 15 June 2026. Effective date: 1 January 2027. Independent check: 2 January 2027 against the current RBI Master Direction and the final amendment. This entry describes the commercial-bank framework; Small Finance Banks, Payments Banks, Regional Rural Banks, Local Area Banks, Urban and Rural Co-operative Banks, NBFCs and other regulated entities have separate directions with entity-specific wording. Agency business is limited to regulated products/services in which the bank is permitted to deal under the Banking Regulation Act and applicable product-regulator instructions. The fee-based/no-risk-participation disclosure does not mean that the bank guarantees the third-party product or that every bank-sold product is suitable. Referral is not a sale by the bank and must be clearly disclosed as such. The directions do not establish a universal product fee, refund entitlement, compensation route or one grievance process for every product. This update does not recommend buying any third-party product or change any product ranking.'
  },
  {
    slug: 'rbi-digital-fraud-protection-and-small-value-compensation-january-2027',
    title: 'RBI’s digital-fraud protections take effect: five-day reporting, credit-card shadow reversal and limited small-loss compensation',
    summary: 'For commercial-bank electronic transactions from 1 January 2027, RBI’s revised directions set zero-liability cases, require provisional shadow reversal for reported credit-card fraud, set complaint-response ceilings of 45 days for domestic and 60 days for cross-border fraud complaints and provide a tightly conditioned one-time compensation mechanism for certain bona fide small-value fraud losses.',
    category: 'Banking',
    checkedAt: '2027-01-02',
    publishedAt: '2027-01-02',
    announcementDate: '2026-06-24',
    eventDate: '2027-01-01',
    dateLabel: 'Revised customer-protection directions apply to transactions from 1 January 2027',
    source: 'https://web.rbi.org.in/Scripts/NotificationUser.aspx?Id=13543',
    sourceLabel: 'RBI/2026-27/167: Commercial Banks – Responsible Business Conduct Third Amendment Directions, 2026',
    sourceLocation: 'Paragraphs 76C–76U: transaction alerts, reporting, customer liability, complaint-response timelines, credit-card shadow reversal and the one-year small-value fraud compensation mechanism. The Directions apply to electronic banking transactions undertaken on or after 1 January 2027.',
    audience: 'Customers of commercial banks (other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks) using electronic banking, debit cards, credit cards, internet banking or mobile banking. Urban and Rural Co-operative Banks also have separate category-specific directions. Customers of any excluded or co-operative bank should check its own RBI direction; the commercial-bank wording must not be assumed to apply identically.',
    facts: [
      'RBI issued the final Commercial Banks – Responsible Business Conduct Third Amendment Directions, 2026 on 24 June 2026. They apply to electronic banking transactions undertaken by customers of covered commercial banks on or after 1 January 2027. This is an effective-date update checked on 2 January 2027, not a new January announcement.',
      'The Directions define fraudulent electronic banking transactions to include transactions executed by a third party using credentials obtained from the customer through fraudulent means, transactions approved by a customer under coercion or duress, and unauthorised electronic banking transactions. They cover card-present and card-not-present transactions within the electronic-banking framework. Banks must provide 24x7 channels for reporting fraudulent EBTs and loss or theft of cards, and must immediately acknowledge a fraud complaint with a complaint number and the date and time of receipt.',
      'For a fraudulent electronic banking transaction caused by negligence or deficiency on the bank’s part, the customer is entitled to zero liability and reversal, irrespective of whether the customer has reported the transaction. For a third-party breach, zero liability and reversal apply where the customer reports the unauthorised fraudulent transaction to the bank within five calendar days of occurrence. For third-party-breach reports made after five calendar days, the customer’s liability is determined under the bank’s policy; the directions do not make such cases automatically zero-liability.',
      'Where a fraudulent transaction is attributed to customer negligence, the Directions provide a limited compensation mechanism for eligible cases under paragraph 76T. A bona fide individual, including a sole proprietor, with gross loss up to ₹50,000 may receive 85% of the net loss after recoveries, or ₹25,000, whichever is lower, once during the person’s lifetime. The loss must be established as bona fide under the bank’s policy, and the victim must report the transaction to the National Cyber Crime Reporting Portal or National Cyber Crime Helpline (1930) and to the bank within five calendar days. The clause is not a blanket refund or compensation promise for every scam or unauthorised transaction. The compensation mechanism is limited to fraudulent EBT losses occurring within one year from the 1 January 2027 effective date (through 31 December 2027).',
      'For complaints involving domestic fraudulent electronic banking transactions, the bank must examine the complaint, establish liability and issue its response within its policy timeline, capped at 45 calendar days from receipt. For cross-border fraudulent electronic banking complaints, the ceiling is 60 calendar days. These are complaint-response ceilings, not automatic refund or reversal deadlines.',
      'For a fraudulent electronic banking transaction on a credit card, the bank must provide a shadow reversal equal to the amount involved within five calendar days of receiving the customer’s notification. Shadow reversal is a temporary or provisional credit before the investigation or other settlement is complete. The customer cannot use the amount while it is held and does not bear additional interest or charges; it is not a final finding that the customer has no liability.',
      'Banks must send instant SMS alerts for electronic banking transactions above ₹500. For transactions of ₹500 or less, the bank may decide whether to send instant SMS alerts under its internal policy, without charging the customer. Email alerts must be sent for all electronic banking transactions wherever the customer has provided an email address.',
      'The RBI directions also place the burden of proving customer liability on the bank and require supporting reasons and details where a complaint is rejected on the basis that customer liability is established.'
    ],
    actions: [
      'If you notice a suspected fraudulent electronic banking transaction, notify your bank immediately and report it through the National Cyber Crime Reporting Portal or helpline 1930. The five-calendar-day condition is important for timely third-party-breach zero-liability and the paragraph 76T small-value compensation provision; do not delay while trying to determine the legal category yourself.',
      'Keep the bank’s immediate complaint acknowledgement (including complaint number and receipt date/time), transaction reference, cybercrime complaint reference, timestamps, relevant alerts and the bank’s written response. These records help the bank examine the complaint; they do not guarantee a particular outcome.',
      'If a fraudulent transaction is on a credit card, ask the issuer to confirm the shadow-reversal entry and its amount. Treat it as provisional until the bank completes its investigation and communicates the liability decision.',
      'Check that your mobile number and email address are current with the bank. For transactions of ₹500 or less, do not rely solely on SMS alerts; use the bank’s app or account statement as an additional monitoring channel.',
      'If the bank rejects the complaint, read the stated reason and supporting details. The Directions place the burden of proving customer liability on the bank and require a response within the applicable policy period, capped at 45 calendar days for domestic fraud and 60 calendar days for cross-border fraud.'
    ],
    limits: 'Announcement date: 24 June 2026. Independent check: 2 January 2027. Effective scope: electronic banking transactions undertaken on or after 1 January 2027. This entry is limited to commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks; co-operative banks and excluded categories have separate RBI directions, and their wording should not be assumed identical. The one-time ₹25,000 ceiling is available only in eligible bona fide cases under paragraph 76T involving fraudulent EBTs covered by paragraph 76N (customer negligence), gross loss up to ₹50,000, 85% of net loss after recoveries or ₹25,000 whichever is lower, once during the individual’s lifetime, and reporting to the cybercrime portal/1930 and bank within five calendar days. The mechanism covers qualifying fraud losses occurring during the one-year period from 1 January through 31 December 2027. It is not an automatic refund, a universal fraud guarantee or a blanket reversal rule. For third-party breach, zero liability applies when the customer reports to the bank within five calendar days; after that, liability is determined under the bank’s policy. The 45-day domestic and 60-day cross-border limits are complaint-response ceilings, not refund deadlines. Shadow reversal is provisional and cannot be used by the customer while held; no additional interest or charges apply during that period. For transactions of ₹500 or less, SMS alerts are at the bank’s discretion but must be free; email alerts remain required wherever an email address is provided. This guide does not determine individual eligibility or prescribe an unverified claim process.'
  },
  {
    slug: 'sebi-sme-ipo-rules-minimum-application-1-lakh-2027',
    title: 'SEBI notifies SME IPO overhaul: minimum application falls to ₹1 lakh, ₹3 crore profit test added',
    summary: 'SEBI\u2019s ICDR (Second Amendment) Regulations, 2026 (notification SEBI/LAD-DOP/2026/336 dated 29 December 2026, Gazette-published 30 December) cut the SME IPO minimum application from ₹2 lakh to ₹1 lakh \u2014 four lots of at least ₹25,000 each \u2014 and raise the minimum number of allottees from 200 to 500. Issuers need average operating profit of at least ₹3 crore over the preceding three financial years, or must use a book-built issue allotting at least 75% of the net offer to qualified institutional buyers, failing which subscription money is refunded. Most SME changes commence on the 90th day from Gazette publication (computed: 30 March 2027); monitoring-agency changes start on the 30th day (computed: 29 January 2027). Until then, the current ₹2 lakh minimum still applies.',
    category: 'Markets',
    checkedAt: '2027-01-01',
    publishedAt: '2027-01-01',
    announcementDate: '2026-12-29',
    eventDate: '2027-03-30',
    dateLabel: 'Most SME IPO changes commence (90th day from 30 December 2026 Gazette publication, computed); monitoring-agency changes from 29 January 2027 (30th day, computed)',
    source: 'https://www.sebi.gov.in/legal/regulations/dec-2026/securities-and-exchange-board-of-india-issue-of-capital-and-disclosure-requirements-second-amendment-regulations-2026_106564.html',
    sourceLabel: 'SEBI (Issue of Capital and Disclosure Requirements) (Second Amendment) Regulations, 2026 \u2014 notification SEBI/LAD-DOP/2026/336 dated 29 December 2026',
    sourceLocation: 'SEBI regulations page dated 31 December 2026; notification dated 29 December 2026 and published in the Gazette of India on 30 December 2026. Commencement is stated in days from Gazette publication (30th and 90th day); the calendar dates here are computed from 30 December 2026, not printed in the notification.',
    audience: 'Retail investors who apply in SME IPOs, and anyone comparing SME issues with mainboard IPOs.',
    facts: [
      'Minimum application: four lots per application, each lot worth at least ₹25,000, so the minimum SME IPO application becomes ₹1 lakh, down from ₹2 lakh. An SME issue must also have at least 500 allottees, up from 200.',
      'Profitability test: the issuer needs average operating profit of at least ₹3 crore over the preceding three financial years, based on restated consolidated financial statements. An issuer that does not meet the test may still proceed through a book-built issue if at least 75% of the net offer is allotted to qualified institutional buyers (QIBs); if that allotment is not achieved, the subscription money is refunded.',
      'Platform choice moves to post-issue capital at the offer price: up to ₹1,000 crore uses the SME framework; above ₹1,000 crore and up to ₹4,000 crore may also use the SME framework, subject to restated consolidated Ind AS financials.',
      'The offer-for-sale component in an SME IPO is capped at 20% of the total issue size, and a minimum subscription of 90% of the offer is prescribed (other than for an offer for sale of specified securities).',
      'Monitoring of issue proceeds: issuers must appoint a SEBI-registered credit rating agency as monitoring agency, with the monitoring-agency amendments commencing on the 30th day from Gazette publication (computed: 29 January 2027). Most SME Chapter IX changes commence on the 90th day (computed: 30 March 2027), and SEBI may specify earlier voluntary compliance for issuers.',
      'Until the relevant commencement date, the existing SME IPO rules \u2014 including the ₹2 lakh minimum application \u2014 continue to apply to an issue. The lot size and minimum application for any specific IPO are those stated in its offer document.'
    ],
    actions: [
      'For an SME IPO opening before the new rules commence, budget for the minimum application stated in that issue\u2019s offer document \u2014 do not assume the ₹1 lakh minimum already applies.',
      'When the new framework starts, check whether the issuer meets the ₹3 crore average operating-profit test or is using the 75%-to-QIB route, and read the monitoring-agency and use-of-proceeds disclosures.',
      'A lower minimum application changes the ticket size, not the risk: SME IPOs remain less liquid than mainboard listings, so position size should still reflect that.'
    ],
    limits: 'This is a summary of notified amendments, not a recommendation to apply in any SME IPO. Commencement dates are computed from the 30 December 2026 Gazette publication because the notification counts in days; SEBI may specify a different manner or date for voluntary early compliance. Always rely on the offer document of the specific issue for its lot size, minimum application and eligibility disclosures.'
  },
  {
    slug: 'sebi-online-bond-platform-advertisement-code-april-2027',
    title: 'SEBI: online bond platform ads must warn “fixed returns are not guaranteed” from 8 April 2027',
    summary: 'SEBI’s 29 December 2026 advertisement code for Online Bond Platform Providers (OBPPs) takes effect on 8 April 2027, in addition to the Common Advertisement Code. Debt-security ads must carry a standard warning that fixed returns are not guaranteed and investments carry market, credit and default risks; ads for a specific available security must show issuer, tenor, rating and Credit Risk-o-meter, secured/unsecured status, clean and dirty price, yield to maturity and coupon as of a stated date. Phrases such as “passive income” may be used only generically, a return range must not highlight the higher end, and platforms must not advertise their own inventory or holdings.',
    category: 'Markets',
    checkedAt: '2026-12-31',
    publishedAt: '2026-12-31',
    announcementDate: '2026-12-29',
    eventDate: '2027-04-08',
    dateLabel: 'OBPP Advertisement Code takes effect',
    source: 'https://www.sebi.gov.in/legal/circulars/dec-2026/advertisement-code-for-online-bond-platform-providers-obpps-_106527.html',
    sourceLabel: 'SEBI Circular HO/17/48/(7)2026-DDHS-SEC1/I/29183/2026: Advertisement Code for Online Bond Platform Providers (OBPPs)',
    sourceLocation: 'SEBI circular dated 29 December 2026, paragraphs 1–5 and Annexure XXIC paragraphs 1–9; effective 8 April 2027, substituting Annexure XXIC of the NCS Master Circular dated 15 October 2025.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/legal/circulars/dec-2026/common-advertisement-code-for-specified-sebi-regulated-entities_106360.html', label: 'SEBI Circular HO/38/14/(8)2026-MIRSD-POD/I/28230/2026 dated 18 December 2026: Common Advertisement Code that OBPPs must also comply with' }
    ],
    audience: 'Retail investors who see advertisements from online bond platforms for corporate bonds and other debt securities, including securitised debt instruments and market-linked debentures.',
    facts: [
      'SEBI issued the circular on 29 December 2026. Its provisions come into force on 8 April 2027 and substitute the OBPP Advertisement Code in Annexure XXIC of the NCS Master Circular dated 15 October 2025. OBPPs must also comply with the Common Advertisement Code under Chapter IIID of the SEBI (Intermediaries) Regulations, 2008 and SEBI’s 18 December 2026 circular.',
      'Every advertisement related to debt securities must disclose, in a legible font: “Fixed returns are not guaranteed returns. Investments in debt securities are subject to market, credit and default risks. Read all offer related documents carefully.”',
      'Separate disclaimers apply to securitised debt instruments, described as complex instruments subject to credit, market, default, servicer and pool concentration risks, and to market-linked debentures, described as hybrid debt securities with derivative exposure to an underlying market benchmark and market, credit and default risks.',
      'An advertisement giving information about an available security on the platform must include, as of a specified date: the issuer’s name; tenor; credit-rating details (rating, rating date, any change in rating and in rating agency) through a hyperlink to the rating rationale or press release, plus the Credit Risk-o-meter; whether the security is secured or unsecured; clean price and dirty price, if applicable; yield to maturity; coupon; and a statement of the information date with a website hyperlink or QR code for more information.',
      'OBPPs may use the phrases “Fixed Returns”, “Returns are predictable”, “Passive Income” and “Market volatility”, but “Returns are predictable”, “Passive Income” and “Market Volatility” may be used only in a generic, non-promissory manner that does not imply assured or guaranteed returns, with the disclosure “Terms used describe the general nature of debt securities.” alongside the standard warning.',
      'Where a range of fixed returns is mentioned, the range must be shown in the same font size and format without highlighting or giving undue prominence to the higher limit, with the added disclaimer “Range of coupon rates of debt securities available on the platform.”',
      'Advertisements must not contain any representation about the OBPP’s inventory or holdings in any debt-security ISINs. A platform that chooses to disclose inventory to clients may do so only on its website, showing the total bonds/securities issued by the issuer, the number or percentage initially acquired (split between primary issuance and secondary purchase), and its current holding as on a stated date.'
    ],
    actions: [
      'From 8 April 2027, treat “fixed returns”, “predictable returns” or “passive income” in a bond-platform ad as a description of debt securities in general, not a promise that a specific bond will pay in full or on time; look for the standard warning in the ad itself.',
      'When an ad promotes a specific bond, check the issuer, tenor, credit rating and rating date, Credit Risk-o-meter, secured or unsecured status, clean and dirty price, yield to maturity, coupon and the date the information is as of — and read the offer documents before investing.',
      'If an ad shows a return range, judge the whole range, not only the higher end, and note the coupon-range disclaimer; a coupon is not the same as the yield you earn at the price you pay.',
      'Do not treat a platform’s own holdings as an endorsement: from the effective date, inventory cannot be advertised, and any inventory disclosure belongs on the platform’s website with the prescribed details.'
    ],
    limits: 'Announcement date: 29 December 2026. Independent check: 31 December 2026. Effective date: 8 April 2027. The code governs advertisements by Online Bond Platform Providers and sits on top of the Common Advertisement Code; it does not make any bond, coupon or yield guaranteed, does not rate or approve any security, and does not change the terms of securities already held. Yield to maturity in an ad is as of the stated date and assumes scheduled payments; it is not an assured return. No specific platform or security is recommended here.'
  },
  {
    slug: 'kotak-credit-card-redemption-and-rail-toll-fees-january-2027',
    title: 'Kotak adds ₹99 reward-redemption fee and 1% rail/toll fees from 10 January',
    summary: 'Kotak Mahindra Bank’s updated credit-card MITC charges ₹99 plus GST for each reward redemption from 10 January 2027, with six exempt cards, and adds a 1% fee on cumulative passenger-railway and toll/bridge spends above ₹25,000 in a statement cycle. Spends in ten categories also stop counting towards annual-fee waivers on 15 named cards, and the IndianOil Kotak fee-waiver spend is set at ₹1,50,000 a year from 1 January 2027.',
    category: 'Credit cards',
    checkedAt: '2026-12-30',
    publishedAt: '2026-12-30',
    announcementDate: '2026-12-01',
    eventDate: '2027-01-10',
    dateLabel: 'Redemption, rail/toll and fee-waiver changes take effect; IndianOil Kotak waiver spend applies from 1 January 2027',
    source: 'https://www.kotak.bank.in/content/dam/Kotak/files/english-rcas.pdf',
    sourceLabel: 'Kotak Mahindra Bank: Credit Card Most Important Terms and Conditions (MITC), updated 1 December 2026',
    sourceLocation: 'MITC fee schedule: effective 10 January 2027, a fee of ₹99 per instance of redemption will be billed in the monthly credit card statement (not applicable on White Reserve, Kotak Private, Kotak Solitaire, Kotak Infinite, Zepto and Kotak Signature); a fee of 1% on cumulative toll and bridge spends exceeding ₹25,000 in a statement cycle and on cumulative passenger railway spends exceeding ₹25,000 per statement cycle (not applicable on White Reserve, Kotak Private, Kotak Solitaire, Kotak Infinite and Kotak Signature); footnote 2 excludes ten spend categories from fee-waiver calculation on 15 named cards effective 10 January 2027; fee table lists IndianOil Kotak annual fee ₹449 with waiver at minimum retail spends of ₹1,50,000 in a year effective 1 January 2027; footnote 6 states GST applies on all fees and charges.',
    audience: 'Kotak Mahindra Bank credit cardholders who redeem reward points, book passenger-railway travel or pay tolls on the card, or rely on spend-based annual-fee waivers. Exemptions differ by fee, so check your exact card variant.',
    facts: [
      'Kotak’s MITC, updated 1 December 2026 and independently checked on 30 December 2026, states that from 10 January 2027 a fee of ₹99 per instance of reward redemption will be billed in the monthly credit card statement. GST applies on fees and charges, so the billed amount is ₹99 plus GST per redemption.',
      'The redemption fee does not apply on White Reserve, Kotak Private, Kotak Solitaire, Kotak Infinite, Zepto and Kotak Signature credit cards. It is a flat per-redemption fee, so it takes a larger share of a small redemption than of a large one.',
      'From the same date, a fee of 1% applies on cumulative toll and bridge spends exceeding ₹25,000 in a statement cycle, and a fee of 1% applies on cumulative passenger railway spends exceeding ₹25,000 per statement cycle. These two fees do not apply on White Reserve, Kotak Private, Kotak Solitaire, Kotak Infinite and Kotak Signature cards; Zepto is not on this exemption list.',
      'Also from 10 January 2027, rent, wallet, utility, education, railways, toll, online skill-based gaming, agricultural services, contractor and B2B spends are excluded when Kotak calculates spend-based annual-fee waivers for 15 named cards: Zepto, Kotak Air, Kotak Cashback+, Kotak Cashback+ Prime, Kotak Air+, Kotak Air+ Prime, White, Zen, Mojo, League, IndianOil (IOCL), Privy League Signature, Royale Signature, Kotak 811 and Urbane. Categories are identified by merchant category codes.',
      'Separately, the MITC fee table lists the IndianOil Kotak Credit Card annual fee at ₹449, waived at minimum retail spends of ₹1,50,000 in a year, effective 1 January 2027.',
      'The MITC also states that from 10 January 2027 passenger railways, tolls and bridges, agricultural services, contractor and B2B transactions will not be considered while calculating eligible spends for milestone benefits.'
    ],
    actions: [
      'If you already planned to redeem Kotak reward points and your card is not exempt, redeeming before 10 January 2027 avoids the new per-redemption fee; after that date, fewer and larger redemptions reduce how often the flat fee is paid. Check point expiry before waiting.',
      'Check whether your card is on each exemption list separately: Zepto is exempt from the redemption fee but not from the rail/toll fees.',
      'If you rely on a spend-based annual-fee waiver on one of the 15 named cards, recalculate your qualifying spend without the ten excluded categories before your anniversary year ends.',
      'Heavy railway or toll spenders should track cumulative spends within each statement cycle against the ₹25,000 thresholds and check the first statement after 10 January 2027 for how the fee is billed.'
    ],
    limits: 'Independent check: 30 December 2026 against Kotak Mahindra Bank’s MITC updated 1 December 2026. The MITC states the ₹99 redemption fee and that GST applies on fees and charges; it does not state a GST-inclusive total, so none is claimed as a bank figure. The rail/toll wording sets ₹25,000 cumulative thresholds per statement cycle; confirm on your first statement after 10 January 2027 whether the 1% is billed on the amount above the threshold. Exemption lists differ by fee and are reproduced exactly as stated. No card ranking formula is changed before the effective dates.'
  },
  {
    slug: 'rbi-digital-lending-enforcement-update-december-2026',
    title: 'RBI digital-lending enforcement update: 3,207 directory entries and 674 blocked apps',
    summary: 'A Ministry of Finance update published on 28 December 2026 reports 3,207 entries in the RBI public Digital Lending Application directory as of 22 December, and 674 fraudulent loan applications blocked through 30 November. RBI cautions that directory entries are based on lender-submitted data and are not independently validated or endorsed by the central bank.',
    category: 'Banking',
    checkedAt: '2026-12-29',
    publishedAt: '2026-12-29',
    announcementDate: '2026-12-28',
    eventDate: '2026-12-22',
    dateLabel: 'Directory snapshot: 22 December 2026; government update published 28 December',
    source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2356125&lang=2&reg=48&v=23',
    sourceLabel: 'Ministry of Finance / PIB: Government strengthens measures to curb fraudulent digital lending applications and protect borrowers from exploitation',
    sourceLocation: 'PIB release dated 28 December 2026: RBI DLA directory contained 3,207 entries as of 22 December 2026; 674 fraudulent loan applications had been blocked up to 30 November 2026; eight NBFC Certificates of Registration were cancelled during the last three years for digital-lending outsourcing violations. RBI Digital Lending Directions, 2025: data protection, lender accountability and DLA reporting provisions.',
    audience: 'Consumers and families exposed to unsolicited digital-loan advertisements, messages or claims that an app is backed by a bank or NBFC. Aggregate figures do not establish the status or conduct of any particular app.',
    facts: [
      'The Ministry of Finance published the update on 28 December 2026. It says the RBI public directory contained 3,207 Digital Lending Application (DLA) entries as of 22 December 2026. This is a dated directory count, not the number of RBI-approved or independently audited apps.',
      'The same government release says 674 fraudulent loan applications had been blocked up to 30 November 2026, and that RBI cancelled the Certificates of Registration of eight NBFCs during the preceding three years for violations relating to outsourcing in digital lending. These are separate aggregate enforcement figures; they do not mean every listed app is fraudulent or that every cancellation occurred in 2026.',
      'RBI’s Digital Lending Directions, 2025 state that the public directory is based on information submitted by regulated entities through RBI’s CIMS portal and is published on an as-is basis without further RBI validation. Inclusion does not confer RBI registration, authorisation or endorsement.',
      'A directory entry therefore is not a safety certificate, an approval of an app’s practices, a guarantee of lawful conduct or a recommendation. The data may change when a regulated entity updates its submission.',
      'The Directions make the regulated lender responsible for acts and omissions of its Lending Service Providers. They also restrict digital lending apps from accessing contact lists, call logs, files, photographs and telephony functions. One-time camera, microphone or location access is limited to necessary onboarding/KYC use with explicit consent.',
      'These safeguards do not mean every digital-loan offer is legitimate. The aggregate figures do not identify any particular app, prove that an app is safe, or determine whether an individual lender or app is currently compliant.'
    ],
    actions: [
      'Treat unsolicited loan advertisements, messages and claims of bank/NBFC backing with caution. Do not install an unfamiliar app or share identity, contact, photo or financial information in response to an unsolicited offer.',
      'Do not interpret a directory listing as RBI approval, endorsement or a guarantee of safety. RBI says the underlying directory data is submitted by regulated entities and is not independently validated by the central bank.',
      'If an unfamiliar app or message requests access to contacts, call logs, files or photographs, do not grant that access. RBI’s Digital Lending Directions prohibit such access for digital lending apps.',
      'If you receive a suspicious digital-loan message or believe your personal information is being misused, preserve the message and seek help from a trusted adult and the appropriate official cybercrime or law-enforcement channel.'
    ],
    limits: 'Government update published: 28 December 2026. Directory count date: 22 December 2026. Fraud-app blocking count is stated up to 30 November 2026. Independent verification: 29 December 2026. The directory is based on regulated-entity submissions and RBI expressly does not validate the submitted data; inclusion is not RBI registration, authorisation or endorsement. The 674 blocked-app and eight NBFC-cancellation figures are separate aggregate enforcement snapshots and do not establish the status of a particular app or lender. This is a consumer-safety update, not a guide to finding, selecting or obtaining a loan. No product ranking or financial calculation is changed.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12848&Mode=0', label: 'RBI: Reserve Bank of India (Digital Lending) Directions, 2025, 8 May 2025' }
    ]
  },
  {
    slug: 'canara-bank-credit-card-cash-withdrawal-limit-january-2027',
    title: 'Canara Bank cuts individual credit-card cash limit to 20% or ₹20,000 from 1 January',
    summary: 'From 1 January 2027, individual Canara Bank credit cardholders can withdraw cash up to 20% of the sanctioned credit limit or ₹20,000, whichever is lower. The existing limit is 50% of the sanctioned credit limit or ₹50,000, whichever is lower. The announcement revises the cash-withdrawal sub-limit; it does not state a change to the overall sanctioned credit limit.',
    category: 'Credit cards',
    checkedAt: '2026-12-29',
    publishedAt: '2026-12-29',
    eventDate: '2027-01-01',
    dateLabel: 'Revised cash-withdrawal limit takes effect',
    source: 'https://www.canarabank.bank.in/documents/d/guest/cc',
    sourceLabel: 'Canara Bank: Important Public Announcement on revised credit-card cash-withdrawal limits',
    sourceLocation: 'With effect from 01.01.2027, the Cash Withdrawal limits applicable to individual Canara Bank Credit Card holders shall stand revised: existing 50% of sanctioned credit limit or up to ₹50,000 whichever is lower; revised 20% of sanctioned credit limit or up to ₹20,000 whichever is lower. Cardholders are requested to take note of the revised limits and plan their transactions accordingly.',
    audience: 'Individual Canara Bank credit cardholders who use, or keep the card for, ATM cash withdrawals. The announcement is for individual cardholders; corporate cards have separate wording in the bank’s MITC.',
    facts: [
      'Canara Bank’s public announcement was independently checked on 29 December 2026. It states the revised limit takes effect from 1 January 2027 for individual Canara Bank credit cardholders.',
      'The cash-withdrawal limit falls from 50% of the sanctioned credit limit or ₹50,000, whichever is lower, to 20% of the sanctioned credit limit or ₹20,000, whichever is lower.',
      'Applying the two formulas: on a sanctioned limit of ₹80,000, the cash limit falls from ₹40,000 to ₹16,000; on a sanctioned limit of ₹1,00,000 or more, it falls from the ₹50,000 cap to the ₹20,000 cap. The amount actually available can be lower if part of the limit is already used or card controls restrict cash withdrawals.',
      'The announcement does not state any change to the overall sanctioned credit limit, and it does not announce a new cash-withdrawal fee. Canara Bank’s updated credit-card MITC separately lists a cash-withdrawal transaction fee of 3% of the transaction amount, subject to a minimum of ₹150, at Canara Bank ATMs, with finance charges from the date of withdrawal until payment — 2.5% per month for unsecured cards and 2.0% per month for secured cards — and extra charges at other banks’ ATMs.',
      'The MITC’s tariff table states the same 20% / ₹20,000 cash advance limit for all credit cards except corporate credit cards, and separate corporate wording: 50% of the credit limit with a maximum overall limit of ₹25 lakh and a maximum cash limit of ₹25,000 per add-on card.'
    ],
    actions: [
      'Do not plan emergency cash around the old ₹50,000 ceiling: from 1 January 2027 the individual-card cash limit is at most ₹20,000, and less on sanctioned limits below ₹1,00,000.',
      'Check the cash limit shown for your own card in Canara Bank’s channels before relying on it, as an outstanding balance or card controls can leave less than the formula amount available.',
      'Before any cash withdrawal, factor in the MITC cost: a 3% transaction fee (minimum ₹150) at Canara Bank ATMs plus finance charges from the withdrawal date until payment, with extra charges possible at other banks’ ATMs. A cash advance is not the same as an interest-free purchase.',
      'Corporate cardholders should check their own card terms rather than applying the individual-card limit, as the MITC states separate corporate cash limits.'
    ],
    limits: 'Independent check: 29 December 2026. The announcement states an effective date of 1 January 2027 and covers individual Canara Bank credit cardholders; it does not state a change to the overall sanctioned credit limit or announce a new cash fee, so none is claimed here. Fee and finance-charge figures are from Canara Bank’s updated credit-card MITC, not from the announcement itself; confirm the tariff for your exact card variant, as the MITC says contents can vary by variant. Worked examples apply the published formulas to sanctioned limits and are not a guarantee of ATM availability. No card ranking formula is changed.',
    additionalSources: [
      { url: 'https://www.canarabank.bank.in/documents/d/guest/credit-card-mitc-english-', label: 'Canara Bank: Credit Card Most Important Terms and Conditions (MITC)' }
    ]
  },
  {
    slug: 'axis-atlas-miles-transfer-ratios-and-annual-fee-2027',
    title: 'Axis Bank ATLAS: miles-transfer ratios change from 1 January, annual fee rises for renewals from 1 July 2027',
    summary: 'Axis Bank’s ATLAS notice sets one miles-transfer rate per partner group from 1 January 2027: 2 EDGE Miles = 1 partner mile/point for Group A and 1 EDGE Mile = 1 partner mile/point for Group B. For annual-fee renewals on or after 1 July 2027, the fee becomes ₹10,000 plus applicable taxes; renewals before that date stay at ₹5,000 plus taxes in the notice’s example.',
    category: 'Credit cards',
    checkedAt: '2026-12-28',
    publishedAt: '2026-12-28',
    eventDate: '2027-01-01',
    dateLabel: 'Revised miles-transfer ratios effective; annual-fee change for renewals from 1 July 2027',
    source: 'https://www.axisbank.com/docs/default-source/default-document-library/terms-and-conditions-for-revision-of-axis-atlas-credit-card.pdf?sfvrsn=e2a954bf_2',
    sourceLabel: 'Axis Bank: Important updates to your ATLAS Credit Card',
    sourceLocation: 'Effective 01-01-2027: Group A conversion 2 EDGE Miles = 1 Partner Mile/Point; Group B conversion 1 EDGE Mile = 1 Partner Mile/Point. Effective 01-07-2027: annual fee revised to INR 10,000 plus applicable taxes, with renewal-date examples (5 June 2027: INR 5,000 plus taxes; 5 July 2027: INR 10,000 plus taxes). Closing note: bank reserves the right to change partners, conversion ratios, group limits and partner classification without prior intimation.',
    audience: 'Holders and prospective applicants of the Axis Bank ATLAS Credit Card who hold EDGE Miles or plan to transfer them to airline/hotel partners. This notice is for ATLAS only; do not apply it to MAGNUS, MAGNUS for Burgundy or other Axis cards.',
    facts: [
      'The Axis Bank-hosted ATLAS notice was independently checked on 28 December 2026. The document does not separately state its original announcement/publication date; it states two effective dates, 1 January 2027 for miles-transfer ratios and 1 July 2027 for the annual fee.',
      'From 1 January 2027, the Miles Transfer Program conversion ratio for Group A partners is 2 EDGE Miles = 1 partner mile/point, and for Group B partners it is 1 EDGE Mile = 1 partner mile/point. The notice sets one rate per group; it does not list individual partners or their current ratios in the notice itself.',
      'From 1 July 2027, the ATLAS annual fee is revised to ₹10,000 plus applicable taxes. Axis gives renewal-date examples: a renewal before 1 July 2027 (for example 5 June 2027) pays ₹5,000 plus applicable taxes, while a renewal on or after 1 July 2027 (for example 5 July 2027) pays ₹10,000 plus applicable taxes. The notice does not state a spend-based waiver for the revised fee.',
      'Axis reiterates that, under the prevalent rewards and miles-transfer terms, it reserves the right to add, edit, modify or remove partners, including changes to miles conversion ratios, group limits and classification of partners, without any prior intimation.'
    ],
    actions: [
      'If you hold ATLAS EDGE Miles and were already planning a partner transfer, compare the ratio Travel EDGE shows for that partner today with the Group A (2:1) or Group B (1:1) rate that applies from 1 January 2027 before deciding when to transfer. Do not transfer speculatively: partner transfers are generally not reversible and partner miles/points can expire.',
      'The notice does not say whether the transfer request date or the partner-credit date decides which ratio applies, so do not leave a planned transfer to 31 December 2026 if the current ratio matters to you.',
      'Check your ATLAS annual-fee renewal date: renewals before 1 July 2027 are shown at ₹5,000 plus taxes in the notice’s example, and renewals on or after 1 July 2027 at ₹10,000 plus taxes. Confirm the fee and any waiver on your own card statement/terms, as the notice states no spend waiver.',
      'Check the issuer’s latest ATLAS and Travel EDGE terms before making a card decision; partner groups, limits and ratios can change without prior intimation under the terms Axis cites.'
    ],
    limits: 'Independent check: 28 December 2026. The issuer-hosted notice does not separately state its original announcement date. Effective dates: 1 January 2027 for the Group A 2:1 and Group B 1:1 miles-transfer ratios; 1 July 2027 for the ₹10,000 plus applicable taxes annual fee on renewals on or after that date (₹5,000 plus taxes for earlier renewals in the notice’s example). The notice is explicitly for ATLAS, not MAGNUS or MAGNUS for Burgundy. It does not list partner names, current partner-level ratios, transfer caps or a fee waiver, so none are stated here; verify those on Travel EDGE and your card terms. No complete partner valuation or all-card comparison is established here, so no card ranking formula is changed.'
  },
  {
    "slug": "bobcard-credit-card-rewards-fees-changes-january-2027",
    "title": "BOBCARD changes from 5 January: reward rounding, cashback fees, DCC and Eterna milestone",
    "summary": "BOBCARD’s issuer notice schedules product-specific reward and fee changes from 5 January 2027. Many cards will calculate points after rounding eligible transaction value down to the previous ₹100; HPCL Energie moves from rounding up to rounding down at ₹150. Eterna’s 20,000-point anniversary milestone rises from ₹5 lakh to ₹8 lakh. Cashback redemption, minimum-point thresholds, EMI reward reversals, DCC on INR transactions in specified cross-border contexts and replacement fees also change, with explicit card exclusions.",
    "category": "Credit cards",
    "checkedAt": "2027-01-02",
    "eventDate": "2027-01-05",
    "dateLabel": "Issuer-notified revisions take effect",
    "source": "https://media.bobcard.co.in/media/nkgjmmtc/bobcard_revision_product_features_benefits_charges-effective-050127.pdf",
    "sourceLabel": "BOBCARD Limited: Revision to Product Features, Benefits and Charges, effective 5 January 2027",
    "sourceLocation": "Issuer PDF pages 1–3: reward-point calculation and HPCL Energie exception; Eterna/Eterna FD anniversary milestone; cashback redemption fee and minimum points; DCC by card variant; EMI conversion reward reversal; card replacement fees.",
    "additionalSources": [{ "url": "https://media.bobcard.co.in/media/4wnez0dz/bobcard-generic_mitc_31-dec26-updated.pdf", "label": "BOBCARD Generic Most Important Terms and Conditions, updated 31 December 2026" }],
    "audience": "Holders of BOBCARD credit cards, especially Eterna/Eterna FD and HPCL Energie, and cardholders who redeem points as cashback, convert purchases to EMI, transact in INR at international locations or with India-based merchants registered abroad, or may need a replacement card. Each change has its own card-specific exclusions.",
    "facts": [
      "Independent verification date: 2 January 2027. The 5 January 2027 issuer notice was rechecked against BOBCARD's Generic MITC updated 31 December 2026. The notice itself does not separately state a publication/announcement date, so no announcement date is inferred.",
      "Reward calculation: for all BOBCARD cards except HPCL Energie, Cashback, Etihad Guest, Etihad Premium, One Card, UNI and Scapia, eligible transaction value will be rounded down to the nearest lower multiple of ₹100 before points are calculated. For HPCL Energie, eligible amounts will be rounded down to the nearest lower multiple of ₹150 instead of the earlier upward rounding. The notice says the revised calculation also applies to accelerated points on eligible hotel and flight bookings through the rewards portal.",
      "Eterna and Eterna FD: the 20,000-point anniversary milestone will require at least ₹8,00,000 of spending during the card anniversary year, up from ₹5,00,000. The issuer defines the anniversary year as 12 months from the onboarding month and each year thereafter.",
      "Cashback redemption fee: ₹99 plus GST per request to redeem reward points as cashback to the statement/card account, for all BOBCARD cards except Cashback, Etihad Guest, One Card, UNI and Scapia. This is a per-request fee, not a fee for every type of reward redemption.",
      "Minimum cashback-redemption balance: the 5 January issuer revision notice says 2,000 points instead of 1,000, with exceptions for Easy, Easy FD, Select, Select FD, Cashback, Etihad, UNI and Scapia. However, the later Generic MITC updated 31 December 2026 lists the exceptions as Easy, Select, Cashback, Etihad, UNI and Scapia, omitting Easy FD and Select FD. The issuer documents therefore conflict on those two FD-backed variants; their exception status is HOLD pending issuer clarification. Do not assume either that the 2,000-point minimum applies or that it is waived for Easy FD and Select FD. The notice's exclusion list says Etihad; it does not list Etihad Premium separately.",
      "DCC: from 5 January, the issuer schedules a variant-specific 1%–3.5% plus GST fee when a transaction is charged in INR at an international location, or in INR by a merchant located in India but registered in a foreign country. Rates in the notice: Etihad Guest 1%; Eterna, Eterna FD, Tiara and Varunah Premium 2%; Varunah Plus 2.5%; Sentinel, Yoddha, Rakshamah and Vikram 3%; the listed remaining variants 3.5%. This is the notice's DCC charge for the stated INR transaction contexts; it should not be described as a blanket foreign-currency markup on all international transactions.",
      "EMI conversion: all BOBCARD cards will stop earning reward points on transactions converted to EMI. If points were credited before the conversion, the notice says those points will be reversed.",
      "Replacement fee: ₹250 per card instead of ₹100 for all cards except Etihad Guest Premium, UNI and Scapia. Etihad Guest Premium replacement fee rises separately to ₹2,500 per card. The issuer says the charge applies to primary and add-on cards."
    ],
    "actions": [
      "Before making a large purchase or booking through the BOBCARD rewards portal on or after 5 January, check whether your exact card is in the rounding rule and calculate points using the lower ₹100 or ₹150 base specified for it.",
      "Eterna and Eterna FD holders targeting the 20,000-point anniversary benefit should review eligible spending against the new ₹8 lakh threshold and their own card anniversary year.",
      "If you plan to redeem points as statement cashback, check the fee and minimum balance for your exact variant. For Easy FD and Select FD, the 5 January notice and the 31 December Generic MITC conflict on the minimum-points exception; obtain issuer confirmation rather than assuming either rule.",
      "Before paying in INR at an international location or to an India-based merchant registered abroad, check the DCC rate listed for your exact card variant and the currency/checkout choice presented by the merchant.",
      "Do not assume EMI-converted purchases retain points: check the issuer's revised rule before converting an eligible transaction.",
      "If you may need a replacement card, check the revised charge for the exact variant, particularly Etihad Guest Premium."
    ],
    "limits": "The source is BOBCARD's issuer-hosted notice, effective 5 January 2027; independent verification was completed 2 January 2027 against the Generic MITC updated 31 December 2026. The PDF notice does not state a separate announcement date. The exclusions differ between reward rounding, cashback redemption fee, minimum redemption points and replacement charges; they must not be treated as one universal card list. The 5 January notice and the 31 December Generic MITC conflict on the 2,000-point cashback-redemption minimum exceptions for Easy FD and Select FD; both variants remain HOLD pending issuer clarification. DCC rates apply only to the INR transaction situations described in the notice and are variant-specific. The notice does not establish a blanket forex-markup change for all foreign-currency transactions. No reward-value estimate or card-ranking formula has been changed; full current card caps, earn rates and redemption valuations would be needed before recalculating comparative value."
  },

  {
    "slug": "rbi-digital-payments-customer-protection-offline-upi-directions-december-2026",
    "title": "RBI consolidates digital-payment protection and offline/UPI rules: failed-payment timelines, ₹500 offline cap and UPI credit lines",
    "summary": "On 24 December 2026 RBI issued consolidated Digital Payments – Customer Protection and Payment Systems – Miscellaneous Directions, effective immediately. Failed UPI transfers must be auto-reversed by T+1 and failed merchant payments by T+5, with ₹100 per day for delay beyond the timeline, paid suo moto. Offline payments stay capped at ₹500 per transaction (₹2,000 total; UPI Lite ₹1,000/₹5,000), and pre-sanctioned credit lines through UPI remain limited to scheduled commercial banks with prior customer consent. This is a consolidation of older circulars, not a new limit increase.",
    "category": "Banking",
    "checkedAt": "2026-12-27",
    "publishedAt": "2026-12-27",
    "announcementDate": "2026-12-24",
    "eventDate": "2026-12-24",
    "dateLabel": "Consolidated RBI Directions effective immediately from 24 December 2026",
    "source": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13807&Mode=0",
    "sourceLabel": "RBI/DPSS/2026-27/484, 24 December 2026: Reserve Bank of India (Digital Payments – Customer Protection) Directions, 2026",
    "sourceLocation": "Paragraph 1.1: effective immediately from issuance. Paragraphs 4.1–4.9 and Table 1: failed-transaction turnaround times, ₹100-per-day compensation beyond TAT, suo-moto credit and Integrated Ombudsman recourse. Paragraph 5: online dispute resolution for failed transactions. Paragraph 8: repeal of the 2015, 2019 and 2020 circulars consolidated here.",
    "additionalSources": [
      {
        "url": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13808&Mode=0",
        "label": "RBI/DPSS/2026-27/485, 24 December 2026: Reserve Bank of India (Payment Systems – Miscellaneous) Directions, 2026 — QR codes, offline payments, fraud reporting, AePS, FASTag/NETC, UPI credit lines and cross-border inward payments"
      }
    ],
    "audience": "Anyone in India who pays by UPI, cards, wallets, AePS or FASTag, uses UPI Lite or offline payments, or is offered a pre-sanctioned credit line through UPI. The Directions bind payment system providers and participants (banks and non-banks); customer-facing timelines and limits are stated in the Directions themselves.",
    "facts": [
      "RBI issued two consumer-facing consolidated Directions on 24 December 2026, both effective immediately: Digital Payments – Customer Protection (RBI/DPSS/2026-27/484) and Payment Systems – Miscellaneous (RBI/DPSS/2026-27/485). Each consolidates and repeals older circulars listed in it, with prior authorisations and actions saved. Checked on 27 December 2026, both are already in effect; the timelines and limits below largely continue the earlier framework rather than introducing higher limits.",
      "For a failed UPI fund transfer where the account is debited but the beneficiary is not credited, the beneficiary bank must auto-reverse by T+1 day if it cannot credit the beneficiary, where T is the transaction date. Delay beyond T+1 attracts ₹100 per day. For a failed UPI payment to a merchant where confirmation is not received at the merchant location, auto-reversal is within T+5 days, with ₹100 per day beyond T+5.",
      "The same table sets T+5 auto-reversal and ₹100 per day beyond it for ATM cash-not-dispensed and PoS/CNP card confirmation failures, and T+1 with ₹100 per day beyond it for failed IMPS, card-to-card transfers, APBS and NACH credits. Where compensation is payable, it must be credited suo moto, without waiting for a customer complaint or claim. Customers who do not get the TAT redress can complain under the Reserve Bank – Integrated Ombudsman Scheme, 2026.",
      "Each payment system operator must provide an online dispute resolution (ODR) system for failed-transaction disputes, and system participants must give customers access to lodge them, including through the same mobile app used for UPI payments. A unique reference number must be given for tracking. If a grievance remains unresolved up to one month, the customer may approach the Integrated Ombudsman Scheme.",
      "Small-value offline payments (no internet or telecom connectivity) may be offered face-to-face through cards, wallets or mobile devices, without additional factor of authentication, only with the customer's explicit consent to enable the instrument. The cap is ₹500 per offline transaction and ₹2,000 in total on an instrument at any point in time. For UPI Lite the enhanced limits are ₹1,000 per transaction and ₹5,000 in total. Replenishment of a used limit is allowed only online with additional authentication.",
      "Pre-sanctioned credit lines can be used as a UPI funding account only where the line is issued by a scheduled commercial bank to an individual with prior consent; payments banks and regional rural banks are excluded. The bank sets the credit limit, credit period, interest rate and other terms under its board-approved policy, so a UPI credit line is borrowed money on bank terms, not a free balance.",
      "FASTags may be linked with authorised payment systems and instruments including non-bank prepaid instruments, cards and UPI, for toll, parking and similar payments, and the failed-transaction timelines apply to NETC transactions too. The two interoperable QR codes, UPI QR and Bharat QR, continue, and no new proprietary QR code may be launched by a payment system operator.",
      "Payment system operators and participants must report all payment frauds, including attempted frauds and irrespective of value, to RBI's Central Payments Fraud Information Registry through DAKSH within 7 calendar days of the customer reporting it or the entity detecting it. That 7-day duty is the entity's reporting duty to RBI; it is not a deadline for the customer to report fraud to their bank."
    ],
    "actions": [
      "If a UPI transfer is debited but not credited, note the transaction date (T) and check for auto-reversal by T+1; for a failed merchant payment, check by T+5. Keep the transaction reference and screenshots or statements.",
      "If reversal is delayed beyond the applicable timeline, check whether ₹100 per day of delay has been credited suo moto. If it has not, raise the dispute through your bank or UPI app's ODR/complaint channel and retain the unique reference number.",
      "If the dispute is not redressed within the timeline, or remains unresolved up to one month, use the Reserve Bank – Integrated Ombudsman Scheme route stated in the Directions.",
      "Before enabling offline payments or UPI Lite, confirm the instrument is enabled with your explicit consent and remember the caps: ₹500/₹2,000 for offline payments and ₹1,000/₹5,000 for UPI Lite. Replenishment requires going online with additional authentication.",
      "If a bank offers a pre-sanctioned credit line on UPI, check the sanctioned limit, interest rate, credit period and repayment terms in writing before consenting. Only scheduled commercial banks can issue these lines under this framework; payments banks and regional rural banks are excluded.",
      "Report any payment fraud to your bank or payment provider immediately through its official channel. The entity must then report it to RBI's fraud registry within 7 calendar days; do not wait for that window to report it yourself."
    ],
    "limits": "Announcement and effective date: 24 December 2026 for both Directions. Independent verification date: 27 December 2026. These Directions consolidate and repeal the older circulars listed in each document (four circulars for Customer Protection; ten for Miscellaneous), with savings for prior authorisations and actions; they should not be read as raising the offline, UPI Lite or compensation amounts. T is the calendar date of the transaction. The ₹100-per-day compensation applies only for delay beyond the stated turnaround time for the covered failed-transaction categories, and domestic transactions are covered under the Customer Protection framework. UPI credit-line pricing and eligibility are bank-specific under board-approved policy and are not set by these Directions. A third consolidated Direction issued the same day, Payment Systems – Operational Governance (RBI/DPSS/2026-27/483), is operator-facing and is not covered in this guide."
  },
  {
    "slug": "rbi-recovery-agent-rules-january-2027-borrower-safeguards",
    "title": "RBI’s new recovery-agent rules from 1 January: what borrowers should know",
    "summary": "From 1 January 2027, RBI’s final directions set clearer conduct, identification, contact-hour, notice and grievance requirements for covered banks and NBFCs. They also tightly limit when a lender may restrict a financed device as a recovery measure. The rules do not cancel a lawful debt or stop lawful recovery.",
    "category": "Banking",
    "checkedAt": "2026-12-26",
    "publishedAt": "2026-12-26",
    "announcementDate": "2026-08-06",
    "eventDate": "2027-01-01",
    "dateLabel": "New recovery-conduct directions take effect",
    "source": "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13665&Mode=0",
    "sourceLabel": "RBI (Commercial Banks – Responsible Business Conduct) Fourth Amendment Directions, 2026",
    "sourceLocation": "Paragraphs 454A–454AB: scope, recovery-agency due diligence and training, public agency list, advance intimation, call records, identity and authorisation, 08:00–19:00 contact window, prohibited harsh methods, grievance mechanism and financed-device restrictions.",
    "additionalSources": [
      {
        "url": "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13672",
        "label": "RBI (Non-Banking Financial Companies – Responsible Business Conduct) Third Amendment Directions, 2026"
      },
      {
        "url": "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63305",
        "label": "RBI press release of 6 August 2026 listing the final recovery-agent directions for nine regulated-entity categories"
      }
    ],
    "audience": "Borrowers and guarantors whose loan dues are being recovered by a covered commercial bank or customer-facing NBFC, including cases involving outsourced recovery agencies and repossession of security. The bank direction excludes Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks; separate category-specific RBI directions were issued for other regulated-entity classes. The NBFC direction excludes Mortgage Guarantee Companies, Core Investment Companies, NBFC-Account Aggregators, Standalone Primary Dealers, Non-Operating Financial Holding Companies and NBFCs without customer interface.",
    "facts": [
      "RBI announced the final amendment directions on 6 August 2026. The commercial-bank and NBFC directions state that they come into effect on 1 January 2027. This guide was independently checked on 26 December 2026, so the new commencement date is still upcoming at this check.",
      "The covered recovery rules apply to recovery of loan dues from borrowers in default, including taking possession of security. They apply to normal-course collection from borrowers who are not in default only where the relevant clause expressly says so. The directions do not extinguish the loan, waive arrears or remove a lender’s lawful enforcement rights.",
      "Before an outsourced recovery agency makes its first in-person visit, the bank or NBFC must tell the borrower or guarantor the agency details at least one day in advance. The lender must also publish an up-to-date list of engaged recovery agencies on its website, including identifying details, correspondence address, engagement period and purpose. Changes generally must be reflected within seven calendar days; termination must be updated promptly.",
      "A recovery agent visiting a borrower must identify themselves with the relevant identity card and carry an authorisation letter and a copy of the lender’s notice. The agent’s documents must include contact details for the agency and the lender’s grievance-redress officer. If the recovery agency changes or its engagement ends, the borrower or guarantor must be notified.",
      "A bank’s employee or recovery agent may contact or visit the borrower or guarantor only between 08:00 and 19:00. Earlier or later contact is permitted only when the borrower or guarantor has expressly requested or authorised it. A request to avoid a particular time should ordinarily be honoured. The directions also prohibit abusive, threatening, anonymous, excessive or humiliating conduct, including harassment of relatives, friends or co-workers and public disclosure of personal details.",
      "The lender must document the time and number of recovery calls and preserve records of call content/text for six months, or longer where the matter is sub judice. Recovery staff must discuss the dues only with the borrower or guarantor, act civilly, and provide a proper acknowledgement or receipt when collecting payment.",
      "A lender may not use a technology-based mechanism to restrict or disable a borrower’s phone, tablet or laptop as a general debt-collection tool. The narrow exception is recovery of a loan used to finance that very device, where the loan agreement expressly and unambiguously permits the mechanism and required notice has been given.",
      "For that financed-device exception, restrictions cannot begin until the related loan is at least 30 days past due and the borrower has not paid despite notices. Restrictions must be gradual; the full set permitted by the contract can apply only after 60 days past due. Incoming calls, SMS and emergency SOS must remain available, and restrictions must not prevent work or employment activity. Outgoing calls cannot be restricted before 60 days past due.",
      "After the dues are realised, device restrictions must be reversed expeditiously and no later than one hour. Where a wrongful restriction or delay in reversal is attributable to the lender, compensation is ₹250 per hour until remedied, capped at the amount of the loan disbursed. The lender and its service provider must not access personal data on the device, such as contacts, messages, call logs, photos or location history, for recovery.",
      "The bank and NBFC directions both require a dedicated recovery-grievance mechanism and a policy that addresses recovery conduct. The directions also require due diligence and IIBF Debt Recovery Agent training certification. The NBFC direction gives already-engaged agents who lack the certificate one year from the effective date to obtain it; this transition should not be assumed to apply identically to every lender category."
    ],
    "actions": [
      "If an outsourced agent proposes an in-person visit, ask the lender to confirm the agency and agent details through the bank’s or NBFC’s official contact channel. From 1 January 2027, the applicable direction requires at least one day’s advance intimation of the agency before its first visit.",
      "During a visit, check the agent’s identity card, authorisation letter and copy of the lender’s notice. Use the grievance officer details shown in the documents if the identity or authorisation cannot be verified.",
      "Keep copies of notices, messages, payment receipts and a dated record of any disputed contact. If you raise a recovery-conduct complaint, use the lender’s dedicated recovery-grievance channel and retain its acknowledgement.",
      "If a recovery call or visit occurs outside 08:00–19:00 after 1 January, note whether you had expressly requested or authorised that timing. The directions allow an exception where the borrower or guarantor expressly asks for it.",
      "If a lender claims it can lock a device, check whether that exact device was financed by that lender and whether the loan agreement expressly permits the mechanism. Do not assume a general personal-loan default permits phone or laptop restriction.",
      "For a device-finance restriction, retain the loan agreement, notices and payment proof. If restrictions remain after dues are realised, raise the issue immediately through the lender’s grievance channel and preserve the time at which payment was received and access was restored."
    ],
    "limits": "Announcement date: 6 August 2026. Independent verification date: 26 December 2026. Effective date: 1 January 2027. These are final RBI directions, but the commencement date has not yet arrived at the check date. The main commercial-bank direction applies to commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks; the NBFC direction excludes Mortgage Guarantee Companies, Core Investment Companies, NBFC-Account Aggregators, Standalone Primary Dealers, Non-Operating Financial Holding Companies and NBFCs without customer interface. RBI’s 6 August press release lists separate category-specific directions for other regulated entities, so the detailed clauses should not be assumed identical across every lender. The directions do not waive a debt, bar lawful recovery or override statutory security-enforcement rights. The ₹250-per-hour compensation is limited to wrongful device restrictions or delayed reversal attributable to the lender, and is capped at the amount of the loan disbursed; it is not a general compensation rate for every recovery complaint. Existing protections continue to apply before 1 January 2027."
  },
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
    "additionalSources": [
      {
        "url": "https://www.pfrda.org.in/en/web/pfrda/w/amendment-to-circular-dated-02.12.2025-regarding-kyc-requirements-for-nri-and-oci-subscribers-to-nps",
        "label": "PFRDA official circular page, published 13 November 2026"
      },
      {
        "url": "https://www.pfrda.org.in/en/regulatory-framework/circulars/active-circulars",
        "label": "PFRDA Active Circulars: current listing for PFRDA/2026/55/REG-POP/10"
      }
    ]
  },
{
  slug: 'rbi-card-atm-directions-november-2026',
  title: "RBI’s 2026 card, ATM and white-label ATM Directions: ₹23 cap, free counts and PoS limits",
  summary: "Three RBI Directions issued on 27 November and effective immediately consolidate card, ATM/PoS and white-label ATM rules. White-label ATM visits count within other-bank free transaction limits, operators cannot charge customers directly, and issuing banks remain primary for failed-transaction complaints; no blanket card fee or reward change is announced.",
  category: 'Banking',
  checkedAt: "2027-01-02",
  publishedAt: '2026-11-27',
  announcementDate: '2026-11-27',
  eventDate: '2026-11-27',
  dateLabel: "All three Directions effective immediately from",
  source: 'https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13760',
  sourceLabel: 'RBI Digital Payments – Card-based Transaction Directions, 2026 (RBI/DPSS/2026-27/477), dated 27 November 2026',
  sourceLocation: "Card Directions (RBI/DPSS/2026-27/477): commencement and applicability; card-network choice; contactless AFA; 24x7 card controls; tokenisation consent, use-case controls and limits; restriction on storing actual card data; customer awareness. ATM/PoS Directions (RBI/DPSS/2026-27/478): commencement; free ATM counts; failed transactions; customer charges and alerts; metro/non-metro identification; PoS cash withdrawal; credit-card/foreign-ATM charge exception; repeal annexure. White Label ATM Operators Directions (RBI/DPSS/2026-27/479): paragraphs 12–14 (WLA visits count in other-bank free transactions; no direct customer fee), 25–26 (optional ICCW facility and limits), and 33–34 (issuing-bank complaint responsibility; existing failed-ATM TAT/compensation framework).",
  audience: "Credit, debit and prepaid-card holders; savings-bank account holders using bank ATMs or authorised white-label ATMs; and customers using cash withdrawal at participating merchant PoS terminals. White-label ATM transactions count within the other-bank ATM free-transaction allowance. Issuer-specific card tariffs, cash-advance charges and account exceptions remain separate.",
  updateNote: "2 January 2027: re-opened the official RBI Card-based Transaction, ATM/PoS and White Label ATM Operators Directions (RBI/DPSS/2026-27/477, /478 and /479). All three remain dated 27 November 2026 and effective immediately; no superseding amendment was found. The consolidated directions continue to govern card controls, tokenisation, contactless AFA, ATM free-count/failed-transaction rules and white-label ATM responsibilities. No new blanket card fee or reward change is announced. 29 November 2026: the earlier version relied on dated RBI FAQs and left the 2026 Directions’ issue and commencement dates unconfirmed. The full Card-based Transaction and ATM/PoS texts were read; both are dated 27 November and effective immediately. A further check of the separate White Label ATM Operators Direction confirms that WLA visits count within the other-bank monthly free-transaction allowance, WLA operators cannot charge bank customers directly, and the issuing bank has primary responsibility for failed-WLA-transaction complaints. Existing failed-ATM turnaround-time and compensation instructions apply; no new compensation amount or deadline is inferred. No blanket card fee or reward change is announced.",
  facts: [
    'RBI issued the Digital Payments – Card-based Transaction Directions, 2026 (RBI/DPSS/2026-27/477) and the Cash Withdrawal Transactions through ATMs and PoS Directions, 2026 (RBI/DPSS/2026-27/478) on 27 November 2026. Both texts state that they take effect immediately from the date of issuance. The card Direction consolidates 25 earlier circulars; the ATM/PoS Direction repeals 17 listed circulars. A separate White Label ATM Operators Direction (RBI/DPSS/2026-27/479) was also issued on 27 November.',
    'At issue or re-issue, physical and virtual cards are to be enabled only for contact-based use at ATMs and PoS devices within India. Issuers must provide cardholders with facilities to enable card-not-present transactions (domestic and international), international card-present transactions and contactless transactions, and to switch transaction types on or off and set or modify limits within the issuer’s overall card limit. The facility must be available 24x7 through one or more of mobile applications, internet banking, ATMs or IVR, with SMS/email status information when card status changes. The card-control paragraph is not mandatory for prepaid gift cards and cards used at mass-transit systems.',
    'The Direction restates the contactless AFA relaxation for eligible small-value card-present transactions: an EMV-compliant contactless transaction up to ₹5,000 per transaction may be processed without an additional factor of authentication. Above that limit, the card must be processed as a contact transaction with AFA. A customer may choose contact-with-PIN even below ₹5,000; issuers and acquirers must facilitate that choice. This relaxation does not apply to ATM or card-not-present transactions and is not a newly announced November 2026 reward or fee benefit.',
    'For tokenised cards, registration on a token requestor’s app requires explicit customer consent authenticated through AFA; pre-selected, default, automatic or forced consent mechanisms are not permitted. Cardholders must be able to register or de-register cards for specific use cases and set or modify per-transaction and daily limits for tokenised transactions. The Direction says no charge may be recovered from the cardholder for tokenisation service.',
    'For eligible credit-card customers, issuers must provide an option to choose among multiple card networks at issue. For existing cardholders, the option may be provided at the next renewal. This is subject to exceptions: the network-choice requirement does not apply to issuers with 10 lakh or fewer active cards or to issuers using their own authorised card network. It is not an unconditional mid-cycle right to switch networks.',
    'For savings-bank account holders, the ATM Direction states a minimum of five free monthly transactions at the customer’s own bank ATMs, including financial and non-financial transactions. At other banks’ ATMs, the minimum is three per month at metro centres and five at non-metro centres; if customers use both categories, the combined other-bank free count remains capped at five. The six metro centres are Mumbai, New Delhi, Chennai, Kolkata, Bengaluru and Hyderabad. Other-bank cash withdrawals are subject to a maximum of ₹10,000 per transaction. Banks may offer more free transactions.',
    'After the mandated free ATM count is exhausted, a bank’s board-approved customer-charge policy is subject to a maximum of ₹23 per transaction plus applicable taxes. Banks must put in place a suitable mechanism to caution, advise or alert customers about the free transactions already used and charges that may apply next. ATMs must identify whether the location is metro or non-metro and display cash limits, free counts and charges in English, Hindi and the local language.',
    'ATM transactions that fail for technical reasons such as hardware, software, communication or cash-availability problems, and other declines attributable directly or wholly to the bank or service provider, are not to count as valid transactions; the Direction says no charge is to be levied for them. The ATM premises must display the ATM ID and the ATM-owning bank’s helpdesk/contact and toll-free customer-care numbers so customers can quote them when seeking assistance.',
    'Cash withdrawal at a participating merchant PoS terminal may be offered through debit cards, full-KYC prepaid payment instruments issued by banks or non-bank PPI issuers in India, and UPI. The maximum is ₹2,000 per transaction and ₹10,000 per month across Tier 1–6 centres; any customer charge cannot exceed 1% of the transaction amount. The facility is subject to the bank’s board-approved policy and merchant due diligence, and is available even when the customer does not buy goods or services.',
    'The ₹23 ATM customer-charge ceiling is not a universal cap for credit-card cash advances or ATM withdrawals abroad: the Direction expressly says banks may determine service charges for credit-card cash withdrawals and for ATMs located abroad. Basic Savings Bank Deposit Accounts also follow the separate provisions applicable to those accounts. Do not apply a normal savings-account debit-card free-count rule to a credit-card cash advance.',
    'The Card-based Transaction Directions also prohibit entities in the card-payment chain other than card issuers and/or card networks from storing actual card data for card-not-present transactions; only limited data such as the last four digits and issuer name may be stored for tracking/reconciliation under applicable standards. The Direction consolidates existing tokenisation and card-data rules; it does not announce a new card-reward earning rate, redemption value or issuer fee schedule.',
    "RBI’s White Label ATM Operators Directions, 2026 (RBI/DPSS/2026-27/479), issued on 27 November 2026 and effective immediately, apply to authorised white-label ATM operators (WLAOs). A white-label ATM is operated by an authorised non-bank entity rather than the customer’s own bank.",
    "Paragraph 12 of the WLA Direction says the monthly free-transaction count applicable to customers using other-bank ATMs includes transactions at white-label ATMs. Paragraph 14 says WLA operators may receive fees from banks for ATM-resource use but are not permitted to charge bank customers directly for using a WLA. After the other-bank free count is exhausted, the customer’s issuing bank may still levy its normal board-approved charge, subject to the ATM/PoS Direction’s ₹23-per-transaction plus applicable-taxes ceiling.",
    "For failed WLA transactions, paragraph 33 places primary responsibility for customer grievance redressal with the issuing bank; the sponsor bank supports it and the WLAO must provide relevant records. Paragraph 34 applies the existing RBI turnaround-time and compensation directions for failed bank-ATM transactions to WLAs. The WLA Direction does not announce a new compensation amount or a separate new resolution deadline.",
    "The WLA Direction permits operators to offer interoperable card-less cash withdrawal (ICCW), including UPI-authorised transactions, if they choose to provide the facility. Charges remain limited to those prescribed under existing interchange/customer-charge instructions and withdrawal limits follow regular on-us/off-us ATM limits; availability is not guaranteed at every WLA.",
  ],
  actions: [
    'After receiving or renewing a card, review the issuer’s card controls for domestic and international online use, international PoS, ATM and contactless transactions. Enable only the channels you intend to use, set limits within the issuer’s permitted range and keep status alerts enabled. Issuers may provide the 24x7 controls through one or more of the channels listed in the Direction, not necessarily every channel.',
    'When counting ATM transactions, distinguish your own bank’s ATMs from other banks’ ATMs and check whether an other-bank ATM is in one of the six metro centres. The Direction requires the ATM to identify its metro/non-metro status. Check whether your account is a Basic Savings Bank Deposit Account, because its free-transaction treatment is separate, and check whether your bank offers more than the RBI minimum.',
    'If an ATM transaction fails, retain the date, time, amount, transaction reference and ATM ID displayed at the premises. If a bank/provider-attributable failure is counted or charged, raise it with the bank linked to the account using its official complaint channel; the Direction references RBI’s existing failed-transaction turnaround/compensation framework but does not promise an outcome for every dispute.',
    'At a merchant, ask whether PoS cash withdrawal is offered and check the displayed charge before using it. The RBI limit is up to ₹2,000 per transaction and ₹10,000 per month, with any customer charge capped at 1%; the facility is not guaranteed at every merchant.',
    'For a credit-card cash advance or a withdrawal at an ATM abroad, check the current card MITC and issuer tariff. Do not assume the ₹23 savings-account ATM cap applies to those transactions.',
    'For card fees, rewards, annual charges and cash-advance interest, continue to use the current issuer-specific MITC and product schedule. These RBI consolidations do not establish a blanket card fee or rewards change.',
    "If you use a white-label ATM, count that visit within your other-bank ATM free-transaction allowance; it is not an extra free category. The WLA operator cannot add a direct customer-use fee, although your issuing bank’s normal charge may apply after the free count is exhausted.",
    "For a failed white-label ATM transaction, complain to the bank that issued the card/account and provide the ATM ID, date, time, amount and transaction reference. Existing RBI failed-ATM turnaround-time and compensation instructions apply; do not assume a new or fixed compensation amount from the WLA Direction.",
  ],
  limits: "Checked 29 November 2026. Announcement/issue date: 27 November 2026. The Card-based Transaction, ATM/PoS and White Label ATM Operators Directions state that they are effective immediately from issuance. The ATM free counts stated here apply to savings-bank account holders; Basic Savings Bank Deposit Accounts are governed separately, and banks may provide more free transactions. Transactions at authorised white-label ATMs count within the other-bank ATM free-transaction count; the WLA operator cannot charge the bank customer directly, but the issuing bank’s normal post-free-count charge policy may still apply subject to the ATM Direction’s ₹23 plus applicable taxes ceiling. For failed WLA transactions, the issuing bank has primary customer-grievance responsibility and existing failed-ATM turnaround-time and compensation instructions apply; the WLA Direction does not set a new customer compensation amount or separate TAT. The ₹23 ceiling does not apply to credit-card cash advances or withdrawals at ATMs abroad, for which banks may determine charges. The PoS cash-withdrawal facility depends on the bank’s board-approved policy and participating merchant availability; it is not guaranteed at every outlet. Card-network choice is subject to the stated issuer-size and proprietary-network exceptions. Prepaid gift cards and mass-transit cards are exempt from the card-control paragraph. The 2026 Directions consolidate prior circulars; no blanket new card fee, reward devaluation, increase in free ATM transactions, refund entitlement or customer-specific outcome is inferred. Card/account tariffs and credit-card cash-advance charges remain issuer-specific.",
  additionalSources: [
    { url: 'https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13761', label: 'RBI: Cash Withdrawal Transactions through ATMs and PoS Directions, 2026 (RBI/DPSS/2026-27/478)' },
    { url: 'https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13762', label: 'RBI: White Label ATM Operators Directions, 2026 (RBI/DPSS/2026-27/479)' },
    { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13760&Mode=0', label: 'RBI notification page: Card-based Transaction Directions, 2026' },
    { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13761&Mode=0', label: 'RBI notification page: ATM and PoS Directions, 2026' },
    { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13762&Mode=0', label: 'RBI notification page: White Label ATM Operators Directions, 2026' },
    { url: 'https://www.rbi.org.in/scripts/FS_FAQs.aspx?Id=103&fn=9', label: 'RBI: Card Transactions FAQ, updated 11 May 2023 (dated background reference)' },
    { url: 'https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=75', label: 'RBI: ATM/White Label ATM FAQ, updated 4 July 2025 (dated background reference)' }
  ]
},
{
  slug: "nippon-india-fund-manager-changes-november-2026",
  title: "Nippon India changes fund-management responsibilities in four schemes after commodities manager resigns",
  summary: "Notice Cum Addendum No. 91 dated 27 November records Vikram Dhawan's resignation and revised manager lists for Multi Asset Allocation Fund, Silver ETF, ETF Gold BeES and Multi-Asset Omni FoF. The notice does not announce other scheme-term changes.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  announcementDate: "2026-11-27",
  eventDate: "2026-11-27",
  dateLabel: "Fund-management change effective at close of business",
  source: "https://mf.nipponindiaim.com/InvestorServices/Addenda/91-Resignation-of-fund-manager-and-fund-management-responsibilities.pdf",
  sourceLabel: "Nippon India Mutual Fund Notice Cum Addendum No. 91 dated 27 November 2026",
  sourceLocation: "PDF page 1: resignation, effective time and revised fund-management responsibility tables for four schemes.",
  audience: "Existing investors in Nippon India Multi Asset Allocation Fund, Nippon India Silver ETF, Nippon India ETF Gold BeES and Nippon India Multi-Asset Omni FoF.",
  facts: [
    "Nippon Life India Asset Management's Notice Cum Addendum No. 91 is dated 27 November 2026. It records the resignation of Vikram Dhawan, Fund Manager - Commodities, who ceased to be Key Personnel at close of business on 27 November 2026. Checked 28 November 2026.",
    "The notice revises fund-management responsibilities for four schemes: Nippon India Multi Asset Allocation Fund; Nippon India Silver ETF; Nippon India ETF Gold BeES; and Nippon India Multi-Asset Omni FoF.",
    "For Nippon India Multi Asset Allocation Fund, the revised manager list is Vinay Sharma, Saif Mukadam, Sushil Budhia, Kinjal Desai (Overseas Investment) and Amber Singhania (Assistant Fund Manager - Overseas Investments). Vikram Dhawan is removed from the list.",
    "For Nippon India Silver ETF and Nippon India ETF Gold BeES, the revised fund manager is Saif Mukadam.",
    "For Nippon India Multi-Asset Omni FoF, the revised fund managers are Sushil Budhia, Shirish Guthe and Saif Mukadam.",
    "This notice records a resignation and reassignment of fund-management responsibilities. It does not announce a change to the schemes' investment objectives, asset-allocation limits, fees or exit-load terms; the addendum says all other SID/KIM/SAI provisions remain unchanged."
  ],
  actions: [
    "If you hold one of the four named schemes, compare the current fund-manager list in the latest SID/KIM and the next factsheet with the revised names in Notice Cum Addendum No. 91.",
    "Do not infer a change in investment strategy, expected returns, risk level or portfolio quality from the manager change alone. Review the scheme's current portfolio and documents separately.",
    "The notice does not state a special exit window or transaction deadline. Do not assume one exists because of this fund-manager change."
  ],
  limits: "Checked 28 November 2026. Notice and announcement date: 27 November 2026. Vikram Dhawan ceased to be Key Personnel at close of business on 27 November. The revised responsibility lists apply to four named schemes only. The notice says all other SID/KIM/SAI provisions remain unchanged. No performance, portfolio-quality, riskometer, fee or exit-option inference is made.",
  additionalSources: [
    {
      url: "https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/",
      label: "Nippon India Mutual Fund official Notice and Addendum register"
    }
  ]
},
{
  slug: "nippon-india-idcw-fresh-subscription-suspension-december-2026",
  title: "Nippon India suspends fresh IDCW-option subscriptions in 28 schemes from 2 December",
  summary: "A 25 November addendum stops fresh and additional lump sums, switch-ins, new SIP/STP registrations and SIP amount changes under the IDCW option of 28 named schemes. Existing SIPs and STPs registered before the effective date continue.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  announcementDate: "2026-11-25",
  eventDate: "2026-12-02",
  dateLabel: "Fresh IDCW-option restrictions effective",
  statusLabel: "Subscription restrictions",
  source: "https://mf.nipponindiaim.com/InvestorServices/Addenda/suspension-of-subscription-in-IDCW-final.pdf",
  sourceLabel: "Nippon India Mutual Fund Notice Cum Addendum No. 89 dated 25 November 2026",
  sourceLocation: "PDF page 1: effective date, 28-scheme list, restricted transaction types, existing SIP/STP treatment, 3 pm transaction cut-off and regulatory-contribution exception.",
  audience: "Existing and prospective investors using the IDCW option of any of the 28 Nippon India schemes named in the notice. The restriction is option- and scheme-specific, not a closure of every Nippon India scheme.",
  facts: [
    "Nippon Life India Asset Management's Notice Cum Addendum No. 89 is dated 25 November 2026. It suspends fresh subscriptions under the IDCW option of the listed schemes with effect from 2 December 2026, until further notice. Checked 28 November 2026.",
    "From 2 December, the notice says fresh or additional lump-sum investments, switch-ins, new SIP registrations, new STP registrations, and SIP amount-modification or Step-Up requests will not be accepted in the IDCW option of the listed schemes. It does not announce a blanket suspension of all transactions in every option of those schemes.",
    "Transactions in the affected IDCW options received and time-stamped on or before 3:00 pm on 1 December 2026 are to be accepted and processed at the applicable NAV. This is the cut-off stated in the AMC notice; investors should also confirm any earlier operational cut-off imposed by their transaction platform.",
    "SIPs and STPs registered before 2 December will continue under the respective scheme option, according to the scheme documents. The notice does not state that existing SIPs or STPs are automatically cancelled. It does not make a separate statement about existing SWPs.",
    "The 28 schemes named are: Nippon India Arbitrage Fund; Nippon India Index Fund - Nifty 50 Plan; Nippon India Index Fund - BSE Sensex Plan; Nippon India Nifty Smallcap 250 Index Fund; Nippon India Nifty Alpha Low Volatility 30 Index Fund; Nippon India Nifty Bank Index Fund; Nippon India Nifty IT Index Fund; Nippon India Nifty 500 Equal Weight Index Fund; Nippon India Nifty 500 Momentum 50 Index Fund; Nippon India Nifty 500 Low Volatility 50 Index Fund; Nippon India Nifty 500 Quality 50 Index Fund; Nippon India BSE Sensex Next 30 Index Fund; Nippon India Nifty India Manufacturing Index Fund; Nippon India Nifty Midcap 150 Index Fund; Nippon India Nifty 50 Value 20 Index Fund; Nippon India Nifty Auto Index Fund; Nippon India Nifty Realty Index Fund; Nippon India CRISIL-IBX Financial Services 9-12 Months Debt Index Fund; Nippon India CRISIL-IBX Financial Services 3-6 Months Debt Index Fund; Nippon India Nifty AAA CPSE Bond Plus SDL - Apr 2027 Maturity 60:40 Index Fund; Nippon India CRISIL - IBX AAA Financial Services - Dec 2026 Index Fund; Nippon India CRISIL - IBX AAA Financial Services - Jan 2028 Index Fund; Nippon India Nifty SDL Plus G-Sec - Jun 2028 Maturity 70:30 Index Fund; Nippon India Nifty G-Sec Jun 2036 Maturity Index Fund; Nippon India Nifty SDL Plus G-Sec - Jun 2029 Maturity 70:30 Index Fund; Nippon India Nifty G-Sec Sep 2027 Maturity Index Fund; Nippon India Nifty G-Sec Oct 2028 Maturity Index Fund; and Nippon India Nifty Next 50 Junior BeES FOF.",
    "The addendum exempts investments mandated by regulatory requirements, including designated-employee alignment-of-interest contributions and mandatory AMC contributions to its schemes. The exemption is not a general exception for ordinary investor transactions."
  ],
  actions: [
    "Check the exact scheme, plan and IDCW option before placing a transaction. If a fresh or additional lump sum, switch-in, new SIP/STP, SIP amount modification or Step-Up is intended, review the AMC notice before 2 December and confirm the platform's processing cut-off.",
    "If an affected IDCW-option transaction is to be submitted before the change, the AMC notice says it must be received and time-stamped by 3:00 pm on 1 December. Do not assume a platform will accept it until that time; platform cut-offs can be earlier.",
    "Existing SIPs and STPs registered before 2 December are stated to continue. Check the current scheme statement and AMC service channel if you want to cancel or change a registration; do not assume it has stopped automatically.",
    "Do not apply this notice to every Nippon India scheme or to every option. The addendum names 28 schemes and specifically restricts their IDCW options."
  ],
  limits: "Checked 28 November 2026. Announcement/addendum date: 25 November 2026. Effective date: 2 December 2026. This is a restriction on fresh transactions in the IDCW option of the 28 named schemes, not a blanket closure of all Nippon India schemes or all plan options. Existing SIPs and STPs registered before the effective date continue. No separate rule for existing SWPs is stated. Transactions time-stamped by 3:00 pm on 1 December are accepted at applicable NAV under the notice; platform cut-offs may be earlier. Regulatory-mandated investments are exempt. No redemption, refund, tax or return outcome is inferred.",
  additionalSources: [
    {
      url: "https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/",
      label: "Nippon India Mutual Fund official Notice and Addendum register"
    }
  ]
},
{
  slug: "nippon-india-crisil-ibx-aaa-dec-2026-index-fund-merger-december-2026",
  title: "Nippon India merges its Dec 2026 AAA Financial Services index fund: consent or exit window ends 31 December",
  summary: "Notice Cum Addendum No. 90 dated 27 November merges the Dec 2026 target-maturity index fund into the Financial Services 9-12 Months Debt Index Fund. Merging-scheme holders need positive consent to continue; surviving-scheme holders receive a separate no-exit-load exit window.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  announcementDate: "2026-11-27",
  eventDate: "2026-12-31",
  dateLabel: "Merger effective after close; consent and exit window ends at 3 pm",
  statusLabel: "Limited-time offer",
  source: "https://mf.nipponindiaim.com/InvestorServices/Addenda/90-Merger-Crisil-IBX-Dec-26-with-NI-9-12-index.pdf",
  sourceLabel: "Nippon India Mutual Fund Notice Cum Addendum No. 90 dated 27 November 2026",
  sourceLocation: "PDF pages 1–4: merging and surviving schemes, consequences, positive-consent period, surviving-scheme exit option, effective date, systematic-plan treatment, lien/encumbrance exceptions and tax section.",
  audience: "Existing unitholders of Nippon India CRISIL - IBX AAA Financial Services - Dec 2026 Index Fund (the merging scheme) and Nippon India CRISIL-IBX Financial Services 9-12 Months Debt Index Fund (the surviving scheme).",
  facts: [
    "Nippon Life India Asset Management's Notice Cum Addendum No. 90 is dated 27 November 2026. The AMC and trustee boards approved the proposal on 22 and 23 July 2026 respectively; SEBI communicated its no-objection on 13 November 2026. The merger notice is the 27 November announcement checked for this update.",
    "The merging scheme is Nippon India CRISIL - IBX AAA Financial Services - Dec 2026 Index Fund. It is proposed to merge into Nippon India CRISIL-IBX Financial Services 9-12 Months Debt Index Fund, the surviving scheme. The notice describes this as a change in fundamental attributes. It says the surviving scheme's features will not change after the merger.",
    "For holders of the merging scheme who want to continue in the surviving scheme, the AMC requires positive consent between 2 December and 31 December 2026, up to 3:00 pm on 31 December. Units are to be allotted in the surviving scheme at its NAV on the effective date. Only free units are considered for the merger.",
    "If a merging-scheme holder does not submit positive consent by 3:00 pm on 31 December, the notice treats the holder as not agreeing to the merger. No action is required to receive redemption: the investment is to be redeemed at the applicable NAV on the maturity/effective date, with proceeds remitted within three working days after that date. This is a scheme-specific merger provision, not a general redemption promise.",
    "Existing holders of the surviving scheme receive a separate 30-day exit option without exit load from 2 December through 31 December 2026, up to 3:00 pm on the final day. A surviving-scheme holder who does not redeem by the deadline is deemed to have consented to the changes and continues in that scheme.",
    "For merging-scheme holders who positively consent and continue, existing SIP/STP/SWP registrations are stated to continue under the corresponding plan/option of the surviving scheme from the effective date. Holders who do not want future systematic transactions must apply to cancel those registrations.",
    "The merger takes effect after close of business on 31 December 2026, or on the next business day if 31 December is a non-business day. The notice says the merging scheme's index matures on 31 December 2026.",
    "Units that are pledged or otherwise encumbered have special restrictions. The notice says lien/pledge release is required before the relevant exit or merger processing; holders with demat units should coordinate with their depository participant and verify the required release steps with the AMC/RTA.",
    "The addendum has a separate tax section distinguishing merger treatment from an investor-initiated redemption/switch during the exit period. Individual tax consequences depend on acquisition dates, holding periods and investor status; this article does not calculate or promise an individual's tax result."
  ],
  actions: [
    "If you hold the merging scheme, read Notice Cum Addendum No. 90 and decide whether to provide positive consent to continue in the surviving scheme. The stated deadline is 3:00 pm on 31 December 2026. If you do not consent, the notice provides for redemption at the applicable NAV on the effective date.",
    "If you hold the surviving scheme, note the separate no-exit-load window from 2 December to 31 December, up to 3:00 pm on the final day. If you take no action, the notice says you are deemed to consent to the changes.",
    "If you have SIP, STP or SWP registrations in the merging scheme, check whether you want them to continue under the surviving scheme. The notice says continuing registrations carry over; cancel them if you do not want future transactions.",
    "If units are pledged, lien-marked or otherwise encumbered, contact the depository participant/AMC/RTA early. The notice imposes release requirements and does not promise that encumbered units can be processed like free units.",
    "Read the tax section of the notice and seek individual tax advice before choosing a redemption or switch. Do not assume that an investor-initiated exit has the same treatment as the scheme merger."
  ],
  limits: "Checked 28 November 2026. Board approvals: 22–23 July 2026; SEBI no-objection: 13 November; public Notice Cum Addendum No. 90: 27 November. Positive-consent and surviving-scheme exit period: 2–31 December, ending at 3:00 pm IST on 31 December. Merger effective after close of business on 31 December or next business day if needed. The merging scheme's unitholders must positively consent to continue; non-consenting units are to be redeemed at applicable NAV. The surviving scheme's holders have a separate optional no-exit-load window; no action is treated as consent. Pledged/encumbered units have additional release conditions. No individual redemption value, payment date beyond the notice's three-working-day statement, tax result or investment recommendation is inferred.",
  additionalSources: [
    {
      url: "https://mf.nipponindiaim.com/InvestorServices/Addenda/Letter-to-Unit-holder-Merger-Crisil-IBX-Dec-26-with-NI-9-12-index.pdf",
      label: "Nippon India letter to unitholders dated 23 November 2026"
    },
    {
      url: "https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/",
      label: "Nippon India Mutual Fund official Notice and Addendum register"
    }
  ]
},
{
  slug: "nippon-india-crisil-ibx-sdl-june-2037-nfo-extension-november-2026",
  title: "Nippon India CRISIL-IBX SDL June 2037 NFO extended to 30 November; reopening by 4 December",
  summary: "Nippon India's 23 November addendum extends the NFO close from 26 to 30 November and moves the reopening deadline to 4 December. NSE's 25 November circular separately sets the revised allotment date and NSE-platform funds deadline.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  announcementDate: "2026-11-23",
  eventDate: "2026-11-30",
  dateLabel: "Revised NFO closing date",
  statusLabel: "Limited-time offer",
  source: "https://mf.nipponindiaim.com/InvestorServices/Addenda/88-NFO-close-and-reopen-date-change.pdf",
  sourceLabel: "Nippon India Mutual Fund Notice Cum Addendum No. 88 dated 23 November 2026",
  sourceLocation: "PDF page 1: revised NFO close and reopening dates. The original AMC product note supplies the scheme objective, risk labels, asset allocation, minimum application and exit load; the NSE circular supplies the NSE-platform allotment and clear-funds deadline.",
  audience: "Readers who were checking the Nippon India CRISIL - IBX SDL - June 2037 Index Fund NFO, especially investors using the NSE MF Invest platform. This is a date correction, not an investment recommendation.",
  facts: [
    "Nippon India Mutual Fund Notice Cum Addendum No. 88 is dated 23 November 2026. It changes the NFO closing date from 26 November to 30 November 2026 and changes the date by which the scheme reopens for continuous sale and repurchase from 2 December to no later than 4 December. Checked 28 November 2026.",
    "The NSE's circular dated 25 November 2026 (NSE/NMFTM/77584, circular 1866/2026) confirms the revised NFO close date of 30 November and allotment date of 3 December. For transactions on the NSE MF Invest platform, clear funds through any payment mode must be received in the designated Clearing Corporation account on or before 1:00 am on 1 December 2026.",
    "The AMC product note describes the scheme as an open-ended target-maturity index fund tracking the CRISIL - IBX SDL Index - June 2037. The index covers State Development Loan securities maturing from 1 July 2036 to 30 June 2037 and has a target index maturity of 30 June 2037.",
    "The AMC product note lists a Moderate riskometer for both the scheme and benchmark and a Potential Risk Class of A-III: relatively high interest-rate risk and relatively low credit risk. These are the NFO-stage labels and may change after actual investments are made.",
    "The product note lists 95–100% in instruments representing the underlying SDL index and 0–5% in cash, cash equivalents and money-market instruments. It lists a ₹1,000 minimum NFO application and nil exit load.",
    "The AMC product note explicitly says the scheme is neither capital protected nor a guaranteed-return product. A target maturity date, sovereign-issued SDL holdings and a Moderate riskometer do not remove market, interest-rate, liquidity or tracking-error risks."
  ],
  actions: [
    "If considering this NFO, use the revised 30 November closing date in the AMC addendum, not the original 26 November date in the older product note. Confirm the live status and platform cut-off before submitting a transaction.",
    "For transactions through NSE MF Invest, the NSE circular requires clear funds to reach the designated Clearing Corporation account by 1:00 am on 1 December. This is an NSE-platform deadline, not a universal cut-off for every distributor or platform.",
    "Review the scheme's relatively high interest-rate-risk classification, target index maturity in June 2037, tracking-error exposure and lack of capital protection/guaranteed returns before making any decision.",
    "Check the AMC's latest addenda and the transaction platform for any further date or operational update. Do not treat the original product-note dates as current after the 23 November addendum."
  ],
  limits: "Checked 28 November 2026. AMC addendum date: 23 November; NSE operational circular date: 25 November. Revised NFO close: 30 November; NSE allotment date: 3 December; AMC says reopening no later than 4 December. The 1:00 am on 1 December clear-funds deadline applies specifically to NSE MF Invest. No BSE-platform operational cut-off is asserted here. The AMC product note is dated before the extension and its original 26 November close date is superseded by Addendum No. 88. Scheme risk labels are NFO-stage labels. No return, capital protection, tax result or investment recommendation is inferred.",
  additionalSources: [
    {
      url: "https://mf.nipponindiaim.com/FundsAndPerformance/ProductNotes/Product-Note-NipponIndia-CRISIL-IBX-SDL-June-2037-Index-Fund.pdf",
      label: "Nippon India official product note: scheme objective, index maturity, risk labels, allocation and minimum application"
    },
    {
      url: "https://nsearchives.nseindia.com/content/circulars/NMF77584.pdf",
      label: "NSE circular 1866/2026 dated 25 November 2026: revised allotment date and NSE-platform funds deadline"
    },
    {
      url: "https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/",
      label: "Nippon India Mutual Fund official Notice and Addendum register"
    }
  ]
},
{
  slug: "bandhan-nifty-commodities-index-fund-nfo-december-2026",
  title: "Bandhan Nifty Commodities Index Fund NFO closes 3 December: Very High Risk and ₹1,000 lump-sum minimum",
  summary: "The 29 October KIM lists a 23 November–3 December NFO and an 11 December reopening. The scheme tracks the Nifty Commodities Index; both scheme and benchmark are Very High Risk, with 95–100% in index-linked securities and derivatives.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  eventDate: "2026-12-03",
  dateLabel: "NFO closes (check the AMC's current cut-off)",
  statusLabel: "Limited-time offer",
  source: "https://storage.googleapis.com/nonprod-static-assets-121to59kaawfgfi7bol/2026/11/612644cf-kim-bandhan-nifty-commodities-index-fund.pdf",
  sourceLabel: "Bandhan Mutual Fund Key Information Memorandum dated 29 October 2026",
  sourceLocation: "KIM page 1: scheme and benchmark riskometers, NFO dates and reopening; page 3: asset allocation, derivative permissions and tracking-error risks; page 9: minimum purchase, SIP and STP; page 10: nil exit load and estimated Base Expense Ratio; pages 11–13: additional trading costs and expense disclosures.",
  audience: "Readers comparing the upcoming Bandhan Nifty Commodities Index Fund NFO with broader equity index funds. This is factual scheme-document coverage, not an investment recommendation.",
  facts: [
    "The AMC's official NFO page and its 29 October 2026 KIM list the NFO period as 23 November–3 December 2026. The KIM lists 11 December 2026 as the reopening date and also says continuous subscription and redemption will reopen within five business days from allotment. No separate public announcement date was established. Checked 28 November 2026.",
    "The open-ended index scheme seeks to replicate the Nifty Commodities Index. Bandhan's AMC page describes the index as 30 companies across commodity-linked sectors including energy, metals, mining, power, construction materials and chemicals. The KIM's normal allocation range is 95–100% in securities belonging to the Nifty Commodities Index (including stock and index derivatives) and 0–5% in money-market and other liquid instruments. The KIM describes derivative permissions when index securities are unavailable or insufficient; because the full SID's aggregate derivative wording could not be reconciled in this check, no combined derivative cap is stated here.",
    "The KIM's NFO-stage riskometers show Very High Risk for both the scheme and its benchmark. The KIM says the label is based on an internal assessment and may change after actual investments are made.",
    "The KIM lists a minimum NFO lump-sum purchase of ₹1,000, a SIP minimum of ₹100 with at least six instalments, and a ₹500 minimum STP. It lists nil exit load.",
    "The KIM says tracking error is not expected to exceed 2% per annum under normal circumstances, but actual tracking error can be higher or lower. It describes daily tracking-error and monthly tracking-difference disclosures after launch.",
    "The KIM estimates a Base Expense Ratio of up to 0.90% of daily net assets. This is not a confirmed current TER: the KIM separately lists brokerage, transaction costs and statutory levies, and directs readers to the AMC's current TER disclosure. The KIM states that the units have not been approved or recommended by SEBI and that SEBI has not certified the document's accuracy or adequacy. The scheme does not assure or guarantee returns.",
    "A new scheme has no live performance record at launch; the NFO terms do not establish future returns."
  ],
  actions: [
    "Read the current KIM and the complete SID and check the AMC NFO page for any later addendum before relying on the 3 December closing date or the listed 11 December reopening date. The documents do not establish a universal platform cut-off time.",
    "Understand that the index is concentrated in commodity-linked businesses and that the scheme is labelled Very High Risk at the NFO stage. Do not treat it as a substitute for a diversified all-market portfolio.",
    "Check the minimum that applies to the transaction: the KIM lists ₹1,000 for a lump sum, ₹100 for a SIP with at least six instalments, and ₹500 for an STP.",
    "After the scheme launches, review its actual TER, portfolio and tracking-error disclosures. Treat the 0.90% figure as an estimated Base Expense Ratio, not the final total expense ratio; the KIM separately lists brokerage, transaction costs and statutory levies. The KIM says the scheme has no performance track record.",
    "Do not treat the scheme's stated objective as a return promise or use the NFO terms as a valuation shortcut."
  ],
  limits: "Checked 28 November 2026. The KIM is dated 29 October 2026; the NFO is listed for 23 November–3 December and the KIM lists 11 December as the reopening date, subject to the within-five-business-days-from-allotment wording. A separate announcement date was not established. Both NFO-stage riskometers are Very High Risk but may change after actual investments. The KIM's asset-allocation table includes index-linked stock and index derivatives; it separately describes derivative permissions, but the exact aggregate cap is not stated because the full SID wording could not be reconciled in this check. The scheme has no performance history at launch, tracking error is possible, and returns are not guaranteed. The estimated BER is up to 0.90%; actual TER and additional trading costs must be checked in current AMC disclosures. The KIM says SEBI has not approved or recommended the units or certified the document. No investment recommendation or ranking change is made.",
  additionalSources: [
    { url: "https://bandhanmutual.com/nfo/bandhan-nifty-commodities-index-fund/", label: "Bandhan Mutual Fund: official NFO page, sector description, 30-company index summary and riskometer" },
    { url: "https://storage.googleapis.com/nonprod-static-assets-121to59kaawfgfi7bol/2026/11/b0fe4012-sid-bandhan-nifty-commodities-index-fund.pdf", label: "Bandhan Nifty Commodities Index Fund Scheme Information Document dated 29 October 2026" },
    { url: "https://bandhanmutual.com/statutory-disclosures/total-expense-ratio", label: "Bandhan Mutual Fund: current daily and historical total expense ratio disclosures" }
  ]
},
{
  slug: "quant-nifty-next-50-index-fund-nfo-december-2026",
  title: "quant Nifty Next 50 Index Fund NFO closes 7 December: Very High Risk and ₹5,000 minimum",
  summary: "The 20 November KIM/SID lists a 25 November–7 December NFO. Both scheme and benchmark are Very High Risk; the minimum initial purchase is ₹5,000, additional purchase is ₹1,000 and the stated exit load is nil.",
  category: "Mutual funds",
  checkedAt: "2026-11-28",
  publishedAt: "2026-11-28",
  eventDate: "2026-12-07",
  dateLabel: "NFO closes (check the AMC's current cut-off)",
  statusLabel: "Limited-time offer",
  source: "https://www.quantmutual.com/Admin/SIDPdf/KIM_quant_Nifty_Next_50_Index_Fund.pdf",
  sourceLabel: "quant Mutual Fund Key Information Memorandum dated 20 November 2026",
  sourceLocation: "KIM pages 1–2: scheme, benchmark, NFO dates and riskometers; pages 12–14: minimum purchases, exit load and expenses; page 3: tracking-error expectation. SID pages 1–2 independently match the scheme, NFO dates and risk labels.",
  audience: "Readers comparing the quant Nifty Next 50 Index Fund NFO with other equity index funds. This is factual scheme-document coverage, not an investment recommendation.",
  facts: [
    "The current AMC downloads page lists the scheme's KIM and SID. Both are dated 20 November 2026 and state an NFO period of 25 November–7 December 2026. The KIM says the scheme will reopen for continuous sale and repurchase within five business days from allotment; it does not give a fixed calendar reopening date. Checked 28 November 2026.",
    "The scheme is an open-ended passive index fund seeking to track the Nifty Next 50 Total Return Index before expenses, subject to tracking error. The KIM identifies the same index as its benchmark.",
    "The NFO-stage riskometers show Very High Risk for both the scheme and benchmark. The KIM says this internal NFO-stage label may change after actual investments are made.",
    "The KIM lists a minimum initial purchase of ₹5,000 and a minimum additional purchase of ₹1,000. It does not state a SIP minimum in the checked KIM, so no SIP amount is asserted here.",
    "The KIM lists no entry load and nil exit load for both the NFO and continuous offer as at the document date. It says the AMC/Trustee may modify the exit-load structure prospectively under the SEBI Mutual Fund Regulations.",
    "The KIM states a maximum Base Expense Ratio of up to 0.90% per annum. This is not the same as a confirmed current TER: brokerage, transaction costs and statutory levies may also apply, and the AMC says actual TER details will be available from the first NAV date.",
    "The KIM says the AMC will endeavour to keep tracking error within 2% per annum under normal circumstances, but it may exceed that level in abnormal market conditions or during index rebalancing. Daily tracking-error and monthly tracking-difference disclosures are specified.",
    "The scheme is new and has no performance history at launch. The KIM/SID state that SEBI has not approved or recommended the units or certified the accuracy or adequacy of the offer documents. The ₹10 NFO unit price is not a valuation signal."
  ],
  actions: [
    "Check the current AMC downloads page and any later addendum before relying on the 7 December closing date. The KIM does not establish a universal platform cut-off time.",
    "Read the Very High Risk labels and understand that an index fund can still experience substantial equity-market volatility. Passive tracking does not remove market risk or tracking error.",
    "Check the transaction minimum: the KIM lists ₹5,000 for the initial purchase and ₹1,000 for an additional purchase. Do not assume a SIP minimum that the checked KIM does not state.",
    "After launch, compare the actual TER, daily tracking error and monthly tracking difference with the index. Treat the 0.90% figure as the maximum Base Expense Ratio stated in the KIM, not as the actual charge.",
    "Do not treat the ₹10 NFO unit price as evidence of cheapness or the scheme objective as a return guarantee."
  ],
  limits: "Checked 28 November 2026. The KIM and SID are dated 20 November 2026; the NFO is listed for 25 November–7 December. The reopening is stated as within five business days from allotment, not a fixed calendar date. No separate announcement date is asserted. Both NFO-stage riskometers are Very High Risk and may change after actual investments. The new scheme has no performance record. The KIM's up-to-0.90% figure is a maximum Base Expense Ratio, not a current TER; actual expenses can include brokerage, transaction costs and statutory levies. The KIM lists nil exit load at the date checked but permits prospective changes under the stated regulations. No SIP minimum is inferred. No investment recommendation or ranking change is made.",
  additionalSources: [
    { url: "https://www.quantmutual.com/downloads/kim", label: "quant Mutual Fund: current SID/KIM download index" },
    { url: "https://quantmutual.com/Admin/SIDPdf/SID_quant_Nifty_Next_50_Index_Fund.pdf", label: "quant Nifty Next 50 Index Fund Scheme Information Document dated 20 November 2026" },
    { url: "https://www.quantmutual.com/Admin/Pdf/quant_Nifty_Next_50_Index_Fund_-_NFO_Presentation.pdf", label: "quant Mutual Fund: NFO presentation dated November 2026" },
    { url: "https://www.quantmutual.com/statutory-disclosures", label: "quant Mutual Fund: statutory disclosures and actual TER information" }
  ]
},
{
  slug: 'rbi-final-money-mule-debit-hold-sop-july-2027',
  title: 'RBI money-mule debit-hold SOP: 7-day response window across six bank directions',
  summary: "RBI's six final bank-category KYC amendments set a 7-day customer explanation window and a 7-day bank decision period. A hold requires high suspicion and higher-level approval; day-31 removal is conditional. Default start is 1 July 2027, or earlier if a bank chooses.",
  category: 'Banking',
  checkedAt: '2026-12-01',
  publishedAt: '2026-11-28',
  announcementDate: '2026-11-27',
  eventDate: '2027-07-01',
  dateLabel: 'Default commencement; a bank may implement the SOP earlier',
  updateNote: "1 December 2026 correction: the complete official notification texts for Small Finance Banks and Urban Co-operative Banks are now independently readable, in addition to the four texts extracted on 28 November. All six final directions contain the same material customer-facing SOP: a seven-calendar-day explanation window, a seven-calendar-day bank decision period, conditional removal on day 31 after police reference, nodal-officer grievance handling and five-year debit-hold records. The earlier four-category limitation is superseded.",
  source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64062',
  sourceLabel: 'RBI Press Release 2026-2027/1584: six final KYC Amendment Directions on suspected money-mule accounts',
  sourceLocation: 'RBI press release dated 27 November 2026 confirms all six final KYC Amendment Directions and default commencement from 1 July 2027, or an earlier date chosen by a bank. The full final notification texts were independently read on 1 December 2026 for Commercial Banks (RBI/2026-27/311, SOP paragraph 68), Small Finance Banks (RBI/2026-27/312, paragraph 68), Payment Banks (RBI/2026-27/316, paragraph 67), Local Area Banks (RBI/2026-27/313, paragraph 67), Regional Rural Banks (RBI/2026-27/314, paragraph 67) and Urban Co-operative Banks (RBI/2026-27/315, paragraph 67). Record-retention paragraph numbering differs between bank directions; the material customer-facing SOP is materially parallel across all six.',
  additionalSources: [
    { url: 'https://www.rbi.org.in/Scripts/Fs_AmendmentDirections.aspx', label: 'RBI Amendment Directions index: all six 27 November 2026 KYC amendments' },
    { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13763&Mode=0', label: 'Commercial Banks KYC Second Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13764&Mode=0', label: 'Small Finance Banks KYC Second Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13768&Mode=0', label: 'Payment Banks KYC Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13765&Mode=0', label: 'Local Area Banks KYC Second Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13766&Mode=0', label: 'Regional Rural Banks KYC Second Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13767&Mode=0', label: 'Urban Co-operative Banks KYC Second Amendment Directions, 2026 — full SOP text checked' },
    { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5170', label: 'RBI 11 September 2026 draft text — historical comparison only, not the final directions' }
  ],
  audience: 'Customers of Commercial Banks, Small Finance Banks, Payment Banks, Local Area Banks, Regional Rural Banks and Urban Co-operative Banks. This is a future bank procedure; it does not mean any particular account is flagged or that every suspicious transaction automatically triggers a debit hold.',
  facts: [
    "RBI's 27 November 2026 press release confirms six final KYC Amendment Directions covering Commercial Banks, Small Finance Banks, Payment Banks, Local Area Banks, Regional Rural Banks and Urban Co-operative Banks. Each direction takes effect from 1 July 2027, or from an earlier date that the relevant bank may choose.",
    'The six final texts define a highly suspicious account/transaction by reference to a bank assessment that a debit hold is needed to help prevent further flow of proceeds linked to an offence specified in the Schedule to the Act, a financial fraud or terrorist financing, or a direction from a competent authority. The directions expressly clarify that not every account involving a suspicious transaction is necessarily a highly suspicious account.',
    'Banks must use objective parameters while seeking to avoid wrongly identifying genuine transactions/accounts. A bank may place a debit hold on the suspected transaction amount or the account. Its internal policy must require a high degree of suspicion and appropriately higher-level approval; mechanical application of an account-level hold must be avoided.',
    'After placing a debit hold, the bank must promptly notify the account holder digitally when a mobile number or email address is on record; otherwise, notification is due by the end of the next working day. The notice must give the reasons, the removal process and the concerned officer’s contact details, and seek the customer’s explanation/justification with documents, if any, within seven calendar days from the date of the hold.',
    'The bank must examine the explanation and decide promptly, and no later than seven calendar days after receiving it: remove the hold if satisfied, or continue it and report to the jurisdictional police authority with reasons. If no explanation is received within seven calendar days after notifying the customer, the bank must continue the hold and report it with reasons.',
    'After referring the matter to the jurisdictional police authority, the bank must conduct enhanced due diligence. If no legally issued direction specifically requiring continuation is received within 30 calendar days from the reference, the bank must remove the hold on the 31st day only if it is satisfied with the enhanced due diligence. Otherwise the hold may continue; this is not an unconditional 31-day maximum.',
    'Banks must designate nodal officers at appropriate levels, prominently publish their contact details on the bank website and at branches, acknowledge complaints on receipt and resolve them within 30 calendar days. The bank must also maintain a management information system to log, track and monitor complaints under the SOP.',
    'Banks must retain for five years the specified information about amounts/accounts placed on debit hold, including the hold and release dates, reasons, and correspondence with the account holder and jurisdictional police authority.',
    'The final directions allow banks to review holds placed before the SOP and apply its provisions suitably. They do not promise automatic release of existing restrictions.'
  ],
  actions: [
    'If a bank restricts an account before its chosen SOP start date, ask for the current written reason and the bank, statutory or law-enforcement instruction relied on. Do not assume the future 2027 procedure already governs a present restriction.',
    'Once the relevant bank implements the SOP, read the hold notice carefully. Use the officer contact stated in it and provide the requested explanation and supporting documents within seven calendar days from the date of the debit hold; retain proof of submission.',
    'If the bank continues the hold after reviewing the explanation, keep its written decision and reasons. Use the nodal-officer details published on the bank website or at the branch if the complaint or review process is unclear.',
    'Do not assume a hold automatically ends on day 31. Removal at that stage depends on satisfactory enhanced due diligence and the absence of a legally issued direction requiring continuation within the stated 30-day period.'
  ],
  limits: 'Checked 1 December 2026. Announcement date: 27 November 2026. Default commencement: 1 July 2027, or an earlier date chosen by the relevant bank. The complete final notification text was independently read for all six covered bank categories; paragraph numbering differs, but the material SOP is materially parallel. A bank may hold the suspected transaction amount or account only under the high-suspicion/competent-authority framework; mechanical account-level holds must be avoided. The 31st-day removal is conditional on satisfactory enhanced due diligence and no legally issued direction specifically requiring continuation. The grievance resolution period is 30 calendar days. The September draft’s ₹1,000 threshold, 20-day explanation period, 60-day maximum hold and 1 April 2027 proposed start are not final rules. No claim is made that every suspicion triggers a hold, that existing restrictions are automatically lifted, or that the future SOP changes an individual case today.'
},
{
  slug: 'abakkus-dynamic-asset-allocation-fund-nfo-december-2026',
  title: 'Abakkus Dynamic Asset Allocation Fund: current SID lists 8–22 December NFO',
  summary: 'The AMC-linked 18 November SID lists an 8–22 December NFO and a 31 December reopening. Both the scheme and benchmark are Very High Risk; the stated allocation ranges are 10–90% each for equity and debt.',
  category: 'Mutual funds',
  checkedAt: '2026-11-28',
  publishedAt: '2026-11-28',
  eventDate: '2026-12-22',
  dateLabel: 'NFO closes',
  source: 'https://www.abakkusmf.com/uploads/Abakkus_Dynamic_Asset_Allocation_Fund_NFO_SID_693595e3f7.pdf',
  sourceLabel: 'Abakkus Mutual Fund: Scheme Information Document dated 18 November 2026',
  sourceLocation: 'SID pages 1–2: NFO dates, scheme and benchmark risk-o-meters and benchmark; page 6: minimum application, SIP and exit load; pages 14–16: asset allocation and strategy.',
  audience: 'Readers comparing upcoming dynamic asset-allocation hybrid NFOs and checking the fund’s risk, allocation, minimums and exit load. This is factual information, not an investment recommendation.',
  facts: [
    'The AMC’s current Scheme Documents page links an SID dated 18 November 2026. That SID lists the NFO opening on 8 December, closing on 22 December and the scheme reopening on 31 December. An older 22 October SID still accessible on the AMC file host lists 16–30 November and an 8 December reopening. We use the 18 November version linked from the current AMC page; no separate rescheduling announcement date or reason was located.',
    'The scheme is an open-ended dynamic asset-allocation hybrid fund investing in equity and debt instruments. Its stated objective is long-term capital appreciation, but the SID gives no assurance that the objective will be achieved.',
    'At the NFO stage, both the scheme and benchmark risk-o-meters are Very High Risk. The SID says the risk label may change after actual investments are made.',
    'The benchmark is the CRISIL Hybrid 50+50 – Moderate Index.',
    'The indicative allocation ranges are 10–90% for equity and equity-related instruments and 10–90% for debt and money-market instruments. The SID says gross equity exposure is expected to be 65–90%; net equity exposure may be reduced below 65% through hedging. This is not a fixed 50:50 allocation.',
    'The minimum lump-sum application is ₹500. The stated SIP minimum is ₹500 with at least six instalments; the minimum additional purchase is ₹500.',
    'The SID lists a 1% exit load if units are redeemed or switched out before six months from allotment and nil exit load after six months. No entry load applies; switches between plans, options and sub-options of the same scheme carry no exit load.',
    'The scheme offers Direct and Regular plans with the Growth option; IDCW is not applicable.',
    'The SID states a ₹10 face value per unit. Face value is not a measure of whether an NFO is cheap or fairly valued.',
    'The SID states that the units have not been approved or recommended by SEBI and that SEBI has not certified the accuracy or adequacy of the SID.',
    'The current KIM dated 18 November 2026 is also linked from the AMC’s Scheme Documents page and is accessible. It independently matches the SID on NFO dates, risk labels, allocation ranges, minimum application/SIP and exit-load terms.'
  ],
  actions: [
    'Use the 18 November SID linked from the AMC’s current Scheme Documents page, not the older 22 October file’s NFO dates. Check the AMC page for any later addendum before acting.',
    'Treat the NFO as upcoming: it is listed to open on 8 December and close on 22 December 2026; the SID lists reopening on 31 December. Do not assume the NFO is open before its stated opening date.',
    'Read the Very High Risk labels and the 10–90% allocation ranges carefully. Understand the difference between gross and net equity exposure and the role of derivative hedging.',
    'Check the six-month exit-load period and the SIP minimum of six instalments against your own time horizon. This is not a recommendation to invest.',
    'Do not treat the ₹10 face value as a sign of cheapness. Review the current KIM and SAI, expenses, tax treatment and later portfolio disclosures before making any decision.'
  ],
  limits: 'Checked 28 November 2026. The current SID is dated 18 November and is the version linked from the AMC’s current Scheme Documents page. It lists the NFO for 8–22 December and reopening on 31 December. An older 22 October SID remains accessible and shows 16–30 November and an 8 December reopening; no separate rescheduling announcement date or reason was located. The current KIM dated 18 November 2026 is linked from the official AMC page and was accessible on 28 November; it matches the SID on the published NFO dates, risk labels, allocation ranges, minimums and exit load. Risk labels may change after actual investments. The scheme objective is not assured. No fund recommendation or ranking change is made.',
  additionalSources: [
    { url: 'https://www.abakkusmf.com/statutory-disclosures.html', label: 'Abakkus Mutual Fund current statutory disclosures and Scheme Documents page; links the 18 November SID and current KIM' },
    { url: 'https://www.abakkusmf.com/uploads/Abakkus_Dynamic_Asset_Allocation_Fund_NFO_KIM_485e878082.pdf', label: 'Abakkus Dynamic Asset Allocation Fund KIM dated 18 November 2026; current link on the AMC Scheme Documents page, independently checked against the SID' },
    { url: 'https://www.abakkusmf.com/uploads/Abakkus_Dynamic_Asset_Allocation_Fund_NFO_SID_3216bae391.pdf', label: 'Earlier 22 October 2026 SID showing the older 16–30 November NFO schedule; not the current date schedule' }
  ]
},
{
  slug: 'hdfc-hsif-hybrid-long-short-nfo-november-2026',
  title: 'HDFC H-SIF Hybrid Long-Short: NFO closed 27 November; continuous-offer date not confirmed',
  summary: 'HDFC’s product page and 28 October KIM list the 13–27 November NFO dates. The KIM says continuous sale and repurchase reopen within five working days after allotment, but no fixed calendar date or live transaction cut-off is confirmed.',
  category: 'Mutual funds',
  checkedAt: '2026-11-28',
  publishedAt: '2026-11-26',
  eventDate: '2026-11-27',
  dateLabel: 'NFO last date',
  statusLabel: 'Deadline passed',
  source: 'https://hsif.hdfcfund.com/funds/h-sif-hybrid-long-short-fund',
  sourceLabel: 'HDFC Mutual Fund: current H-SIF Hybrid Long-Short Fund product page and NFO dates',
  sourceLocation: 'Product page: NFO dates; KIM dated 28 October pages 1–2: NFO dates and continuous-offer reopening; KIM pages 7–8 and 22–23: threshold, SWP/STP, redemption schedule and exit load; ISID pages 1, 6–8 and 29–31: strategy, risk and derivatives.',
  audience: 'Eligible investors reviewing HDFC’s H-SIF Hybrid Long-Short strategy and existing SIF holders checking its dealing and liquidity terms. This is a specialised investment strategy, not a regular daily-liquid mutual fund or recommendation.',
  updateNote: 'Checked 28 November 2026: the NFO closed on 27 November. The KIM says continuous sale and repurchase reopen within five working days after allotment, but the allotment date and exact reopening date were not confirmed. This is not an NFO extension or proof that the continuous offer is already open.',
  facts: [
    'HDFC’s current product page and 28 October KIM list the NFO as 13–27 November 2026. That NFO window has passed; the current product page does not establish a separate live subscription status.',
    'The KIM and ISID, both dated 28 October 2026, say continuous sale and repurchase reopen within five working days from the date of allotment. The documents checked do not give the allotment date or a fixed calendar reopening date, and the product page does not state a live transaction cut-off. Confirm that HDFC has actually opened the continuous offer and check the applicable cut-off before any transaction.',
    'For a non-accredited investor, the minimum investment threshold is ₹10,00,000 in aggregate across H-SIF investment strategies at PAN and holding-pattern level. The threshold applies only to SIF investments and excludes ordinary mutual-fund schemes of the same AMC. The KIM lists ₹10,000 as the minimum for an accredited investor, subject to the applicable accreditation requirements.',
    'The KIM permits SIP registration by an existing investor only while meeting the ₹10 lakh threshold. For SWP, the balance after each withdrawal must remain at least ₹10 lakh; for STP, the balance after each transfer-out instalment must also remain at least ₹10 lakh. If market movements passively reduce the aggregate value below the threshold, only the entire remaining SIF investment may then be redeemed.',
    'Redemptions are offered twice weekly, on Mondays and Wednesdays; if either day is not a business day, processing moves to the next business day. The KIM says the notice period may be up to 15 days and valid redemption proceeds are dispatched within three working days after receipt at the official points of acceptance. This is not daily redemption.',
    'The KIM lists a 0.50% exit load on the applicable NAV if units are redeemed or switched out on or before 90 days from allotment; the listed exit load is nil after 90 days.',
    'The strategy can use derivatives, with exposure up to 100% of net assets and unhedged short exposure of up to 25% of net assets. Adverse moves can create losses and volatility; there is no assurance that the investment objective will be achieved.',
    'The offer documents show risk-band level 2 for the strategy and its benchmark at the NFO stage. The ISID says this is based on an internal assessment and may change after actual investments are made; it is not the standard mutual-fund risk-o-meter.',
    'The KIM states that the units have not been approved or recommended by SEBI and that SEBI has not certified the accuracy or adequacy of the KIM.'
  ],
  actions: [
    'Do not treat the 27 November NFO last date as if the NFO is still open. If checking a fresh transaction, distinguish the expired NFO from the post-allotment continuous offer and verify with HDFC that the continuous offer has actually opened and what cut-off applies.',
    'Check the ₹10 lakh aggregate SIF threshold at PAN and holding-pattern level before relying on a SIP instalment amount or additional-purchase minimum. Accredited-investor treatment is a separate exception and requires the issuer’s current eligibility checks.',
    'Review twice-weekly redemption, the possible 15-day notice period and the 0.50% exit load within 90 days. Do not assume daily liquidity or a guaranteed redemption date.',
    'Check the ₹10 lakh minimum-balance rule for SWP/STP and the passive-breach restriction before assuming a partial exit is available.',
    'Read the current KIM and ISID and check for later addenda before any decision.'
  ],
  limits: 'Checked 28 November 2026. HDFC’s current product page and KIM list NFO dates of 13–27 November; that NFO window has passed. No NFO extension notice or independently confirmed live continuous-offer status was located. The KIM and ISID dated 28 October state that continuous sale and repurchase reopen within five working days after allotment, but the allotment date and exact calendar reopening date are not stated. The product page does not provide a live transaction cut-off, so verify availability and cut-off with HDFC at transaction time. The ₹10 lakh threshold, accredited-investor exception, SWP/STP minimum-balance rule and twice-weekly redemption terms are product-specific. Risk-band level 2 may change after actual holdings; derivatives and unhedged short exposure create additional risks and capital loss is possible. This is factual information, not an investment recommendation.',
  additionalSources: [
    { url: 'https://hsif-files.hdfcfund.com/s3fs-public/2026-11/H-SIF%20Hybrid%20Long-Short%20Fund%20KIM%20with%20App%20Form_1.pdf', label: 'HDFC Mutual Fund: Key Information Memorandum dated 28 October 2026, NFO dates, continuous-sale reopening, minimum investment, accredited-investor minimum, SWP/STP balance rules, redemption schedule, notice period and exit load' },
    { url: 'https://hsif-files.hdfcfund.com/s3fs-public/2026-11/H-SIF%20Hybrid%20Long-Short%20Fund_ISID.pdf', label: 'HDFC Mutual Fund: Investment Strategy Information Document, strategy, risk band, interval dealing and derivatives exposure' },
    { url: 'https://hsif-files.hdfcfund.com/s3fs-public/2026-11/NFO%20Presentation%20-%20H-SIF%20Hybrid%20Long-Short%20Fund%20-%20November%202026.pdf', label: 'HDFC Mutual Fund: November 2026 NFO presentation, strategy features and derivative exposure' }
  ]
},

{
  slug: "hdfc-conservative-retirement-covered-call-exit-december-2026",
  title: "HDFC Conservative Hybrid and Retirement Funds: covered-call strategy from 30 December; exit window closes 29 December",
  summary: "HDFC’s 18 November notice permits covered calls in Conservative Hybrid and three Retirement Fund plans from 30 December. Eligible existing holders may switch or redeem without exit load through 3 pm on 29 December, subject to lock-in and other exceptions.",
  category: "Mutual funds",
  checkedAt: "2027-01-02",
  publishedAt: "2026-11-27",
  announcementDate: "2026-11-18",
  eventDate: "2026-12-29",
  dateLabel: "Optional exit window closes (3 pm IST)",
  source: "https://files.hdfcfund.com/s3fs-public/2026-11/1378%20-%20Notice%20cum%20Addendum%20-%20Change%20in%20Fundamental%20attributes%20of%20Schemes%20-%20w.e.f.%20-%20December%2030,%202026.pdf?VersionId=FuYmqXBzKds1xB783j1FmFcOC1aQnq29",
  sourceLabel: "HDFC Mutual Fund Notice-cum-Addendum No. 1378 dated 18 November 2026",
  sourceLocation: "Page 1: affected schemes, covered-call strategy and 15%/30% exposure limits; pages 2–3: covered-call risks, 30-day optional exit window, eligibility and product-specific exceptions; page 4: separate communication to existing unit holders.",
  updateNote: "2 January 2027: re-opened the official Notice-cum-Addendum 1378. The optional no-exit-load window closed at 3 pm on 29 December 2026 and the covered-call change took effect on 30 December. No extension or superseding notice was found. Eligibility remains limited to existing holders whose valid applications were received by 3 pm on 18 November; lock-in, pledge/encumbrance and freeze exceptions remain. No blanket exit eligibility is inferred.",
  audience: "Existing unitholders in HDFC Conservative Hybrid Fund and HDFC Retirement Fund – Equity Plan, Hybrid-Equity Plan or Hybrid-Debt Plan whose valid applications reached the Fund by 3:00 p.m. on 18 November 2026. The exit option is not a blanket offer for every investor or every holding.",
  facts: [
    "HDFC AMC’s Notice-cum-Addendum dated 18 November 2026 introduces a covered-call strategy in HDFC Conservative Hybrid Fund and HDFC Retirement Fund – Equity Plan, Hybrid-Equity Plan and Hybrid-Debt Plan. The change is stated to take effect on 30 December 2026. Checked 27 November 2026.",
    "The permitted covered calls are limited to constituent stocks of the NIFTY 50 and BSE SENSEX. The total notional value of calls written, taking into account strike price and premium value, cannot exceed 15% of the total market value of the underlying equity shares held by the scheme at all times; shares underlying the calls cannot exceed 30% of the scheme’s unencumbered shares in that company at all times. The scheme cannot write a call without holding the underlying shares or enter into another derivative contract to hedge a written call; the option is marked to market daily.",
    "The notice says covered calls may generate option premium on shares already held. It also warns that a fall in the underlying share price is offset only to the extent of the premium earned. The strategy is not a return guarantee or capital-protection feature.",
    "The optional exit window applies only to existing unitholders whose valid applications were received by the Fund up to 3:00 p.m. on 18 November 2026. Those eligible holders may switch to another HDFC Mutual Fund scheme or redeem at the applicable NAV without exit load from 30 November through 3:00 p.m. on 29 December 2026, both dates inclusive. The fundamental-attribute changes take effect on 30 December 2026.",
    "The exit option is voluntary. The notice says a holder who has no objection to the change need not take action and will be treated as having consented. Requests received after 3:00 p.m. on 29 December fall outside the no-exit-load window and are subject to the applicable scheme exit load, if any.",
    "For HDFC Retirement Fund plans, the exit option remains subject to completion of the applicable lock-in period specified in the scheme information document. Holders of pledged or encumbered units must first submit a release letter. Units or folios frozen or locked by an authority or for legal non-compliance cannot use the window until the freeze is vacated or the required compliance is completed.",
    "A holder who does not want future SIP instalments must separately apply to cancel the SIP registration. The notice also asks investors to update any required address or payout-bank details at least 10 working days before exercising the exit option; demat holders should approach their depository participant.",
    "The notice says the AMC board approved the proposed changes and the trustees noted them; it also records that SEBI noted the proposal by email dated 25 September 2026. This is not described as SEBI approval or a recommendation."
  ],
  actions: [
    "Check whether your valid application was received by HDFC Mutual Fund by 3:00 p.m. on 18 November 2026. The optional no-exit-load window is limited to that existing-holder group.",
    "If you are eligible and do not accept the change, review the current SID/KIM and submit a switch or redemption request within the window ending 3:00 p.m. on 29 December 2026. The request is processed at the applicable NAV and remains subject to the scheme’s cut-off rules.",
    "For HDFC Retirement Fund, verify that the applicable lock-in has ended. If units are pledged or encumbered, obtain the required release letter; if a folio is frozen, resolve the freeze or legal-compliance issue first.",
    "If you want future SIP instalments to stop, cancel the SIP registration separately; using the exit option does not itself cancel future SIP instructions.",
    "Update payout-bank or address details at least 10 working days before the request if a change is needed. If units are held in demat form, contact your depository participant.",
    "If you have no objection to the covered-call change, the notice says no exit action is required. Read the official notice and current scheme documents rather than treating the optional window as a compulsory redemption."
  ],
  limits: "Checked 27 November 2026. The notice date is 18 November 2026; the optional exit window is 30 November 2026 to 3:00 p.m. on 29 December 2026; the covered-call change is effective 30 December 2026. The exit option applies only to valid applications received by the Fund up to 3:00 p.m. on 18 November. HDFC Retirement Fund lock-in, pledged/encumbered-unit and frozen-folio exceptions remain. Covered calls may generate premium but do not guarantee returns or protect the full value of an underlying share-price decline. The notice says SEBI noted the proposal by email; no SEBI approval or endorsement is claimed. Tax consequences depend on the holder’s circumstances. No fund ranking, portfolio score or investment formula is changed; this is factual notice coverage, not an investment recommendation.",
  additionalSources: [
    {
      url: "https://www.hdfcfund.com/statutory-disclosure/form-disclosures/addenda-notices",
      label: "HDFC Mutual Fund: current Addenda and Notices index"
    },
    {
      url: "https://www.hdfcfund.com/mutual-funds/fund-documents/sid",
      label: "HDFC Mutual Fund: current Scheme Information Documents and Key Information Memorandums"
    }
  ]
},
{
  slug: "baroda-bnp-paribas-balanced-hybrid-fund-nfo-december-2026",
  title: "Baroda BNP Paribas Balanced Hybrid Fund NFO closes 8 December: ₹1,000 lump-sum minimum and High Risk label",
  summary: "The NFO runs from 25 November to 8 December. The scheme targets 40–60% equity and 40–60% debt, prohibits arbitrage and carries a High Risk NFO label for both scheme and benchmark. The KIM lists a ₹1,000 minimum lump-sum application; exit-load terms and the post-NFO riskometer caveat matter.",
  category: "Mutual funds",
  checkedAt: "2026-11-27",
  publishedAt: "2026-11-27",
  eventDate: "2026-12-08",
  dateLabel: "NFO closes (confirm the AMC's current cut-off)",
  statusLabel: "Limited-time offer",
  source: "https://www.barodabnpparibasmf.in/balanced-hybrid-fund-nfo/pdf/balanced-hybrid-fund-kim.pdf",
  sourceLabel: "Baroda BNP Paribas Mutual Fund Key Information Memorandum dated 23 October 2026",
  sourceLocation: "KIM: NFO schedule, product labelling, asset allocation, minimum application and SIP terms, and exit-load schedule. SID dated 26 October 2026: scheme terms, permitted exposures and risk factors. AMC NFO page: current offer dates and scheme summary.",
  audience: "People comparing the Baroda BNP Paribas Balanced Hybrid Fund NFO with other hybrid schemes. This is factual product information, not an investment recommendation.",
  facts: [
    "The AMC's official NFO page and KIM list the offer period as 25 November to 8 December 2026. Continuous sale and repurchase is scheduled to reopen on 21 December 2026. The KIM is dated 23 October 2026 and the SID is dated 26 October 2026; no separate announcement date is asserted. Checked 27 November 2026.",
    "The NFO price is ₹10 per unit. The KIM lists a minimum lump-sum application of ₹1,000 in multiples of ₹1. It also lists SIP minimums of ₹500 for daily, weekly and monthly frequencies and ₹1,500 for quarterly frequency; confirm the selected platform's acceptance and start date.",
    "The scheme is an open-ended Balanced Hybrid Fund. Under normal circumstances, equity and equity-related instruments may be 40–60% of total assets and debt and money-market instruments may also be 40–60%. The benchmark is the NIFTY 50 Hybrid Composite Debt 50:50 Index. The SID says no arbitrage is permitted.",
    "No-arbitrage does not mean that all derivatives are prohibited. The SID permits equity derivatives up to 50% of equity assets for purposes permitted by SEBI, including hedging and portfolio balancing, subject to the applicable rules and scheme terms.",
    "At the NFO stage, the KIM labels both the scheme and its benchmark High Risk. It says the scheme riskometer is based on an internal assessment and may vary after the NFO when actual investments are made. The risk label is not a return forecast or capital-protection promise.",
    "The KIM says the scheme is new and has no performance track record. Its stated objective is long-term capital appreciation and income generation, but the scheme does not guarantee or indicate returns and there is no assurance that its objective will be achieved.",
    "Exit load: redemption or switch-out of more than 10% of units allotted within one year from allotment attracts 1% of applicable NAV. Redemption or switch-out of up to 10% within that first year is nil-load; after one year the load is nil. The schedule also applies to switches between schemes of the Fund and to SIP, STP and SWP transactions. The KIM separately exempts switches between Direct and Regular Plans or between Growth and IDCW options within the same scheme/plan, and specified bonus or IDCW-reinvestment units."
  ],
  actions: [
    "If you are evaluating the NFO, read the current SID and KIM and compare the scheme's 40–60% equity/debt ranges, benchmark, risk factors and permitted derivative use with existing hybrid funds.",
    "Check the AMC's NFO page and your chosen platform for the current closing date, cut-off and payment instructions before submitting an application. The KIM says date changes, if any, will be published through an AMC addendum.",
    "For a lump-sum application, the KIM lists ₹1,000 as the minimum. For SIPs it lists ₹500 daily/weekly/monthly and ₹1,500 quarterly; confirm the platform's available registration date and frequency.",
    "Before redeeming or switching within the first year, check whether the transaction exceeds 10% of the units allotted and whether the 1% exit load applies. Remember that the schedule also covers scheme-to-scheme switches and SIP/STP/SWP transactions, subject to the stated exceptions.",
    "Check the scheme's actual riskometer and portfolio disclosures after the NFO. The NFO-stage High Risk label may change when actual investments are made.",
    "Do not treat the ₹10 NFO price as evidence that units are cheap, and do not infer expected returns from the AMC's illustrative material. The scheme has no performance history."
  ],
  limits: "Checked 27 November 2026. The NFO is listed for 25 November–8 December 2026 and continuous sale/repurchase is scheduled to reopen on 21 December. No separate announcement date is asserted; the KIM is dated 23 October and the SID 26 October. The scheme and benchmark are labelled High Risk at the NFO stage, but the KIM says the scheme riskometer may change after actual investments. The new scheme has no performance track record and no return guarantee. No arbitrage is permitted, but specified equity derivatives may be used for permitted purposes within the SID's limits. The 1% exit load applies only to redemption/switch-out above 10% of units allotted within one year, with the stated transaction and plan/option exceptions. NFO dates can be revised by AMC addendum. No investment recommendation, expected return, fund ranking or portfolio score is asserted.",
  additionalSources: [
    {
      url: "https://www.barodabnpparibasmf.in/balanced-hybrid-fund-nfo/pdf/balanced-hybrid-fund-sid.pdf",
      label: "Baroda BNP Paribas Balanced Hybrid Fund Scheme Information Document dated 26 October 2026"
    },
    {
      url: "https://www.barodabnpparibasmf.in/balanced-hybrid-fund-nfo/",
      label: "Baroda BNP Paribas Mutual Fund official NFO page"
    }
  ]
},
{
  slug: "bajaj-finserv-business-cycle-fund-nfo-december-2026",
  title: "Bajaj Finserv Business Cycle Fund NFO closes 4 December: ₹500 minimum and Very High risk",
  summary: "The open-ended thematic equity NFO runs from 20 November to 4 December. Its SID permits 80–100% in equity selected around business cycles, uses the BSE 500 TRI as benchmark and labels the scheme Very High risk.",
  category: "Mutual funds",
  checkedAt: "2026-11-27",
  publishedAt: "2026-11-27",
  eventDate: "2026-12-04",
  dateLabel: "NFO closes (verify the platform-specific cut-off)",
  statusLabel: "Limited-time offer",
  source: "https://portal.amfiindia.com/spages/14599.pdf",
  sourceLabel: "Bajaj Finserv Mutual Fund: Scheme Information Document dated 1 October 2026 (AMFI-hosted copy)",
  sourceLocation: "SID pages 1–2: scheme identity, NFO dates and NFO-stage riskometer; page 5: BSE 500 TRI benchmark; pages 26–27: asset allocation and permitted exposures; page 8: NFO unit price and payment-instruction date; page 17: minimum application and SIP terms; pages 34–35: fund managers; page 43: exit load and transaction exceptions. NSE circular NMF77503, page 1: NSE MF Invest window, allotment date and member-to-clearing-corporation funds deadline.",
  audience: "Readers checking the terms and structure of Bajaj Finserv Mutual Fund's new open-ended business-cycle thematic equity scheme. This is factual product information, not an investment recommendation.",
  facts: [
    "The Scheme Information Document (SID) is dated 1 October 2026. It lists the NFO opening on 20 November and closing on 4 December 2026. The scheme is scheduled to reopen for continuous sale and redemption within five business days of allotment; the SID does not give a fixed calendar reopening date. Checked 27 November 2026.",
    "NSE circular NMF77503, dated 19 November 2026, lists the scheme on NSE MF Invest from 20 November through 4 December at 11:59 pm on that platform and lists 11 December as the allotment date. It asks members to ensure cleared funds reach the designated Clearing Corporation account by 3:00 pm on 10 December. That is a member-to-clearing-corporation settlement deadline, not a retail investor application extension. Separately, the SID says electronic payments including RTGS/NEFT and cheque/transfer instructions will be accepted till 4 December. Applicants must follow the earlier cut-off of their chosen channel.",
    "The SID describes an open-ended, actively managed thematic equity scheme. Its objective is long-term capital appreciation through allocation among sectors and stocks at different stages of business cycles. The document expressly says there is no assurance that the objective will be achieved.",
    "The SID's indicative allocation allows 80–100% of total assets in equity and equity-related instruments of companies selected on a business-cycle basis, 0–20% in other equity and equity-related instruments, and 0–20% in money-market and other liquid instruments and specified units. The SID says the scheme may take concentrated exposure in companies selected by the theme, may favour leading sectors and may be absent from some sectors at different times; it is not a passive index-tracking fund.",
    "The benchmark is the BSE 500 Total Return Index (TRI). A benchmark is a comparison measure; it does not mean the scheme will hold the index or deliver its returns. The fund manager has discretion to change sector and stock allocations within the SID's limits. The SID says the scheme will not be listed on a stock exchange at launch, although the AMC may choose to list it later; it is not an ETF.",
    "At the NFO stage, the SID labels both the scheme and its benchmark Very High risk. It says this label is based on an internal assessment or model portfolio and may change after actual investments are made. The label is not a return forecast or capital-protection promise.",
    "The SID expressly states that the units offered have not been approved or recommended by SEBI and that SEBI has not certified the accuracy or adequacy of the SID.",
    "The minimum NFO lump-sum application is ₹500, with additional amounts in multiples of ₹1. The SID lists SIPs from ₹500 with a minimum of six instalments. The NFO offer price is ₹10 per unit; that price alone says nothing about valuation, cheapness or future returns.",
    "The SID lists an exit load of 1% of applicable NAV when units are redeemed or switched out within three months from allotment, and nil after three months. It applies to purchases through lump sum, switch-in, SIP and STP. The SID separately excludes switches to another equity scheme of the same AMC, switches between Direct and Regular Plans, option changes within the same plan, bonus units and units allotted on IDCW reinvestment. It also states that no load applies where prescribed SEBI portfolio-rebalancing timelines are missed or where a redemption/switch exceeding 25% of an investor's holding is made to comply with the SEBI Master Circular.",
    "The SID names Sorbh Gupta and Bharat Hegde for the equity portion and Siddharth Chaudhary for the debt portion. This is a new scheme, so no scheme return history is available at the NFO stage."
  ],
  actions: [
    "Do not treat the 4 December closing date or the ₹10 NFO offer price as a reason to apply. The offer price is not a valuation signal and the scheme has no performance history.",
    "Read the current SID, KIM, product label and riskometer, and check the AMC's SID-disclosure page for any later addendum. The SID expressly says the units have not been approved or recommended by SEBI and that SEBI has not certified the SID's accuracy or adequacy.",
    "If using NSE MF Invest, note its platform-specific 11:59 pm closing time on 4 December. The 10 December 3:00 pm date is the member-to-clearing-corporation funds deadline, not a retail investor application extension. The SID separately lists electronic payments and cheque/transfer instructions through 4 December. Confirm the chosen channel's actual investor cut-off.",
    "Understand the 80–100% business-cycle equity allocation, Very High risk label and the possibility of changing sector exposure. Do not assume the strategy can reliably time economic cycles or protect against equity-market losses.",
    "Review the actual portfolio and current total expense ratio after the scheme launches. Do not substitute the BSE 500 TRI's historical returns or the SID's regulatory expense ceilings for the scheme's own performance or current costs.",
    "Before redeeming or switching, check the three-month exit-load rule and the SID's specific switch and regulatory exceptions for the exact transaction."
  ],
  limits: "Checked 27 November 2026. The primary fund document is the SID dated 1 October 2026, hosted by AMFI; the NSE platform schedule is from circular NMF77503 dated 19 November 2026. A separate AMC public-announcement date was not established in these documents. The 11:59 pm NFO cut-off and 10 December 3:00 pm cleared-funds deadline apply to NSE MF Invest operations only and must not be treated as universal distributor cut-offs. The SID's NFO-stage riskometer may change after actual holdings are made. The AMC's SID-disclosure page returned HTTP 403 to the research checker on 27 November, so a later addendum could not be ruled out; readers should recheck the issuer's current documents. The SID also states that SEBI has not approved or recommended the units and has not certified the SID's accuracy or adequacy. No actual current TER, return forecast or suitability claim is made. No card ranking, reward valuation, fund portfolio record or investment formula is changed. Factual product information only; not investment advice.",
  additionalSources: [
    {
      url: "https://nsearchives.nseindia.com/content/circulars/NMF77503.pdf",
      label: "NSE circular NMF77503 dated 19 November 2026: NSE MF Invest NFO window, allotment date and member-to-clearing-corporation funds deadline"
    },
    {
      url: "https://www.bajajamc.com/sid-disclosure",
      label: "Bajaj Asset Management: SID disclosure page for any later scheme addenda"
    }
  ]
},
{
  slug: "axis-nifty-largemidcap-250-index-fund-nfo-december-2026",
  title: "Axis Nifty LargeMidcap 250 NFO opens 27 November: ₹100 minimum, 50:50 large/mid-cap index and Very High risk",
  summary: "Axis AMC lists the NFO from 27 November to 11 December. The open-ended index fund tracks the Nifty LargeMidcap 250 TRI; the index combines 100 large-cap and 150 mid-cap constituents with 50:50 segment weights reset quarterly. The scheme is labelled Very High risk.",
  category: "Mutual funds",
  checkedAt: "2026-11-27",
  publishedAt: "2026-11-27",
  eventDate: "2026-12-11",
  dateLabel: "NFO closes (check the issuer's cut-off time)",
  statusLabel: "Limited-time offer",
  source: "https://www.axismf.com/nfo/axis-nifty-largemidcap-250-index-fund/np-dg",
  sourceLabel: "Axis Mutual Fund: Axis Nifty LargeMidcap 250 Index Fund NFO page",
  sourceLocation: "Axis AMC NFO page: Overview, Key facts at a glance, About the Index, NFO FAQs, riskometer disclaimer and Documents section. NSE Indices: index description, segment weights and reconstitution schedule.",
  audience: "Readers checking the terms and structure of Axis Mutual Fund's new open-ended equity index fund. This is factual product information, not an investment recommendation.",
  facts: [
    "Axis AMC lists the NFO from 27 November through 11 December 2026. The minimum application is ₹100 and multiples of ₹1 thereafter, both during the NFO and on an ongoing basis. The AMC page says applications must reach the issuer before its cut-off on the closing date; the exact cut-off time is not stated on the page checked. Checked 27 November 2026.",
    "The scheme is an open-ended index mutual fund that aims to track the Nifty LargeMidcap 250 Total Return Index before expenses, subject to tracking error. The AMC says there is no assurance that the investment objective will be achieved.",
    "NSE Indices describes the Nifty LargeMidcap 250 as 100 large-cap companies represented by the Nifty 100 and 150 mid-cap companies represented by the Nifty Midcap 150. The two segments carry 50% aggregate weight each, reset quarterly; the index is reconstituted semi-annually.",
    "The 50:50 rule applies to the aggregate large-cap and mid-cap segments, not equal weighting across all 250 stocks. Axis says individual stocks within each segment are weighted by free-float market capitalisation.",
    "The AMC labels the scheme and benchmark Very High risk at the NFO stage. Its disclaimer says the NFO riskometer is based on an internal assessment or model portfolio and may vary after actual investments are made.",
    "The AMC lists an exit load of 0.25% if units are redeemed or switched out within 15 days from allotment, and nil after 15 days. Check the current SID and KIM for the complete treatment of specific transaction types.",
    "The AMC describes this as an index mutual fund, not an ETF; its FAQ says a demat account is not required. After the NFO, the open-ended scheme is expected to reopen for continuous purchase and redemption at the applicable NAV; the page does not give a fixed calendar reopening date.",
    "Index returns are not scheme returns. The AMC says actual fund returns may differ from the benchmark because of expenses, cash holdings and tracking error."
  ],
  actions: [
    "Do not treat the NFO closing date as a reason to invest. Read the current SID, KIM, product label and riskometer from the AMC's NFO page before making any decision.",
    "Check the issuer's cut-off time and accepted payment/application channel before 11 December; the AMC page does not state a single cut-off time.",
    "Understand that half of the underlying index's aggregate weight is in mid-cap stocks and that the scheme is labelled Very High risk. This is not a capital-protected product.",
    "Compare the actual scheme TER and tracking difference when the AMC publishes them. Do not treat benchmark history as fund performance or assume the index's 50:50 split removes equity-market risk.",
    "Note the listed 0.25% exit load for redemption or switch-out within 15 days from allotment; check the current offer documents for any transaction-specific conditions."
  ],
  limits: "Checked 27 November 2026. The NFO dates, minimum, riskometer, exit-load summary and open-ended structure are from the current Axis AMC NFO page. NSE Indices independently confirms the 100-large-cap/150-mid-cap composition, 50:50 aggregate segment weights, quarterly reset and semi-annual reconstitution. A separate public announcement date is not stated on the reviewed AMC page. The exact NFO closing cut-off time and fixed post-allotment reopening date are not stated. The NFO riskometer may change after actual holdings are made. The AMC's benchmark history is not scheme performance; actual returns may differ because of expenses, cash holdings and tracking error. This guide does not state an actual TER or unverified SIP start dates. No card ranking, mutual-fund portfolio record or investment formula is changed. Factual information only; not an investment recommendation.",
  additionalSources: [
    {
      url: "https://www.niftyindices.com/indices/equity/broad-based-indices/nifty-largemidcap-250",
      label: "NSE Indices: Nifty LargeMidcap 250 composition, 50:50 segment weights, quarterly reset and semi-annual reconstitution"
    }
  ]
},
{
    slug: 'rbl-credit-card-rent-utility-fee-removal-december-2026',
    title: 'RBL credit cards: rent/utility fee removed; rewards and milestones eligible',
    summary: 'RBL’s official FAQ says that from 1 December 2026, qualifying rental (MCC 6513) and utility (MCC 4900) purchases no longer attract the existing 1% transaction fee and become eligible for card-specific rewards/cashback and spend-based benefits.',
    category: 'Credit cards',
    checkedAt: '2026-12-02',
    updateNote: '2 December 2026: the official RBL four-page “Utility and Rental Benefits” FAQ is the explicit current issuer document for this change. It is marked effective 1 December 2026 and does not state a separate announcement/publication date. It confirms the 1% fee discontinuation and eligibility for card-specific rewards/cashback, applicable milestones, spend-based lounge access and membership-fee-waiver benefits. The current linked general MITC and the Schedule of Charges dated 28 November 2026 do not reproduce the rent/utility-specific rows; the FAQ is therefore cited as the specific issuer clarification. The earlier article’s ₹50,000 utility-fee threshold is not carried forward because the current FAQ, MITC and Schedule of Charges do not restate it. Rates, limits, exclusions and thresholds remain card-specific; MCC classification, add-on aggregation, reversals and third-party charges are explained below.',
    publishedAt: '2026-11-26',
    eventDate: '2026-12-01',
    dateLabel: 'Rent/utility fee and benefit rules effective',
    source: 'https://webassets.rbl.bank.in/document/credit-cards/faqs-rewards-reinstatement-1126.pdf',
    sourceLabel: 'RBL Bank: Utility and Rental Benefits FAQ, effective 1 December 2026',
    sourceLocation: 'Four-page issuer FAQ: page 1 benefit summary and effective date; pages 1–3 questions on eligible MCCs, rewards/cashback, milestones, lounge access, membership-fee waivers, card-specific limits, primary/add-on aggregation, reversals and Bills2Pay; page 4 note on acquiring-bank MCC assignment. The current general MITC and Schedule of Charges were also rechecked; neither reproduces the rent/utility-specific rows.',
    audience: 'RBL Bank credit-card holders whose rent or utility purchases are reported under MCC 6513 or MCC 4900, especially cardholders tracking rewards/cashback, milestones, spend-based lounge access or membership-fee waivers.',
    facts: [
      'RBL’s official four-page “Utility and Rental Benefits” FAQ is marked “Effective December 1, 2026”. It says qualifying Utility (MCC 4900) and Rental (MCC 6513) purchases become eligible for Reward Points/Cashback, applicable milestone benefits, spend-based lounge-access eligibility and membership-fee-waiver eligibility. The FAQ does not state a separate announcement/publication date.',
      'The FAQ also says the existing 1% transaction fee on Utility (MCC 4900) and Rental (MCC 6513) purchases is discontinued from 1 December 2026. This is the issuer’s card fee; it does not remove a separate charge set by a landlord, biller or payment platform.',
      'Reward Points/Cashback are earned only at the rate, limits and exclusions in the specific RBL card’s terms. Milestone, lounge-access and membership-fee-waiver thresholds also vary by card; the FAQ does not establish one universal earn rate or threshold.',
      'A utility purchase is classified under MCC 4900 only when that code is reported to RBL. The FAQ says this may include a direct utility merchant or a utility bill paid through RBL Bills2Pay. A rental purchase must be reported under MCC 6513.',
      'The acquiring bank assigns the MCC at merchant onboarding and the payment network passes the classification through. RBL processes the purchase using the MCC received and does not assign or control that classification. A merchant or platform reporting a different MCC does not qualify under these utility/rental rules.',
      'Each primary RBL card is assessed separately: spends across two different primary cards cannot be combined for lounge-access or membership-fee-waiver eligibility. Add-on-card spends are combined with the linked primary card.',
      'If a qualifying purchase is reversed or refunded, related Reward Points/Cashback or spend-based benefit progress may be adjusted under the card’s terms and conditions. No individual refund eligibility or process is inferred.',
      'The current linked general MITC and the Schedule of Charges dated 28 November 2026 do not reproduce the rent/utility-specific fee rows. The specific FAQ is the current issuer source for the 1% fee discontinuation and benefit eligibility; the earlier ₹50,000 utility-fee threshold is not repeated because it is not stated in these current documents.',
      'Other fee rows in the current Schedule of Charges remain separate, including fuel/auto, selected third-party-app education, FASTag/toll and merchant-EMI charges. The rent/utility change does not remove third-party platform convenience fees.'
    ],
    actions: [
      'For rent or utility purchases on or after 1 December, check the transaction category/MCC on the statement or with RBL. The benefit rules require MCC 6513 for rental or MCC 4900 for utility; a payment description alone does not establish the MCC.',
      'Check the exact card’s current terms for its reward/cashback earn rate, limits, exclusions, milestone requirement, spend-based lounge threshold and membership-fee-waiver threshold. Do not assume one RBL card’s rules apply to another.',
      'Keep spend on separate primary RBL cards separate when checking lounge or membership-fee-waiver thresholds. Add-on-card spend is combined with its linked primary card.',
      'Compare any landlord, biller or payment-platform convenience charge separately from the discontinued RBL 1% transaction fee. Check the card terms for any adjustment after a transaction reversal/refund.'
    ],
    limits: 'Checked 2 December 2026. RBL’s FAQ states an effective date of 1 December 2026 but does not state a separate announcement/publication date. The FAQ explicitly discontinues the existing 1% fee on MCC 6513 rental and MCC 4900 utility purchases and adds card-specific rewards/cashback and spend-based benefit eligibility. The current linked general MITC and Schedule of Charges dated 28 November 2026 do not reproduce the rent/utility-specific rows; the FAQ is treated as the specific issuer clarification. The earlier ₹50,000 utility-fee threshold is not carried forward because it is not restated in the current documents. Eligibility requires the network-reported MCC and the exact card’s terms. Earn rates, limits, exclusions and thresholds vary; spends across separate primary cards cannot be combined, while add-on spends combine with the linked primary. Reversals/refunds may adjust rewards or benefit progress under card terms. Third-party platform/merchant fees remain separate. No universal reward valuation, card ranking or ranking formula is changed.',
    additionalSources: [
      {
        url: 'https://webassets.rbl.bank.in/document/Credit%20Cards/RBL-MITC-final.pdf',
        label: 'RBL Bank: current general Most Important Terms and Conditions for Credit Cards; rechecked but does not reproduce the rent/utility-specific rows'
      },
      {
        url: 'https://webassets.rbl.bank.in/document/Credit%20Cards/CardsScheduleCharges.pdf',
        label: 'RBL Bank: current Schedule of Charges, document code RBL-CC-SOC-V2-28-11-2026; rechecked but does not reproduce the rent/utility-specific rows'
      },
      {
        url: 'https://www.rbl.bank.in/terms-and-conditions',
        label: 'RBL Bank: official Terms and Conditions page linking the current credit-card MITC'
      },
      {
        url: 'https://www.rbl.bank.in/personal-banking/cards/credit-cards',
        label: 'RBL Bank: official credit-card page linking the Most Important Terms and Conditions and Schedule of Charges'
      }
    ]
  },
{
  "slug": "sbi-card-hp-emi-instant-discount-december-2026",
  "title": "SBI Card HP EMI offer: model-specific ₹7,000–₹15,000 instant discount through 15 December",
  "summary": "SBI Card lists an HP offer through 15 December: eligible models carry SKU-specific instant discounts, but only on 6-month-or-longer EMI. Interest, processing fees, card exclusions and unresolved stacking terms matter.",
  "category": "Credit cards",
  "checkedAt": "2026-11-26",
  "publishedAt": "2026-11-26",
  "eventDate": "2026-12-15",
  "dateLabel": "Offer ends (inclusive)",
  "statusLabel": "Limited-time offer",
  "source": "https://www.sbicard.com/en/personal/offer/hp-25nov26.page",
  "sourceLabel": "SBI Card: HP merchant EMI offer, validity 21 November–15 December 2026",
  "sourceLocation": "Official offer page, offer validity and eligibility at the top; summary and detailed terms at sections covering discount, EMI tenure, online/offline channels, eligible-card exclusions, frequency, no-clubbing wording, interest/processing fees and cancellations. Linked 23-page model list contains eligible SKUs and model-specific discount amounts. SBI Card's linked offline-store list PDF was too large to retrieve in this check, so no individual offline store is named.",
  "audience": "Existing SBI/Tata credit-card holders who are already considering an eligible HP laptop, desktop or PC during the offer period. This is a time-limited merchant EMI discount, not a permanent card benefit or a recommendation to borrow.",
  "facts": [
    "SBI Card's official offer page lists validity from 21 November through 15 December 2026, both dates inclusive. The issuer page does not separately state an announcement date; this offer was checked on 26 November 2026.",
    "The offer is an instant discount of up to ₹15,000 per card on eligible HP models. The linked official SKU list shows model-specific amounts of ₹7,000, ₹10,000 or ₹15,000; the maximum does not apply to every model.",
    "The discount is available only on merchant-EMI transactions with a tenure of at least six months. The issuer lists HP's online e-store powered by PinePG/PayU and selected offline stores using Pine Labs, PPSL (Paytm) or Benow EDC machines. The exact offline-store list was not independently inspected in this check.",
    "The offer page excludes SBI/Tata corporate cards, SBI Paytm co-brand cards and SBI Cashback cards. RuPay credit-card UPI transactions are excluded. The detailed terms additionally exclude Flipkart SBI Card for online transactions.",
    "SBI Card describes the benefit as an instant discount and says no cashback will be posted later, even though the linked SKU sheet labels its amount column 'Cashback'. The offer page says merchant-EMI interest and processing fees will still be charged.",
    "The offer page's summary says one use per card per aggregator per channel during the offer, while its detailed terms say once per card per aggregator per channel per month. The article does not assume repeat-use eligibility.",
    "The same detailed terms say two offers cannot be clubbed, but separately say the discount is over and above EMI interest subvention or manufacturer cashback/discount. Those statements do not clearly resolve every concurrent OEM/store promotion; no stacking entitlement is assumed.",
    "A full cancellation or return makes the transaction ineligible. A partial cancellation qualifies only on the net amount paid, subject to the offer terms. The issuer asks cardholders to retain the charge slip for 180 days after the programme ends."
  ],
  "actions": [
    "Before checkout, match the exact HP model/SKU against SBI Card's official list and confirm the discount shown for that model; do not assume every HP product qualifies for ₹15,000.",
    "Check that the card, channel and EMI tenure qualify. Compare the cash price with the full EMI cost, including interest, processing fee and applicable taxes; do not take an EMI solely to obtain the discount.",
    "Do not assume that another store/OEM offer can be combined or that the offer can be used more than once. Ask SBI Card and the merchant to confirm the applicable terms before payment, and retain the charge slip."
  ],
  "limits": "Checked 26 November 2026. SBI Card lists the offer period as 21 November–15 December 2026 inclusive; no separate announcement date is stated on the issuer page. The official model list shows SKU-specific discount amounts of ₹7,000, ₹10,000 or ₹15,000, so the headline maximum is not universal. The offer requires a six-month-or-longer merchant EMI; interest and processing fees apply. Eligible-card exclusions include corporate, SBI Paytm co-brand and SBI Cashback cards, RuPay credit-card UPI transactions, and Flipkart SBI Card for online transactions. The linked offline-store list PDF could not be retrieved because of its size, so no specific offline store is named. The offer summary and detailed terms differ on repeat-use frequency, and the detailed terms contain potentially conflicting wording on combining the discount with other manufacturer/OEM promotions; neither repeat-use entitlement nor offer stacking is asserted. Full returns/cancellations disqualify; partial cancellations are limited to the net amount paid. This is a temporary merchant offer, not a permanent card feature. No card reward, fee or ranking formula was changed.",
  "additionalSources": [
    {
      "url": "https://www.sbicard.com/sbi-card-en/assets/media/images/personal/offers/categories/shopping/hp-25nov26/Model%20List_HP.pdf",
      "label": "SBI Card: official HP model/SKU list with model-specific instant-discount amounts"
    }
  ]
},
{
  slug: 'dalmia-bharat-open-market-buyback-november-2026',
  title: 'Dalmia Bharat ₹700 crore buyback: opens by 2 December; ₹1,850 is only a ceiling',
  summary: 'The 25 November Public Announcement sets a maximum ₹700 crore open-market buyback at up to ₹1,850 per share. Its timetable says it opens by 2 December; actual matched prices can be lower and vary by seller.',
  category: 'Markets',
  checkedAt: '2026-11-26',
  publishedAt: '2026-11-26',
  announcementDate: '2026-11-25',
  eventDate: '2026-12-02',
  dateLabel: 'Buyback opens on or before',
  source: 'https://nsearchives.nseindia.com/corporate/DALBHARAT_26112026163637_SEfilingPA26112026.pdf',
  sourceLabel: 'Dalmia Bharat Limited: Public Announcement dated 25 November 2026, filed with NSE on 26 November 2026',
  sourceLocation: 'Public Announcement sections 1.1–1.6 on approval, size, price and period; sections 4.2–5 on the price ceiling and indicative share count; section 15 timetable (opening on or before 2 December); sections 16.1–16.10 on demat eligibility, exchange-order mechanics, matched prices and limits on the company’s purchase obligation; Board outcome dated 23 November 2026.',
  audience: 'Existing Dalmia Bharat equity shareholders and beneficial owners holding fully paid, freely transferable shares in dematerialised form. Promoters, members of the promoter group and persons in control are excluded. This is factual corporate-action coverage, not an investment recommendation.',
  facts: [
    'Dalmia Bharat’s Board approved the buyback on 23 November 2026. The Public Announcement is dated 25 November and the company filed it with NSE on 26 November, stating that it was published in Financial Express, Jansatta and Dinamalar on 26 November.',
    'The company approved an open-market buyback through BSE and NSE for up to ₹700 crore, at a maximum price of ₹1,850 per fully paid-up ₹2 equity share. The announcement says purchases will be made at the company’s discretion based on prevailing market prices, which may be below ₹1,850. The stated price is a ceiling, not a guaranteed selling price.',
    'At the maximum price and maximum buyback size, the indicative maximum is 37,83,783 shares, approximately 2.02% of paid-up equity capital. If the company buys below ₹1,850, it may buy more shares, but total deployment remains subject to the ₹700 crore maximum.',
    'This is an open-market purchase through the stock exchanges, not a tender offer with a fixed pro-rata acceptance ratio. The Public Announcement says the company will place buy orders on the normal trading segment through its broker, but is not obliged to place an order every day. A seller’s price is the price at which that seller’s order matches; the announcement says a uniform price will not be paid to all shareholders.',
    'The Public Announcement’s timetable says the buyback will open on or before 2 December 2026; it does not give the actual start date. The buyback must close within 66 working days of opening, with 5 March 2027 as the latest stated closing date. The Board may close earlier after the minimum buyback size is reached and the required notice and formalities are completed.',
    'The company must deploy at least 75% of the maximum size, or ₹525 crore, towards the buyback, and at least 40% of the maximum size, or ₹280 crore, within the initial half of the 66-working-day period. These are company-level deployment obligations, not a guarantee that a particular shareholder’s shares will be bought.',
    'The buyback is open to shareholders/beneficial owners holding shares in dematerialised form, excluding promoters, the promoter group and persons in control. Partly-paid shares, shares with calls in arrears, locked-in shares and non-transferable shares are not purchased until fully paid, unlocked or transferable, as applicable. Physical holdings must be dematerialised to participate.',
    'The Public Announcement says the company has no obligation to buy any particular shareholder’s shares, even if the maximum buyback size has not been reached. Any statutory approvals required from a shareholder, including RBI approval where applicable, remain that shareholder’s responsibility.'
  ],
  actions: [
    'If you already hold Dalmia Bharat shares, read the complete Public Announcement and check subsequent company, BSE and NSE notices for the actual opening date and any earlier closure. The published timetable gives 2 December as the latest opening date, not a confirmed actual start date.',
    'Check the announcement’s demat, fully-paid and transferability conditions before assuming a holding is eligible. The company does not promise to buy every shareholder’s shares.',
    'Treat ₹1,850 only as the maximum permitted purchase price. The company may buy at lower prevailing market prices, and the matched price can differ between sellers. Do not buy shares solely to try to participate; this guide does not recommend buying or selling the stock.'
  ],
  limits: 'Checked 26 November 2026. Board approval: 23 November; Public Announcement date: 25 November; newspaper publication and NSE filing: 26 November. The Public Announcement timetable says the buyback opens on or before 2 December 2026; the actual opening date was not separately stated in the documents checked. It must close within 66 working days of opening; 5 March 2027 is the latest stated date, subject to earlier closure if the maximum size is deployed or the Board closes after the minimum buyback size is reached and required notice is given. ₹1,850 is a maximum price, not a promised execution price. The indicative 37,83,783-share figure assumes the maximum price and maximum size; actual share count depends on execution prices. Buy orders may not be placed every day; the actual price for each seller is the matched trade price and is not uniform. The company has no obligation to buy a particular holder’s shares, even if the maximum size is not reached. The buyback is for fully paid, freely transferable shares held in dematerialised form; partly-paid, locked-in and non-transferable shares are excluded until the relevant condition is resolved. Promoters, promoter-group members and persons in control are excluded. Certain shareholders may need statutory approvals, including RBI approval where applicable. No tax conclusion is made. This is factual corporate-action information, not an investment recommendation.',
  additionalSources: [
    { url: 'https://nsearchives.nseindia.com/corporate/DALBHARAT_23112026113131_outcomeBMbb23112026n.pdf', label: 'Dalmia Bharat Limited: 23 November 2026 Board outcome approving the open-market buyback, maximum size and price' }
  ]
},
{
  slug: 'kotak-infinity-equity-long-short-sif-nfo-december-2026',
  title: 'Kotak Infinity Equity Long-Short SIF NFO closes 1 December: ₹10 lakh threshold and 25% short exposure',
  summary: 'Kotak’s KIM v3 lists a 17 November–1 December NFO. Ordinary investors face a ₹10 lakh aggregate Infinity SIF threshold; the open-ended strategy permits unhedged short exposure up to 25% of net assets and has daily dealing subject to threshold rules.',
  category: 'Mutual funds',
  checkedAt: '2026-11-26',
  publishedAt: '2026-11-26',
  announcementDate: '2026-10-27',
  eventDate: '2026-12-01',
  dateLabel: 'NFO closes',
  statusLabel: 'Limited-time offer',
  source: 'https://vatseelabs-s3.kotakmf.com/SIFForms/Infinity-Equity-Long-Short-Fund/KOTAK_INFINITY_EQUITY_LONG_SHORT_FUND_KIM_V3.pdf',
  sourceLabel: 'Kotak Mutual Fund: Infinity Equity Long-Short Fund Key Information Memorandum, version 3, dated 27 October 2026',
  sourceLocation: 'KIM cover page and sections on NFO dates, risk classification, asset allocation, minimum investment threshold, application/redemption amounts, load structure and expenses; ISID Section I on daily dealing frequency, minimum threshold and permitted short exposure.',
  audience: 'Readers checking Kotak Mutual Fund’s Infinity Equity Long-Short Fund NFO and existing Infinity SIF investors reviewing its minimum-threshold and dealing terms. This is a specialised investment strategy under the SIF framework, not a standard retail mutual-fund scheme or an investment recommendation.',
  facts: [
    'Kotak’s Key Information Memorandum (KIM) version 3, dated 27 October 2026, lists the New Fund Offer from 17 November through 1 December 2026 and says continuous sale and repurchase will reopen on 10 December 2026. The current Kotak product page separately lists the strategy’s dealing frequency, minimum investment and exit-load terms.',
    'The strategy is an open-ended equity long-short SIF investing in listed equity and equity-related instruments, with limited short exposure through derivatives. Its stated objective is long-term capital appreciation; the KIM says there is no assurance that the objective will be achieved.',
    'At the NFO stage, the strategy and its Nifty 100 Total Return Index (TRI) benchmark are both labelled Risk Level 3 on the five-level AMFI risk band. The KIM says this label is based on an internal assessment and may change after actual investments are made.',
    'The indicative allocation ranges are 80–100% in equity and equity-related instruments, 0–20% in debt and money-market instruments, and 0–20% in InvITs. Unhedged short exposure through equity derivatives may be up to 25% of net assets. Derivatives and short positions can create losses when prices move against the position.',
    'For an ordinary investor, the minimum investment threshold is ₹10 lakh in aggregate across all Infinity SIF strategies at the investor’s PAN level. Investments in Kotak’s regular mutual-fund schemes do not count toward this SIF threshold. The KIM lists a ₹1 lakh minimum for accredited investors and limited exceptions for mandatory AMC designated-employee investments and existing SIF investors whose aggregate Infinity SIF investment already exceeds ₹10 lakh. An exception should not be assumed without checking the issuer’s eligibility requirements.',
    'The ISID lists daily subscription and daily redemption on business days and says the AMC may change redemption frequency in future subject to regulations. The KIM lists a minimum redemption request of ₹10,000 or all units, whichever is lower, but partial redemptions or switch-outs may be processed only to the extent that the remaining aggregate Infinity SIF investment does not fall below ₹10 lakh. If market-value declines passively take the aggregate below the threshold, the KIM says only the entire remaining SIF investment may be redeemed. The KIM says SIP/SWP/STP begin only after the strategy reopens and lists ₹10,000 per instalment with at least six instalments, but these facilities remain subject to an initial aggregate ₹10 lakh SIF investment. The ISID lists no notice period; the KIM says redemption proceeds are generally initiated within three business days, subject to specified exceptions. Daily dealing therefore does not guarantee unrestricted partial liquidity.',
    'The exit load is 0.50% of NAV for redemption or switch-out on or before completion of 30 days from allotment, and nil after 30 days. The KIM exempts units issued on reinvestment of IDCW and switches between different plans or options of the strategy.',
    'The KIM’s expense schedule sets a maximum base expense ratio of 2.10% per year for the first ₹500 crore of daily net assets, with lower AUM-slab ceilings above that level. Permitted brokerage costs, transaction costs and statutory levies may be additional. The KIM says actual current expenses should be checked on the Infinity SIF website; 2.10% is not presented here as an all-in current charge.',
    'The KIM says this is a new investment strategy and portfolio-holdings and turnover data are not available in the offer document. It also states that SEBI has neither approved nor disapproved the units nor certified the KIM’s accuracy or adequacy. SIF investments involve relatively higher risks, including possible capital loss, liquidity risk and market volatility.',
    'These are Kotak Infinity-specific terms. They are not the HDFC H-SIF interval-redemption schedule or its 90-day exit-load terms; the two products have different offer documents and dealing rules.'
  ],
  actions: [
    'Do not treat the NFO closing date as a reason to invest. If you are already evaluating SIFs, read the complete KIM and ISID and assess the strategy, derivative exposure and liquidity terms independently.',
    'Before relying on the minimum, check your aggregate investment across all Infinity SIF strategies at PAN level. Do not count regular Kotak mutual-fund schemes toward this threshold; verify accredited-investor or other exception status against the issuer’s documents.',
    'Check whether a partial redemption would leave at least ₹10 lakh across Infinity SIF strategies, and review the 30-day exit load and current expense disclosure. Do not assume daily redemption frequency removes the aggregate minimum-balance restriction.'
  ],
  limits: 'Checked 26 November 2026. KIM version 3 is dated 27 October 2026; the NFO opened 17 November and is listed to close 1 December, with continuous sale and repurchase listed to reopen 10 December. The checked issuer product page and KIM show the same strategy terms; no later conflicting NFO date was found in the reviewed official documents. The ₹10 lakh threshold applies across Infinity SIF strategies at PAN level, not regular Kotak mutual-fund schemes; the KIM lists a ₹1 lakh accredited-investor minimum and limited exceptions. Daily subscription/redemption is on business days and remains constrained by the minimum threshold and partial-redemption rule. A passive fall below ₹10 lakh permits only full redemption of the remaining investment. The 0.50% exit load applies through 30 days, with IDCW-reinvestment and plan/option-switch exceptions. Expense figures are ceilings/estimates, not an all-in current TER. The NFO risk band may change after actual holdings; unhedged short exposure may reach 25% of net assets. The new strategy has no portfolio history in the KIM. Capital loss is possible, the objective is not assured, and SEBI has not approved or disapproved the units. This is factual information, not an investment recommendation.',
  additionalSources: [
    { url: 'https://www.kotakmf.com/sif/funds/equity-long-short', label: 'Kotak Mutual Fund: current Infinity Equity Long-Short Fund product page, strategy details, dealing frequency and disclosures' },
    { url: 'https://vatseelabs-s3.kotakmf.com/SIFForms/Infinity-Equity-Long-Short-Fund/ISID_Infinity_Equity_Long_Short_Fund.pdf', label: 'Kotak Infinity SIF: Investment Strategy Information Document, daily dealing, allocation ranges, short exposure and minimum-threshold restrictions' },
    { url: 'https://infinitysif.kotakmf.com/', label: 'Kotak Infinity SIF: official SIF website' }
  ]
},
{
  slug: 'sebi-kyc-kra-simplification-december-2026',
  title: 'SEBI simplifies securities-market KYC from 24 December: what investors should check',
  summary: 'SEBI’s 25 November circular centralises common supplementary KYC details at KRAs and sets conditions for portable validated records. Intermediaries may still request additional information under due diligence.',
  category: 'Markets',
  checkedAt: "2026-12-01",
  updateNote: "1 December 2026 recheck: no later amendment was identified in SEBI's official circular register. The general 24 December commencement remains upcoming; KRAs must issue their implementation SOP within 30 days of the 25 November circular.",
  publishedAt: '2026-11-26',
  announcementDate: '2026-11-25',
  eventDate: '2026-12-24',
  dateLabel: 'SEBI KYC circular provisions effective',
  source: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795605346389.pdf',
  sourceLabel: 'SEBI Circular HO/38/14/(25)2026-MIRSD-POD3 — Simplification of client on-boarding and rationalisation of risk management framework at KYC Registration Agencies',
  sourceLocation: 'Official 11-page circular dated 25 November 2026: paragraphs 3.1–3.7 on pages 2–10; effective-date and KRA SOP provisions at paragraphs 6–7 on page 10.',
  audience: 'Individuals opening or maintaining securities-market accounts through SEBI-registered intermediaries, including brokers, depository participants and mutual funds/RTAs. Separate provisions cover eligible OCI and foreign-national residents in India and certain individual persons resident outside India.',
  facts: [
    'SEBI issued Circular HO/38/14/(25)2026-MIRSD-POD3 on 25 November 2026 to SEBI-registered intermediaries, recognised stock exchanges, clearing corporations and depositories. It amends the KYC Master Circular dated 12 October 2023. The circular says its provisions take effect 30 days after issue, specifically 24 December 2026; KRAs must issue an implementation SOP within 30 days.',
    'Common supplementary information in Part II of the account-opening form is to be centralised at KRA level. Within three working days after completing a new client’s initial KYC, the intermediary must upload the prescribed information, including the income range, FATCA/CRS information under the separate 11 November 2026 SEBI circular, PEP status, occupation, CKYC ID if available, DIGIPIN if available and the applicable OVD expiry date.',
    'Intermediaries must update client KYC records using information received from KRAs and the Central KYC Records Registry. They may still seek additional information as part of due diligence, and must provide clients an option to confirm updates to their KYC records.',
    'A repeat mobile-number verification by an intermediary accessing the KRA database becomes optional only where the number is already tagged by the KRA as both Aadhaar-seeded and verified. This is not a blanket waiver for every mobile number or a general change to account-security checks.',
    'A KYC record is treated as validated and portable when all prescribed attributes under paragraphs 96/97 of the KYC Master Circular have been verified by the KRA against official databases, for address using either the current or permanent address, and PAN–Aadhaar linkage has been verified. KRAs must share attribute-wise validation tags. If a fetched record is not validated, the intermediary may seek additional information as relevant; portability is not automatic for every record.',
    'For non-mutual-fund intermediaries, account closure must be reported to the KRA within five working days; the KRA must update or delink the relevant record within two working days after receiving the information. If an intermediary downloads a KYC record but does not open an account within 21 working days, it must notify the KRA within the following five working days, after which the KRA must delink the record within two working days.',
    'For mutual funds, the fund or its RTA must notify the KRA within five working days when the client has no transactions and no holdings across folios for six months. The KRA must stop sending KYC updates to that fund/RTA within two working days after receiving the notice. This is a data-linkage rule for zero-balance folios, not a new fee or a closure of the investor’s other accounts.',
    'For an individual name change, updated PAN and Aadhaar showing the new name can be submitted without separate proof of the name change. If the change is not reflected in both, the required documents depend on the reason: marriage certificate, passport showing the husband’s name or Gazette notification for marriage-related changes; Gazette notification for other individual name changes and for a parent’s or spouse’s name change. Karnataka and Punjab have a specific alternative-document route for non-marriage name changes by private individuals where official Gazette publication is not possible, including a request letter, sworn affidavit, local and national newspaper publication and KYC in the changed name.',
    'An OCI card holder or foreign national who is resident in India under section 6 of the Income-tax Act, 2025 may treat overseas address proof as optional only if the person provides proof of their Indian residential address and the intermediary verifies it. The circular separately extends paragraphs 3.1–3.4, 3.6 and 3.7 to individual persons resident outside India from FATF-compliant countries; that extension does not include the paragraph 3.5 overseas-address provision.',
    'The circular states that all other provisions of the 12 October 2023 KYC Master Circular remain unchanged.'
  ],
  actions: [
    'When opening or updating a securities-market account on or after 24 December 2026, expect some common KYC details to be reused from the KRA record. Review any KYC update notice and use the option to confirm or query the update where offered.',
    'Keep your PAN–Aadhaar linkage, address information and officially valid document details accurate. If an intermediary asks for additional information because a KRA record is not validated or its due diligence requires it, the circular does not remove that request.',
    'If your name has changed, check whether the new name is already reflected in both PAN and Aadhaar. If not, ask the intermediary for the document route that matches the reason and, where relevant, the Karnataka/Punjab exception.',
    'An OCI card holder or foreign national should rely on the overseas-address relaxation only if resident in India under the cited tax-law test and able to provide an Indian address proof that the intermediary verifies.',
    'No immediate re-KYC exercise for every investor is prescribed by this circular. Check the intermediary’s communication and the KRA implementation SOP rather than submitting documents again without a request.'
  ],
  limits: 'Checked 1 December 2026. Announcement date: 25 November 2026. Effective date: 24 December 2026. This is a securities-market KYC circular amending SEBI’s 12 October 2023 KYC Master Circular; it is not a universal change to bank-account or insurance KYC. CKYC ID and DIGIPIN are uploaded if available. A verified mobile-number check is optional only when the KRA already tags the number as Aadhaar-seeded and verified. Portability requires the prescribed paragraph 96/97 attributes to be source-verified, including either current or permanent address, plus verified PAN–Aadhaar linkage; unvalidated records may still require additional information. The overseas-address relaxation is limited to OCI card holders and foreign nationals resident in India who provide a verified Indian address. The special extension to individual persons resident outside India from FATF-compliant countries covers paragraphs 3.1–3.4, 3.6 and 3.7, not paragraph 3.5. Karnataka/Punjab have additional name-change documents for specified non-marriage cases. KRAs must issue an SOP within 30 days. All other provisions of the KYC Master Circular remain unchanged. Rechecked 1 December 2026: no later amendment was identified in SEBI\'s official circular register. The general 24 December 2026 commencement remains upcoming.',
  additionalSources: [
    { url: 'https://www.sebi.gov.in/legal/circulars/nov-2026/simplification-of-client-on-boarding-and-rationalisation-of-risk-management-framework-at-kyc-registration-agencies_105839.html', label: 'SEBI official circular landing page, dated 25 November 2026' },
    { url: 'https://www.sebi.gov.in/legal/master-circulars/oct-2023/master-circular-on-know-your-client-kyc-norms-for-the-securities-market_77945.html', label: 'SEBI Master Circular on KYC norms for the securities market, 12 October 2023, as amended' },
    { url: 'https://www.sebi.gov.in/legal/circulars/nov-2026/reporting-requirement-under-foreign-account-tax-compliance-act-fatca-and-common-reporting-standard-crs-revised-through-income-tax-act-2025-read-with-income-tax-rules-2026_105705.html', label: 'SEBI FATCA/CRS reporting circular dated 11 November 2026, referenced by the new KYC circular' },
    { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1794392501415.pdf', label: 'Exact official SEBI FATCA/CRS circular PDF dated 11 November 2026' }
  ]
},
{
  slug: 'ujjivan-sfb-fd-rd-rates-effective-11-december-2026',
  title: 'Ujjivan SFB revises FD and RD rates from 11 December: up to 8.70% for resident seniors',
  summary: 'The bank’s current schedule, effective 11 December 2026, lists 8.20% for the 3-year-1-day to 3-year-6-month domestic FD band, plus 0.50% for eligible resident seniors. The separate ₹1–<₹3 crore Platina FD lists 8.30% but is non-callable and has no senior-citizen add-on.',
  category: 'Bank deposits',
  checkedAt: '2026-12-17',
  publishedAt: '2026-12-17',
  eventDate: '2026-12-11',
  dateLabel: 'Revised deposit rate schedule effective',
  source: 'https://www.ujjivansfb.bank.in/interest-rates',
  sourceLabel: 'Ujjivan Small Finance Bank: official interest-rates page, schedules effective 11 December 2026',
  sourceLocation: 'Official interest-rates page sections: Platina Fixed Deposit, Domestic Fixed Deposits and Sampoorna Nidhi, NRO Term Deposits, Recurring Deposits and Sampoorna Lakshya, NRE Term Deposits and Tax Saver FD. The page states that applicable rates depend on the date and time funds are received.',
  additionalSources: [
    { url: 'https://www.ujjivansfb.bank.in/personal/deposits/latest-fixed-deposit-interest-rates', label: 'Ujjivan SFB latest FD interest-rate page with the 11 December 2026 schedule' },
    { url: 'https://www.ujjivansfb.bank.in/personal/deposits/regular-fixed-deposits', label: 'Ujjivan SFB Regular Fixed Deposit product page and tenure-wise rates' }
  ],
  audience: 'Customers comparing Ujjivan SFB domestic fixed deposits, recurring deposits, NRO/NRE term deposits and the separate Platina product. Regular domestic/NRO/NRE schedules are for deposits below ₹3 crore; Platina applies to deposits above ₹1 crore and below ₹3 crore.',
  facts: [
    'The bank’s current official interest-rates page states that the revised schedules are effective from 11 December 2026. The page does not separately identify an announcement date. This entry was independently rechecked on 17 December 2026.',
    'For domestic fixed deposits below ₹3 crore, the bank lists 8.20% p.a. for 3 years 1 day to 3 years 6 months. Eligible resident senior citizens receive an additional 0.50%, giving a listed rate of 8.70% p.a. for that exact tenure band.',
    'The domestic FD table lists other tenures separately: 7.55% for 2 years, 7.25% for 2 years 1 day to 3 years, 7.20% for more than 3 years 6 months to 5 years, and 7.30% for 5 years 1 day. The 8.20% headline is not available across all tenures.',
    'The separate Platina domestic and non-resident FD table lists 8.30% p.a. for 3 years 1 day to 3 years 6 months. Platina requires a deposit above ₹1 crore and below ₹3 crore, is non-callable, does not allow part/pre-closure or auto-renewal, and does not receive the senior-citizen additional rate.',
    'The NRO schedule lists 8.20% for the same 3-year-1-day to 3-year-6-month band and states that no additional senior-citizen rate applies. The NRE schedule also lists 8.20% for that band, with a one-year minimum tenure and no senior-citizen additional rate.',
    'The recurring-deposit schedule lists 8.20% for 39–42 months. An additional 0.50% is listed for an eligible resident senior citizen named as the primary holder.',
    'The Tax Saver FD table lists 7.20% for five years. The bank says applicable rates depend on the date and time the funds are received and may change periodically.',
    'The bank’s regular FD page describes callable deposits and states a 1% penalty for withdrawals within six months. This differs materially from Platina’s non-callable terms.'
  ],
  actions: [
    'Before booking, match the exact product, depositor category, deposit amount and tenure against the bank’s live schedule; do not compare only the headline 8.20% or 8.70% figure.',
    'For resident senior-citizen domestic FDs, confirm that the 0.50% additional rate applies to the selected product and tenure.',
    'Do not treat the 8.30% Platina rate as a regular retail FD offer: it is for deposits above ₹1 crore and below ₹3 crore, is non-callable and has no senior-citizen add-on.',
    'For NRO and NRE deposits, check their separate schedules and the absence of senior-citizen additions. NRE deposits have a one-year minimum and distinct early/partial-withdrawal treatment.',
    'Confirm the applicable rate and premature-withdrawal terms with the bank at booking; the bank says the rate is based on the date and time it receives the funds.'
  ],
  limits: 'Checked 17 December 2026. The bank’s current official schedule states an effective date of 11 December 2026; a separate announcement date is not stated. The 8.20% domestic rate applies only to deposits below ₹3 crore in the 3-year-1-day to 3-year-6-month band; eligible resident senior citizens receive an additional 0.50%. The 8.30% Platina rate is a separate non-callable product for deposits above ₹1 crore and below ₹3 crore and has no senior-citizen addition. NRO and NRE terms are separately stated and do not receive the senior-citizen addition. RD rates and eligibility differ from FD terms. The five-year Tax Saver FD rate is separately listed at 7.20%. Rates can change and depend on the date/time funds are received. No return comparison, deposit recommendation or claim about DICGC cover beyond the bank’s published disclosures is made.'
},
{
  slug: "sebi-ipo-prelisting-premium-investor-advisory-november-2026",
  title: "SEBI warns investors not to rely on unofficial IPO pre-listing premiums",
  summary: "SEBI's 23 November advisory says pre-listing premium figures are unofficial, unverified and unregulated—not listing-price or return signals. It also explains that disputes from these transactions have no SEBI or exchange investor-protection and grievance-redressal route.",
  category: "Markets",
  checkedAt: "2026-11-24",
  publishedAt: "2026-11-24",
  announcementDate: "2026-11-23",
  eventDate: "2026-11-23",
  dateLabel: "SEBI investor advisory issued",
  statusLabel: "Investor advisory",
  source: "https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795441481174.pdf",
  sourceLabel: "SEBI Press Release 75/2026 — Advisory Regarding Unregulated Pre-listing Premium",
  sourceLocation: "Pages 1–2: status of pre-listing premium figures, advice to intermediaries and investors, and non-availability of dispute redressal.",
  audience: "Retail investors reviewing upcoming IPOs and SEBI-registered intermediaries or market participants who publish or distribute IPO-related information.",
  facts: [
    "SEBI Press Release 75/2026, dated 23 November 2026, says pre-listing premium figures are being widely published across websites, digital platforms, newspapers and by some SEBI-registered intermediaries and market participants, where they are portrayed as likely listing prices or anticipated returns.",
    "SEBI describes these figures as unofficial, unverified and unregulated. The purported transactions occur before formal listing and outside the recognised stock-exchange framework, without regulatory oversight, settlement guarantee, investor protection or a formal price-discovery process.",
    "The release says publication, display, circulation or dissemination of such figures may be discontinued across the securities market. It advises SEBI-registered intermediaries and market participants to refrain from publishing, displaying or broadcasting them on websites, platforms or other channels, including email, SMS and social media.",
    "For investors, SEBI says not to treat pre-listing premiums as indicators of listing price or expected returns, to refrain from related transactions because they fall entirely outside the regulatory framework, and to transact in IPOs exclusively through SEBI-registered intermediaries and authorised platforms.",
    "For disputes arising from or relating to these transactions, SEBI says investor-protection benefits under SEBI or stock-exchange jurisdiction are unavailable, as are exchange-administered investor grievance mechanisms and the exchanges/depositories' Online Dispute Resolution portal."
  ],
  actions: [
    "Do not treat an unofficial pre-listing premium as a forecast of an IPO's listing price or as an estimate of expected return.",
    "When reviewing an IPO, use the current DRHP, RHP or prospectus, the official issue price band, issuer disclosures and recognised exchange or registrar announcements rather than unofficial pre-listing figures.",
    "Use SEBI-registered intermediaries and authorised platforms for IPO applications and securities-market transactions. Verify the exact intermediary independently through SEBI's official directory; do not rely on a forwarded registration screenshot.",
    "Avoid transactions linked to pre-listing premium figures. SEBI says these transactions are outside the regulatory framework and related disputes do not have the stated SEBI, exchange or ODR grievance routes."
  ],
  limits: "Announcement date: 23 November 2026. Checked and published: 24 November 2026. PR 75/2026 states no separate effective date. It is an investor advisory: SEBI says publication may be discontinued and advises SEBI-registered intermediaries and market participants to refrain from publishing or broadcasting these figures. Do not describe the press release as a new statutory ban on every discussion or as a change to IPO scoring rules. No pre-listing premium values, platform details, transaction instructions or listing-gain forecasts are provided. CredoNomics already excludes this unofficial signal from its fundamental IPO Data Score; no formula or weight is changed.",
  additionalSources: [
    { url: "https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2026/advisory-regarding-unregulated-pre-listing-premium-often-called-as-grey-market-premium-gmp-for-upcoming-initial-public-offers-ipos-_105942.html", label: "SEBI official press-release page for PR 75/2026, dated 23 November 2026" },
    { url: "https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes", label: "SEBI Recognised Intermediaries directory" },
    { url: "https://www.credonomics.in/ipo/methodology", label: "CredoNomics IPO Data Score methodology — unofficial pre-listing premiums are excluded" }
  ]
},

{
  slug: "rbi-securitisation-notes-demat-transfer-minimum-april-2027",
  title: "RBI securitisation notes: demat-only holding and ₹1 crore transfer floor from April 2027",
  summary: "Final directions cover notes issued by banks, small finance banks, NBFCs/HFCs and AIFIs. The ₹1 crore issuance minimum already existed; the new rules add demat-only holding and a minimum for later transfers, with a narrow amortising-note exception.",
  category: "Markets",
  checkedAt: "2026-11-24",
  publishedAt: "2026-11-24",
  announcementDate: "2026-11-23",
  eventDate: "2027-04-01",
  dateLabel: "Final directions effective",
  source: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64028",
  sourceLabel: "RBI Press Release 2026-2027/1550 — final securitisation amendments for four regulated-entity categories",
  sourceLocation: "Press release dated 23 November 2026, paragraphs 1–5; final Directions dated 23 November, replacement paragraphs 27/26 and new paragraphs 28A/27A; compare the corresponding 2025 Directions.",
  audience: "Existing or prospective investors in securitisation notes issued under RBI directions for commercial banks, small finance banks, NBFCs/HFCs and All India Financial Institutions; issuers, special-purpose entities, trustees and depositories.",
  facts: [
    "On 23 November 2026, RBI issued final securitisation-transaction amendments for commercial banks, small finance banks, NBFCs and All India Financial Institutions. All four final directions state that they come into force on 1 April 2027.",
    "From 1 April 2027, issuance, holding and subsequent transfer of securitisation notes under these directions must be in dematerialised form. The minimum ticket size is ₹1 crore per single investor at issuance and at any subsequent transfer.",
    "The ₹1 crore minimum at issuance was already present in the 2025 directions. The material additions are dematerialised holding and the ₹1 crore floor at subsequent transfers; this is not a newly introduced ₹1 crore issuance minimum.",
    "A limited exception applies to notes with amortisation structures: they may be traded at amortised value if the ticket size falls below ₹1 crore. The text does not create a general below-₹1 crore exception for every note.",
    "The final directions expressly apply the new requirements to transactions in securitisation notes issued before 1 April 2027 as well. The text does not separately describe a forced-sale requirement for an existing holding below ₹1 crore; no forced sale or blanket exemption is inferred.",
    "For public offers of securitisation notes, the final directions require compliance with Regulation 21 of the SEBI (Issue and Listing of Securitised Debt Instruments and Security Receipts) Regulations, 2008, as amended. The final wording should be read from the current SEBI regulation rather than assuming the old RBI wording is unchanged.",
    "RBI's July 2026 draft had proposed 1 October 2026 as the commencement date. The final directions issued after stakeholder feedback set 1 April 2027 instead; the final date, not the draft date, controls.",
    "The 2025 RBI securitisation directions require investors to be told that securitisation notes are not insured and do not represent deposit liabilities of the originator, servicer or trustee. They should not be treated as bank deposits or as DICGC-insured balances.",
    "These amendments regulate securitisation notes and their holding/transfer mechanics. They do not themselves revise an underlying borrower's loan agreement, EMI, interest rate or repayment schedule."
  ],
  actions: [
    "If you already hold securitisation notes, ask the issuer/originator, special-purpose entity, trustee or depository how dematerialisation will be handled before 1 April 2027. If your holding is below ₹1 crore, ask specifically how the legacy holding and any later transfer will be treated; do not assume a forced sale.",
    "Before considering a new purchase or transfer, verify the single-investor ticket size, demat arrangements, whether the note has an amortisation structure and the applicable amortised value. Read the issue document and its risk disclosures; this update is not an investment recommendation.",
    "Do not treat securitisation notes as bank deposits. Review the issue documents for the explicit non-insurance and non-deposit-liability disclosures required by the 2025 RBI directions.",
    "If you are an underlying borrower, do not infer an EMI, interest-rate or loan-servicing change from this investor-side securities amendment. Check your lender's separate official communication for any change to your loan."
  ],
  limits: "Announcement date: 23 November 2026. Checked and published: 24 November 2026. Final effective date: 1 April 2027. The four final directions cover securitisation notes under the relevant RBI frameworks for commercial banks, small finance banks, NBFCs/HFCs and All India Financial Institutions. The ₹1 crore issuance minimum already existed in the 2025 directions; the new changes add dematerialised issuance/holding/transfer and a ₹1 crore minimum at subsequent transfers. Only notes with amortisation structures receive the stated amortised-value trading exception. Notes issued before 1 April 2027 are expressly included from that date, but RBI does not separately explain whether an existing below-₹1 crore holding may continue to be held without transfer; no forced-sale rule or general exemption is inferred. The 2025 directions state that securitisation notes are not insured and are not deposit liabilities. This is not a change to underlying borrower loan contracts or EMIs.",
  additionalSources: [
    { url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13753&Mode=0", label: "RBI final Amendment Directions for Commercial Banks, 23 November 2026" },
    { url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13754&Mode=0", label: "RBI final Amendment Directions for Small Finance Banks, 23 November 2026" },
    { url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13755&Mode=0", label: "RBI final Amendment Directions for NBFCs, 23 November 2026" },
    { url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13756&Mode=0", label: "RBI final Amendment Directions for All India Financial Institutions, 23 November 2026" },
    { url: "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13150", label: "RBI 2025 Commercial Banks Securitisation Transactions Directions — issuance minimum and investor disclosures" },
    { url: "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13118", label: "RBI 2025 Small Finance Banks Securitisation Transactions Directions" },
    { url: "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12951", label: "RBI 2025 NBFC Securitisation Transactions Directions, updated 1 July 2026" },
    { url: "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12976", label: "RBI 2025 All India Financial Institutions Securitisation Transactions Directions" },
    { url: "https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5124", label: "RBI July 2026 draft amendment — proposed 1 October 2026 commencement, superseded by the final directions" }
  ]
},

{
  slug: "npci-upi-vyapaar-saksham-small-merchant-scheme-november-2026",
  title: "NPCI's UPI Vyapaar Saksham scheme: what small merchants qualify for",
  summary: "NPCI's 11 November circular sets out a fund-backed scheme for small-merchant QR and soundbox acceptance. Incentives are claimed by acquiring banks, not paid directly to shops; the scheme start remains tied to UPI MDR implementation, whose revised date has not been notified.",
  category: "Banking",
  checkedAt: "2026-11-24",
  publishedAt: "2026-11-24",
  announcementDate: "2026-11-11",
  eventDate: "Not yet notified",
  dateLabel: "MDR implementation / scheme start",
  statusLabel: "Implementation date unconfirmed",
  source: "https://www.npci.org.in/uploads/UPI_OC_242_UPI_Vyapaar_Saksham_Scheme_for_Promoting_UPI_Acceptance_among_Small_Merchants_1842428cd7.pdf",
  sourceLabel: "NPCI/UPI/OC No. 242/2026–27 — UPI Vyapaar Saksham Scheme for Promoting UPI Acceptance among Small Merchants",
  sourceLocation: "Circular dated 11 November 2026, pages 1 and 4–7; Annexure I definitions and Annexure II claim format on pages 12–15; scheme period and fund-management clauses.",
  audience: "Small merchants with previous-financial-year turnover up to ₹40 lakh in the scheme's target geographies, acquiring banks/payment aggregators, and UPI users who want to distinguish merchant-side incentives from customer charges.",
  facts: [
    "NPCI Circular OC242, dated 11 November 2026, introduces the UPI Vyapaar Saksham Scheme to expand physical QR-code and soundbox acceptance and encourage transaction growth. Its three-year period begins from the date UPI MDR is implemented.",
    "For this scheme, a small merchant means annual turnover up to ₹40 lakh in the previous financial year. Target areas are Tier 3–6 centres, the North-Eastern States, Jammu & Kashmir and Ladakh; Tier 1–2 merchants qualify only when covered by a notified Central Government scheme such as PM SVANidhi or PM Vishwakarma.",
    "The fund is built from 5% of participating issuing banks', acquiring banks', payer PSPs' and UPI application providers' MDR shares, excluding specified non-eligible categories such as industry programmes and capital-market transactions.",
    "Component A receives 30% of the fund. For an eligible new merchant, the acquiring bank may claim ₹300 per physical QR code or ₹750 per soundbox, subject to at least 25 eligible transactions in any two months of each quarter, at least ₹5,000 transaction value per month, target-area or notified-scheme eligibility, and no duplicate funding for the same device.",
    "Component B receives 50% of the fund. It covers eligible transactions at new and existing small merchants; the acquiring bank must maintain at least 5% quarter-on-quarter transaction-volume growth. The acquiring bank's incentive is 0.03% of eligible transaction value, with a 50% additional incentive for targeted geographies.",
    "Component C receives 20% of the fund. The acquiring bank's incentive is 0.20% of incremental eligible transaction value in targeted geographies over the previous quarter, on top of Component B.",
    "Eligible transactions are successfully settled UPI payments of ₹2,000 or less at a qualifying small merchant. Reversed, refunded, cancelled or artificial transactions are excluded or recovered; artificial splitting to keep payments below ₹2,000 is not rewarded.",
    "Claims are submitted by acquiring banks and validated by NPCI. The circular makes the bank the claimant; it does not promise a direct cash payment to each merchant. Component pools are separate and excess claims are paid pro rata.",
    "The 15 September NPCI FAQ originally listed 15 October 2026 for MDR implementation. NPCI's 13 October deferral, reproduced in a listed-company exchange filing, moved implementation to immediately after Diwali on a date to be notified separately. OC242, issued on 11 November, still ties the scheme period to MDR implementation but does not state the replacement date; the start date remains unconfirmed.",
    "The Ministry of Finance's 15 September framework says P2P UPI remains free, P2M payments up to ₹2,000 and qualifying P2PM merchants receiving up to ₹1 lakh per month through UPI QR remain zero-MDR, and MDR is not a customer charge. Banks were advised to ensure merchants do not pass MDR to customers, and UPI apps may not impose platform fees. The scheme's ₹40 lakh annual-turnover definition is separate from the P2PM ₹1 lakh monthly-receipt threshold."
  ],
  actions: [
    "If you run a small shop, ask your acquiring bank or payment aggregator whether it participates and how it will verify your previous-year turnover, location, merchant-onboarding date, QR/soundbox deployment and eligible settled transactions. The circular does not provide a direct merchant claim form.",
    "Keep turnover records, onboarding and device-deployment evidence, and eligible transaction records. Ask the acquiring bank whether the same QR or soundbox has already received support under another scheme.",
    "Do not split a payment artificially to keep it at or below ₹2,000; OC242 expressly excludes artificial transaction splitting from eligible activity.",
    "If a customer is asked to pay a separate UPI MDR or app/platform fee, check the Ministry of Finance framework and the relevant bank or app's official notice; OC242 itself does not create a customer charge."
  ],
  limits: "This is an NPCI member/acquiring-bank incentive scheme, not a direct cash grant or guaranteed free device for every shop. The ₹300 and ₹750 amounts are bank-side incentives for qualifying infrastructure; acquiring banks submit claims, NPCI validates them, and component funds can be exhausted with pro-rata settlement. The three-year scheme period begins only when UPI MDR is implemented. NPCI's 15 September FAQ listed 15 October, but a 13 October NPCI deferral moved implementation to post-Diwali on a date to be notified; OC242 does not provide that date. The scheme's ₹40 lakh annual-turnover test must not be confused with the separate P2PM zero-MDR threshold of up to ₹1 lakh in monthly UPI QR receipts. No direct merchant payout, customer MDR or platform fee is inferred.",
  additionalSources: [
    {
      url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310586&lang=1&reg=22",
      label: "Ministry of Finance: UPI remains free for P2P, eligible small merchants and customers — 15 September 2026"
    },
    {
      url: "https://www.npci.org.in/uploads/FA_Qs_Merchant_Discount_Rate_MDR_on_Select_UPI_P2_M_Transactions_58dba1d39e.pdf",
      label: "NPCI MDR FAQ dated 15 September 2026 — original 15 October date, later superseded by the 13 October deferral"
    },
    {
      url: "https://nsearchives.nseindia.com/corporate/PAYTM_13102026143153_SE_DisclosureUpdateNPCIOct2026sd.pdf",
      label: "One97 Communications exchange filing reproducing NPCI's 13 October 2026 MDR deferral"
    },
    {
      url: "https://www.npci.org.in/circulars/upi",
      label: "NPCI official UPI circular register, checked 24 November 2026"
    }
  ]
},
{
  "slug": "rbi-draft-electronic-banking-safeguards-november-2026",
  "title": "RBI proposes payment-channel locks, customer-set limits and trusted-person checks",
  "summary": "A 23 November draft would let bank customers disable digital-payment channels, set transaction and beneficiary limits, and use an account-wide Stop Switch. A voluntary Trusted Person Mechanism would add approval for certain high-value transfers; these are proposals, not current rules.",
  "category": "Banking",
  "checkedAt": "2026-12-15",
  "publishedAt": "2026-11-23",
  "announcementDate": "2026-11-23",
  "eventDate": "2026-12-14",
  "dateLabel": "RBI public comments deadline passed",
  "statusLabel": "Deadline passed",
  "source": "https://www.rbi.org.in/SCRIPTS/BS_PressReleaseDisplay.aspx?prid=64026",
  "sourceLabel": "RBI: Draft Amendment Directions for Preventive Safeguards for Electronic Banking Transactions",
  "sourceLocation": "Press Release 2026-2027/1548, paragraphs 1–3; supporting draft clauses are linked below across all seven bank categories.",
  "additionalSources": [
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5221",
      "label": "RBI draft: Commercial Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5222",
      "label": "RBI draft: Small Finance Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5223",
      "label": "RBI draft: Payments Banks — Responsible Business Conduct, Third Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5224",
      "label": "RBI draft: Local Area Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5225",
      "label": "RBI draft: Regional Rural Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5226",
      "label": "RBI draft: Urban Co-operative Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5227",
      "label": "RBI draft: Rural Co-operative Banks — Responsible Business Conduct, Fifth Amendment Directions, 2026"
    },
    {
      "url": "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62535",
      "label": "RBI: 9 April 2026 discussion paper on safeguards in digital payments to curb fraud"
    }
  ],
  "audience": "Customers of commercial banks, small finance banks, payments banks, local area banks, regional rural banks, urban co-operative banks and rural co-operative banks. Card controls would cover the relevant debit, credit and prepaid cards issued by those banks, subject to the stated PPI exceptions.",
  "facts": [
    "RBI issued seven draft Amendment Directions on 23 November 2026, following feedback on its 9 April 2026 discussion paper. The drafts are open for comments from regulated entities, the public and other stakeholders through 14 December 2026. They are proposals, not final directions currently in force.",
    "For digital payment channels other than cards, the drafts would require banks to let customers disable one or more channels and later re-enable them with authentication. Optional customer-set controls would include per-transaction, per-beneficiary and daily limits for each channel, an aggregate daily limit across all digital payment channels, and time windows during which selected channels remain disabled.",
    "For debit, credit and prepaid cards, the drafts would require on/off controls and transaction-limit settings for domestic and international use at PoS, ATMs, online and contactless points, within the overall card limit set by the issuer. The card-specific clauses expressly exclude Gift PPI cards and Transit PPI cards.",
    "The proposed account-wide Stop Switch would immediately disable customer-initiated outward debits. It would not stop ongoing recurring mandates or standing instructions, lien marking, or bank-initiated debits to recover due charges or loan instalments. Inward credits would continue. While active, the draft would also prevent new customer-initiated debits, new payment mandates, new standing instructions and registration of UPI on new third-party payment applications.",
    "At customer onboarding, the drafts would keep digital payment channels disabled by default until the customer gives explicit consent and completes the required authentication. The card-issue exception would enable physical and virtual cards only for contact-based domestic ATM and PoS use; forex prepaid cards have a separate outside-India contact/contactless exception. Existing card controls would carry over on reissue. Other newly enabled channels would have a bank-set aggregate transfer ceiling for the first 24 hours, with any later increase subject to the bank's risk assessment and policy.",
    "The Trusted Person Mechanism (TPM) would be voluntary and would add another authentication factor for electronic fund transfers above a threshold chosen by the customer. The drafts exclude payments through the UPI channel linked to the account, merchant payments through any channel or instrument, and recurring payments through standing instructions, e-mandates or NACH mandates.",
    "A trusted person would have to be at least 18, pass identity verification using an Officially Valid Document, and use a mobile number different from the customer's registered number. A 24-hour cooling period is proposed before TPM activation. For a transfer above the customer's threshold, the trusted person would have one hour to approve; a rejection or no response would cause the transaction to be rejected. The trusted person would not become a joint holder or authorised signatory, could not operate the account or view balances, deposits, investments or insurance details, and would not incur financial liability merely by approving or rejecting a transaction.",
    "The drafts would expand the definition of bank negligence in fraudulent electronic banking transactions. The listed omissions include failures involving authentication and beneficiary-change controls, mandatory alerts, 24x7 fraud/lost-card reporting channels, prompt action after customer reports, relevant blocking after repeated failed authentication, and implementation of customer controls or TPM. System malfunction or security breach at the bank, and collusion by a bank employee or a third party engaged by the bank, are also listed.",
    "The proposed commencement is not identical across all seven bank categories or clauses. The main customer-control and TPM provisions are proposed from 1 July 2027, or an earlier date a bank chooses; specified parts of the expanded negligence definition are proposed from 1 January 2027. Those dates remain proposals until RBI finalises the directions."
  ],
  "actions": [
    "Do not assume a new Stop Switch or Trusted Person feature is available today. For immediate protection, review the card and channel controls already offered by your own bank and use only features that the bank currently confirms are active.",
    "If you are a consumer group, bank customer, regulated entity or other stakeholder wishing to comment, submit feedback by 14 December 2026 through the relevant Connect 2 Regulate link on RBI's draft page, or email mcsdorfeedback@rbi.org.in with the full name of the draft Amendment Directions and the regulated-entity type in the subject line.",
    "When comparing the proposal with your own account, check which of the seven bank categories applies and read that bank-category draft. The commencement clauses and some existing security-control references differ across categories.",
    "If you experience an unauthorised transaction now, use your bank's existing 24x7 fraud-reporting channel and preserve the complaint acknowledgement. Do not wait for this draft to become final or treat it as an automatic refund or compensation rule."
  ],
  "limits": "Checked 23 November 2026. Announcement date: 23 November 2026. Public-comment deadline: 14 December 2026. This is a draft consultation, not an operative rule. Proposed commencement dates are 1 January 2027 for specified parts of the expanded negligence definition and 1 July 2027 (or earlier bank adoption) for the main controls and TPM, with clause references differing by bank category. The Stop Switch has explicit recurring-mandate, standing-instruction, lien and bank-recovery exceptions. TPM is voluntary and excludes linked-UPI payments, merchant payments and specified recurring payments. Gift PPI and Transit PPI cards are excluded from the card-specific clauses. The draft does not create an automatic refund, compensation or liability outcome for every fraudulent transaction; individual claims remain subject to the applicable final framework and facts."
},
{
  "slug": "sgb-2021-22-series-i-premature-redemption-price-november-2026",
  "title": "SGB 2021–22 Series I: RBI sets ₹12,612 per unit for 25 November premature redemption",
  "summary": "RBI’s ₹12,612 per-unit price applies to today’s 25 November premature-redemption date for SGB 2021–22 Series I only. The request window closed on 16 November; the price announcement does not reopen it.",
  "category": "Markets",
  "checkedAt": "2026-11-25",
  "publishedAt": "2026-11-23",
  "announcementDate": "2026-11-23",
  "eventDate": "2026-11-25",
  "dateLabel": "Premature redemption date",
  "updateNote": "25 November: the scheduled premature-redemption date has arrived. The RBI price remains ₹12,612 per unit for this tranche only. The 23 October–16 November request window is closed; no accepted unit count or payment-credit date is inferred.",
  "source": "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64030",
  "sourceLabel": "RBI: SGB 2021–22 Series I premature-redemption price notice",
  "sourceLocation": "Press Release 2026-2027/1552, paragraphs 1–2.",
  "additionalSources": [
    {
      "url": "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416",
      "label": "RBI: October 2026–March 2027 SGB premature-redemption calendar, row 23"
    }
  ],
  "audience": "Holders of SGB 2021–22 Series I, issued on 25 May 2021, who submitted a premature-redemption request for 25 November 2026 through a receiving office, NSDL, CDSL or RBI Retail Direct.",
  "facts": [
    "RBI's press release dated 23 November 2026 sets the premature-redemption price for SGB 2021–22 Series I due on 25 November 2026 at ₹12,612 per unit.",
    "The price is based on the simple average of IBJA-published closing prices for 999-purity gold on the three preceding business days: 19, 20 and 23 November 2026. It applies to this tranche only.",
    "RBI's 21 August 2026 calendar identifies the tranche as 2021–22 Series I, issued on 25 May 2021. It lists the premature-redemption date as 25 November 2026 and the investor request window as 23 October to 16 November 2026; that window has closed.",
    "The price notice states that premature redemption may be permitted after the fifth year from issue on an interest-payment date. It does not announce a fresh request window or reopen the closed calendar window.",
    "The announced price does not confirm whether an individual request was accepted, the number of units accepted, the date funds will be credited or the tax treatment of a particular holding."
  ],
  "actions": [
    "If you submitted a request within 23 October–16 November, match the series and issue date on your holding record, retain the request acknowledgement and check the accepted unit count and redemption entry with your receiving office, NSDL, CDSL or RBI Retail Direct.",
    "If no request was submitted by 16 November, do not treat the 23 November price announcement as reopening the window. Check the next RBI redemption calendar and the institution through which you hold the bond for a later eligible date.",
    "Do not use ₹12,612 as a current market quote or as the redemption price for another SGB series; RBI's figure is specific to SGB 2021–22 Series I."
  ],
  "limits": "Checked 25 November 2026. Announcement date: 23 November 2026. Premature-redemption date: 25 November 2026. RBI's calendar request window was 23 October–16 November 2026 and is closed. ₹12,612 per unit applies only to SGB 2021–22 Series I and is based on the specified IBJA gold-price average. The price notice does not verify an individual request, accepted units, payment-credit date or tax outcome. It does not reopen the request window and is not a recommendation to redeem."
},
  {
    slug: 'npci-upi-dispute-reason-codes-effective-25-november-2026',
    title: 'NPCI updates UPI dispute codes from 25 November: what customers should know',
    summary: 'NPCI’s URCS workflow renames wrong-payment chargebacks and adds reason codes for overcharges, duplicate payments and cancelled, defective or undelivered goods. This is a bank/app back-office change—not a new customer refund or compensation promise.',
    category: 'Banking',
    checkedAt: '2026-11-25',
    publishedAt: '2026-11-24',
    announcementDate: '2026-11-04',
    eventDate: '2026-11-25',
    dateLabel: 'URCS dispute-rule implementation date',
    updateNote: '25 November: OC 240’s stated URCS implementation date has arrived. This is a member-bank/app back-office change, not confirmation that every app has completed rollout and not a new customer refund SLA. OC 241’s separate 23 December P2M routing date remains upcoming; code 1084 remains listed there for Online/UDIR Refund and Credit Adjustment.',
    source: 'https://www.npci.org.in/uploads/UPI_URCS_OC_240_Standardization_in_Dispute_Management_6f4a6542c3.pdf',
    sourceLabel: 'NPCI: UPI Operating Circular 240/2026–27 — Standardization of Dispute Management Rules in URCS',
    sourceLocation: 'Pages 1–3 and Annexure I: revised dispute names, reason codes, evidence types and 25 November implementation date.',
    additionalSources: [
      { url: 'https://www.npci.org.in/uploads/UPI_URCS_OC_241_Revision_of_dispute_routing_logic_for_UPI_P2_M_transactions_in_URCS_1c6c076393.pdf', label: 'NPCI: UPI Operating Circular 241/2026–27 — separate P2M routing changes from 23 December and revised 1061/1096 descriptions; Annexure I also lists 1084 for Online/UDIR Refund and Credit Adjustment' },
      { url: 'https://www.npci.org.in/circulars/upi', label: 'NPCI: official UPI circular register' },
    ],
    audience: 'UPI users who may need to dispute merchant payments, duplicate or multiple transactions, excess charges, wrong payments, cancelled or returned goods/services, defective or undelivered goods/services, or fraud-related debits. The circular is addressed to UPI member banks and UPI application providers; it changes specified URCS reason-code and evidence workflows, not the customer complaint channel.',
    facts: [
      'NPCI/UPI/OC No. 240/2026–27 is dated 4 November 2026 and is addressed to all UPI members and UPI application providers. NPCI states that the listed changes will be implemented in its Unified Resolution and Complaint System (URCS) with effect from 25 November 2026.',
      'The workflow name “Wrong Credit Chargeback” is changed to “Wrong Payment – Reversal Request” for the raise, acceptance and rejection stages. NPCI also permits Wrong Payment – Reversal Request and Fraud Chargeback for deemed-approved transactions after Transaction Credit Confirmation (TCC) updates.',
      'The circular revises existing descriptions: code 1063 for Chargeback Raise includes “Paid by alternate means/Duplicate/Multiple Transactions”; code 1085 changes from “Card holder was charged more than the transaction amount” to “User was charged more than the transaction amount”; and code 131’s fraud-chargeback representment description refers to FIR, NCRP or customer-complaint copies for obtaining debit confirmation. Code 1084 is discontinued specifically for Chargeback Raise (flag B).',
      'New URCS reason-code entries cover a complaint that a user was charged more than the transaction amount (U011), responses indicating no excess charge or an excess charge (110/101), cancelled or returned goods/services (1061), goods/services not as described or defective (1062), goods/services not provided or received (1064), excess charges in specified credit-adjustment/online-refund/return entries (1066), and Government Revenue Collection Payments (133). Other new entries identify outcomes for wrong-payment reversal-request rejection (WC6/WC7) and specified deferred chargeback stages.',
      'NPCI’s evidence table is part of the member-bank URCS workflow. For a specified deferred chargeback alleging an excess amount, it lists a customer complaint, UPI payment receipt and purchase bill/invoice. For a specified fraud chargeback, it lists an FIR/police complaint/NCRP detail or a customer complaint copy raised through a banking channel. This is not a blanket instruction that every UPI dispute requires an FIR or NCRP filing.',
      'A separate same-date circular, OC 241/2026–27, has its own 23 December 2026 implementation date for P2M dispute routing. It separately revises the 1061 description to “Goods and services cancelled / returned” and the 1096 description to “Service / Goods provided, refer to the supporting documents” for its routing specification. Its Annexure I still lists code 1084 for Online/UDIR Refund and Credit Adjustment. Therefore OC 240’s discontinuation of 1084 is limited to Chargeback Raise (flag B); it is not a global removal across every dispute type.',
      'The TAT column in OC 240’s Annexure I is part of the URCS reason-code/workflow table. The circular is addressed to members and app providers and does not announce a new customer-facing refund deadline, refund eligibility rule, complaint channel or compensation amount. The separate OC 241 says its routing changes leave existing processes, RBI-prescribed TATs and customer compensation unchanged.',
    ],
    actions: [
      'If a UPI payment is disputed, continue using the complaint channel shown by your bank or UPI app. This circular does not ask customers to switch banks, use a new app or re-file an existing complaint.',
      'Keep the UPI transaction ID, date, amount, merchant details, payment receipt and any bank/app complaint reference. For an overcharge, duplicate payment or merchant-service issue, describe what actually happened and retain the relevant invoice or order record if available.',
      'Do not try to choose an internal URCS reason code yourself. The circular changes the member-bank/app workflow; your bank or UPI app remains the customer-facing contact.',
      'For a suspected unauthorised or fraudulent transaction, report it promptly through your bank’s existing official channel and retain the complaint reference. The circular’s evidence table does not mean every customer must obtain an FIR or NCRP report.',
      'Treat the separate OC 241 routing change as upcoming until 23 December 2026. It does not require customers with existing disputes to contact a different bank or re-submit their cases.',
    ],
    limits: 'Checked 25 November 2026. Announcement date: 4 November 2026. URCS implementation date: 25 November 2026. Scope is the specified UPI dispute names, reason codes and evidence mappings used by member banks and UPI application providers; it is not a new customer-facing complaint process and is not asserted to cover every UPI transaction type or dispute stage. The Annexure TAT column is not presented as a new consumer refund SLA. OC 241/2026–27 is a separate same-date circular with P2M routing implementation on 23 December 2026; it separately revises 1061 and 1096 descriptions in its routing specification and still lists 1084 for Online/UDIR Refund and Credit Adjustment. OC 240 discontinues 1084 only for Chargeback Raise (flag B). Neither circular establishes new refund eligibility, a new refund process, a new customer-facing deadline or an additional compensation entitlement. No such entitlement is inferred.',
  },
{
    slug: 'icici-savings-account-cash-nach-charges-december-2026',
    title: 'ICICI Bank savings and salary accounts: cash, DD and ECS/NACH charges change from 1 December',
    summary: 'Across verified domestic account schedules, eligible branch cash-deposit and withdrawal value charges rise from ₹3.50 to ₹4 per ₹1,000, while second and third financial ECS/NACH returns become ₹550. The separate Unlearned Special Needs schedule also has revised cash fees; BSBDA/PMJDY and the visually impaired/incapacitated Special Needs schedule have distinct cash-charge treatment.',
    category: 'Banking', checkedAt: '2026-12-01', publishedAt: '2026-11-23', eventDate: '2026-12-01', dateLabel: 'Revised charges effective',
    updateNote: '1 December 2026 recheck: ICICI Bank’s Notice Board now lists the separate NRI Savings Account charge notice with a 1 December update date. That NRI schedule has been independently verified and is covered in a separate guide. This article remains limited to the domestic account schedules below. The domestic fee summary notice was rechecked on 1 December; the detailed product-specific schedules and exceptions were last independently rechecked on 25 November. Original publication date retained; the issuer documents do not state a separate announcement date.',
    source: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/savings-account.pdf',
    sourceLabel: 'ICICI Bank: Savings Account Schedule of Charges, Annexure 1',
    sourceLocation: 'Annexure 1, PDF pages 5–6. Supporting current and legacy savings, senior, basic, special-needs, student and salary-account schedules are linked below, including the separate Unlearned Special Needs schedule checked on 25 November.',
    additionalSources: [
      { url: 'https://www.icici.bank.in/about-us/notice-board', label: 'ICICI Bank official Notice Board: savings-account charge changes' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/website-notice_revision-in-service-charges.pdf', label: 'ICICI Bank: 1 December 2026 domestic savings-account charge notice' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/regular-savings-account-socs.pdf', label: 'ICICI Bank: legacy Regular Savings Account schedule; Annexure 1 effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/senior-savings-account.pdf', label: 'ICICI Bank: Senior Citizen and Pensioner Savings Account schedule; Annexure 1 effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/senior-citizen-regular-savings-account-socs.pdf', label: 'ICICI Bank: legacy Senior Citizen Regular Savings Account schedule; Annexure 1 effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/basic-savings-bank-deposit-account-socs.pdf', label: 'ICICI Bank: BSBDA and PMJDY schedule; cash transaction charges remain nil and ECS/NACH returns are revised' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/blind-visually-impaired-incapacitated-savings-account-socs.pdf', label: 'ICICI Bank: Special Needs Savings Account for visually impaired/incapacitated customers; cash charges remain nil and ECS/NACH returns are revised' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/iterate-savings-account-socs.pdf', label: 'ICICI Bank: separate Savings Account for Unlearned (Special Needs); branch cash fees and ECS/NACH returns revised from 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/campus-power-account.pdf', label: 'ICICI Bank: Student Savings Account schedule; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/regular-salary-account-service-charges3.pdf', label: 'ICICI Bank: Regular Salary Account schedule; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/soc-select-banking-salary-account.pdf', label: 'ICICI Bank: Select Banking Salary Account schedule; cash, demand-draft and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/wealth-management-private-banking.pdf', label: 'ICICI Bank: Wealth Management and Private Banking Salary Account schedule; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/power-pay-account-service-charges-6.pdf', label: 'ICICI Bank: Power Pay Account schedule; cash, demand-draft and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/defence-salary-account-service-charges.pdf', label: 'ICICI Bank: Defence Salary Account schedule; cash, demand-draft and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/soc-for-unfunded-salary-account.pdf', label: 'ICICI Bank: Unfunded Salary Account schedule; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/blind-salary-account.pdf', label: 'ICICI Bank: Salary Account for Visually Impaired; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/kide-family-banking-service-charges.pdf', label: 'ICICI Bank: Minor Family Banking Account schedule; cash and ECS/NACH revisions effective 1 December 2026' },
      { url: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/docs/pdf/family-account-of-salary-account-holders.pdf', label: 'ICICI Bank: Family Account for Salaried Professionals schedule; no 1 December 2026 annexure shown in the version checked' },
    ],
    audience: 'Domestic ICICI Bank customers whose account-specific schedules were checked: current and legacy Regular Savings; current and legacy Senior Citizen/Pensioner; Student Savings for eligible select-institute students; Minor Family Banking; Regular, Select, Wealth/Private, Power Pay, Defence and Unfunded Salary; Salary Account for Visually Impaired; BSBDA/PMJDY; and Special Needs Savings for visually impaired/incapacitated customers and the separate Unlearned Special Needs Savings product. Exact charges vary by product. NRI accounts and the separate Family Account for Salaried Professionals are not treated as affected by this guide.',
    facts: [
      'ICICI Bank’s official Notice Board lists a savings-account charge update effective 1 December 2026. The checked current and legacy savings and salary schedules contain dated Annexure 1 revisions. The issuer documents do not state a separate announcement date. The domestic article was originally published on 23 November 2026 and was rechecked on 1 December 2026; the effective date remains 1 December 2026.',
      'For the verified Regular Savings (current and legacy), Senior Citizen/Pensioner (current and legacy), Student Savings, Minor Family Banking, Regular Salary, Select Salary, Wealth/Private Salary, Power Pay, Defence Salary, Unfunded Salary and Salary Account for Visually Impaired schedules, eligible branch cash deposits, Cash Recycler deposits and branch cash withdrawals retain three complimentary deposit transactions and three complimentary withdrawal transactions per month. The standard monthly value limit remains ₹1 lakh for deposits and ₹1 lakh for withdrawals. After a value limit is crossed, the charge rises from ₹3.50 to ₹4 per ₹1,000 or ₹150, whichever is higher. The separate count-based charge after the three free transactions remains ₹150 per transaction. If both count and value limits are crossed on the same transaction, the higher applicable charge applies. Student Savings schedules describe the value limit as cumulative within the respective deposit or withdrawal category.',
      'Some Wealth/Private programme schedules provide 15 complimentary transactions per month, cumulative across deposits and withdrawals, and a ₹15 lakh monthly value limit each for deposits and withdrawals. These enhanced limits apply only when the eligibility test in that particular schedule is met. The stated test varies by schedule; check the relevant SOC rather than assuming the 15/15-lakh limits apply to every Wealth, Private or salary customer.',
      'For financially caused ECS/NACH debit returns, the revised schedules set the first return at ₹500 and the second and third returns at ₹550 each. Recovery is capped at three instances per month for the same mandate. This dated revision appears in the checked Regular Savings, senior, BSBDA/PMJDY, Special Needs Savings, Student, Minor Family Banking and listed salary-account schedules.',
      'A separate demand-draft change applies only in the checked Select Banking Salary, Power Pay and Defence Salary schedules: a DD issued by cheque/transfer for up to ₹1 lakh is nil; above ₹1 lakh, the charge is ₹2 per ₹1,000, capped at ₹15,000. This DD change is not generalized to other account variants.',
      'The BSBDA/PMJDY schedule continues to show nil cash transaction charges; its dated 1 December annexure changes the ECS/NACH return fee. The separate Special Needs Savings Account for visually impaired/incapacitated customers lists Home Branch cash transaction charges as nil and its dated 1 December annexure changes ECS/NACH returns. The distinct Savings Account for Unlearned (Special Needs) has its own 1 December cash-fee revision as well as the ECS/NACH return update. Its separate schedule lists three free cash-deposit transactions and three free branch cash-withdrawal transactions per month; beyond the ₹1 lakh monthly value limit for each category, the charge is ₹4 per ₹1,000 or ₹150, whichever is higher. The same annexure sets financial ECS/NACH returns at ₹500 for the first and ₹550 for the second and third, capped at three instances per month for the same mandate. Do not conflate either Special Needs product with the separate Salary Account for Visually Impaired, whose cash schedule is revised.',
      'The separate Family Account for Salaried Professionals schedule checked did not show a 1 December 2026 annexure, so its existing tariff is not treated as changed here. The separate NRI Savings notice was not fully reconciled and is not covered. GST or taxes at prevailing rates apply over and above the listed charges.',
    ],
    actions: [
      'Identify the exact account product and read its own schedule before estimating a fee. Current Regular/Senior schedules cover accounts opened or converted from 1 August 2025; legacy Regular and Senior Citizen Regular accounts have separate schedules. Student, minor, salary, BSBDA/PMJDY and special-needs products also have their own documents.',
      'For affected products, track branch cash-deposit count, Cash Recycler deposits and branch cash-withdrawal count and value separately. The three-free-transaction count allowance and ₹1 lakh value allowance are separate tests. If both are exceeded for the same transaction, the schedule applies the higher charge. Add GST or applicable taxes.',
      'If relying on a Wealth/Private programme allowance, check the eligibility route in the exact account schedule. The 15 complimentary cumulative transactions and ₹15 lakh value limits are conditional, not universal.',
      'If you hold a Select Banking Salary, Power Pay or Defence Salary account and plan to request a demand draft, check the 1 December slab: up to ₹1 lakh nil; above ₹1 lakh, ₹2 per ₹1,000 subject to a ₹15,000 maximum.',
      'Keep sufficient funds available before ECS/NACH debit dates. From 1 December, the second and third financially caused returns under the same mandate are ₹550 each, with no more than three recoveries per month for that mandate.',
      'For BSBDA/PMJDY, the checked schedule shows nil cash transaction charges. The visually impaired/incapacitated Special Needs Savings schedule lists nil Home Branch cash charges; its separate Salary Account for Visually Impaired counterpart has revised cash fees. If you hold the distinct Unlearned Special Needs Savings product, follow its own schedule: its branch cash-fee rate rises to ₹4 per ₹1,000 or ₹150, whichever is higher, after the applicable free limits.',
      'If you hold an NRI account or the separate Family Account for Salaried Professionals, consult its own current tariff. This guide does not infer that the domestic account changes apply to those products.',
    ],
    limits: 'Checked 1 December 2026. Original article published 23 November 2026. Effective date: 1 December 2026. The checked issuer documents do not state a separate announcement date. The 25 November recheck added the distinct Unlearned Special Needs Savings schedule, whose cash-charge Annexure 1 is effective 1 December. This guide is limited to the specific domestic account schedules linked below; it is not a blanket statement for every ICICI Bank account. The cash-fee revision concerns branch cash deposits, deposits through Cash Recycler Machines and branch cash withdrawals; it is not a general ATM, UPI or electronic-transfer fee. For the affected standard schedules, three complimentary deposits and three complimentary withdrawals per month and ₹1 lakh monthly value limits for each category remain; the value-based rate changes from ₹3.50 to ₹4 per ₹1,000 or ₹150, whichever is higher, while the count-based fee remains ₹150 per transaction. Student schedule wording describes the value cap as cumulative within each category. Wealth/Private 15-transaction and ₹15-lakh limits apply only when the relevant product criteria are met. DD changes apply only to the checked Select Banking Salary, Power Pay and Defence Salary schedules. BSBDA/PMJDY cash transaction charges remain nil; the visually impaired/incapacitated Special Needs schedule lists nil Home Branch cash charges; the separate Unlearned Special Needs schedule has revised cash fees. The Salary Account for Visually Impaired is a distinct product and is affected. The Family Account for Salaried Professionals schedule checked did not show a 1 December annexure. The separate NRI Savings notice was independently checked on 1 December 2026 and is covered in its own Research Watch guide; this article remains limited to the domestic account schedules listed above. ECS/NACH return fees apply for financial reasons and are capped at three instances per month for the same mandate. GST or applicable taxes are additional.',
  },
{
  slug: 'south-indian-bank-bulk-fd-rates-3-crore-plus-november-2026',
  title: 'South Indian Bank: 3 crore+ resident and NRE bulk FD rates effective 24 November',
  summary: 'The current schedule separates resident and NRE deposits, and callable from non-callable placements. The top listed rate is 7.15% for 366–389-day non-callable deposits; amount bands, senior-interest and early-withdrawal rules matter.',
  category: 'Bank deposits',
  checkedAt: '2026-11-25',
  publishedAt: '2026-11-24',
  eventDate: '2026-11-24',
  dateLabel: 'Bulk-deposit rates effective',
  updateNote: '25 November recheck: the official page still shows the same four resident/NRE callable and non-callable schedules effective 24 November. The 7.15% top rate remains limited to non-callable 366–389-day deposits; no universal or retail-rate inference is made.',
  source: 'https://www.southindianbank.bank.in/quick-links/interest-rates/deposits',
  sourceLabel: 'South Indian Bank: official interest-rate page — bulk term-deposit schedules',
  sourceLocation: 'Sections titled BULK DEPOSIT, NRE BULK DEPOSIT, BULK DEPOSIT NON-CALLABLE and NRE BULK DEPOSIT NON-CALLABLE; all four tables state an effective date of 24-11-2026. The page also shows a separate retail schedule for deposits below ₹3 crore.',
  additionalSources: [
    { url: 'https://www.dicgc.org.in/FAQs', label: 'DICGC official FAQ: deposit-insurance ceiling, aggregation and exclusions' },
  ],
  audience: 'Resident and NRE depositors considering South Indian Bank term deposits of ₹3 crore and above. The bulk tables contain amount bands from ₹3 crore to ₹200 crore and above; smaller deposits use a separate retail schedule.',
  facts: [
    'South Indian Bank’s official interest-rate page lists four bulk-deposit schedules effective 24 November 2026: resident callable, NRE callable, resident non-callable and NRE non-callable. The page does not state a separate announcement date, so none is inferred.',
    'The amount bands run from ₹3 crore to below ₹5 crore, then ₹5–10 crore, ₹10–25 crore, ₹25–50 crore, ₹50–100 crore, ₹100–200 crore and ₹200 crore or more. The resident callable table varies by amount band for short tenors: for ₹3–5 crore, 7–14 days is 5.50%, 15–30 days 5.60%, 31–60 days 5.70% and 61–90 days 5.80%; for ₹25 crore and above, those four rates are 6.30%, 6.45%, 6.55% and 6.75% respectively.',
    'For resident callable bulk deposits, the published rate is 7.00% for 91–180 days and 366–389 days across the listed amount bands. Other tenors have separate rates in the bank’s table.',
    'For NRE callable bulk deposits, the rate is 7.00% for 366–389 days, 6.30% for 390 days and 6.05% for above 390 days to 2 years. The table shows 6.00% for above 2 years to less than 3 years and for 3 years; the listed rates are the same across its amount bands.',
    'For resident and NRE non-callable bulk deposits, the highest listed rate is 7.15% for 366–389 days. The tables show 6.30% for 390 days, 6.05% for above 390 days to 2 years and 6.10% for 3 years. Check the official table for every other tenor.',
    'The bank states that no additional interest is paid to senior citizens on deposits of ₹3 crore and above. Callable bulk deposits carry a 1% premature-closure penalty; non-callable deposits cannot be prematurely withdrawn until maturity.',
    'The bank says rates are subject to change without notice. Its separate retail schedule for deposits below ₹3 crore is distinct; the bulk rates must not be applied to smaller deposits.',
    'DICGC’s FAQ states a maximum of ₹5 lakh per depositor per bank for principal and interest held in the same right and capacity, and lists deposits received outside India among exclusions. This guide does not assert DICGC coverage for any specific NRE placement.',
  ],
  actions: [
    'If the deposit amount is ₹3 crore or more, identify the exact amount band, resident/NRE category, tenor and callable/non-callable option before comparing the bank’s quoted rate.',
    'For callable deposits, include the bank’s 1% premature-closure penalty in any liquidity comparison. For non-callable deposits, the bank states that premature withdrawal is not allowed until maturity.',
    'Do not assume a senior-citizen rate add-on: the bulk schedule expressly says no additional interest for senior citizens on deposits of ₹3 crore and above.',
    'Confirm the live rate and every condition in a written bank quote on the booking date because the bank says the published rates may change without notice.',
    'Before relying on deposit insurance, read the DICGC FAQ and confirm eligibility for the exact deposit type with the bank/DICGC. This guide does not assume that an NRE placement is covered.',
  ],
  limits: 'Checked 25 November 2026. The official page states that the four bulk tables are effective 24 November 2026 but does not state a separate announcement date. This update applies only to deposits of ₹3 crore and above, not the separate retail schedule for smaller deposits. The top listed 7.15% rate is specifically for non-callable 366–389-day placements; it is not a universal rate. Resident and NRE tables differ, and resident callable short-tenor rates vary by amount band. The bank states that senior citizens receive no additional interest at this deposit size. Callable premature closure carries a 1% penalty; non-callable deposits cannot be withdrawn early. Rates may change without notice. No previous-rate comparison is asserted because the current official page provides the current schedule, not a comparable prior table. DICGC eligibility is not asserted for any specific account, particularly NRE deposits; the DICGC FAQ lists deposits received outside India among exclusions.',
},
{
    slug: 'rbi-forex-service-reporting-resident-individuals-november-2026',
    title: 'RBI clarifies foreign-service reporting rules for resident individuals and businesses',
    summary: 'RBI says a FEMA-resident individual does not need a separate Export Declaration Form for service exports when the required payment details are given to the authorised dealer bank. The ₹10 lakh threshold applies differently to non-individual exporters and service importers; normal bank checks remain.',
    category: 'Banking', checkedAt: '2026-11-21', publishedAt: '2026-11-21', announcementDate: '2026-11-20', eventDate: '2026-10-01', dateLabel: 'New Trade Regulations effective', statusLabel: 'Clarification checked',
    source: 'https://rbi.org.in/scripts/FAQDisplay.aspx?Id=181',
    sourceLabel: 'RBI: FAQs on Foreign Exchange Management (Export and Import of Goods and Services) Regulations, 2026',
    sourceLocation: 'FAQ dated 20 November 2026: Q1–Q2 (scope and pre-1 October transactions), Q3–Q4 and Q12 (service-export EDF and inward remittance), Q7 and Q9 (filing timelines), Q14–Q16 (service-import information and E/IDPMS reporting), Q17 (bank policy/SOP).',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13750&Mode=0', label: 'RBI: Second Amendment Regulations dated 2 November 2026, effective 1 October 2026' },
      { url: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13277&Mode=0', label: 'RBI: consolidated Foreign Exchange Management (Export and Import of Goods and Services) Regulations, 2026, amended through 2 November' },
    ],
    audience: 'FEMA-resident natural persons receiving overseas payments for services or paying overseas providers for services, and non-individual service exporters or importers whose individual inward remittance or invoice/contract value is near ₹10 lakh. This update concerns services and software, not a general relaxation for goods trade.',
    facts: [
      'RBI published the clarifying FAQ on 20 November 2026. The underlying Foreign Exchange Management (Export and Import of Goods and Services) Regulations were notified on 13 January 2026 and became effective on 1 October 2026. The Second Amendment is dated 2 November 2026 but expressly takes effect from 1 October 2026. Transactions undertaken before 1 October continue under the framework that applied when they began, even if completion or payment occurs later.',
      'The amended Regulations define a “resident individual” as a person resident in India who is a natural person. Under FAQ Q3 and Regulation 3(2)(a), a resident individual exporting services is deemed to have submitted the Export Declaration Form (EDF) when the required service-payment information is provided to the authorised dealer (AD) bank for crediting the inward remittance. A separate EDF is not required for that resident-individual service export.',
      'For service exporters other than resident individuals, each inward remittance of up to ₹10 lakh (or equivalent foreign currency) is treated as an EDF submission when the required details are given to the AD. Where a single inward remittance exceeds ₹10 lakh, the non-individual exporter must file the EDF before the inward remittance is credited. For such above-threshold cases, RBI says software-export EDFs are due within 30 days from the end of the invoice month; for other services, within 30 days from the end of the invoice month or on/before receipt of payment. For an advance receipt, the FAQ specifies 30 days from the end of the month in which the invoice is raised.',
      'For service imports, RBI says the existing information supplied to the AD for an outward remittance continues to suffice for resident individuals and for non-individual importers whose invoice or contract value is up to ₹10 lakh. Under amended Regulation 18(1)(d), the AD’s IDPMS entry for service-import details is specifically for an importer other than a resident individual where the invoice or contract value exceeds ₹10 lakh; the bank must enter the details within five working days of receiving them.',
      'The simplification does not remove normal bank checks. Regulation 4(2) requires the AD to satisfy itself about the genuineness of the transaction before crediting or debiting the customer’s account. RBI FAQ Q15 also confirms that ADs continue to report inward and outward remittance details in E/IDPMS for service exports and imports, including resident individuals and non-individuals within the specified threshold.',
      'For software exports by non-individuals based in the Domestic Tariff Area, the SOFTEX form was discontinued from 1 October 2026; the EDF is filed with an AD or Software Technology Parks of India (STPI). For exporters operating from a Special Economic Zone, the EDF may be filed with the SEZ Development Commissioner.',
      'Under Regulation 19(4), AD banks must publish their trade-related policy and the main features of their standard operating procedure on their websites. RBI says these should describe the documents, timelines, charges, approvals and grievance/appeal process for trade transactions.',
    ],
    actions: [
      'If you are a FEMA-resident natural person receiving payment for services supplied overseas, give your AD bank the service and payment details it requests for inward-remittance credit and keep the bank acknowledgement. RBI says a separate EDF is not required for a resident individual’s service export.',
      'If you are paying an overseas provider for services, continue to provide the transaction information and supporting material your AD bank requests before the outward remittance. The FAQ does not remove the bank’s genuineness checks or other applicable requirements.',
      'If the exporter or importer is a company or another non-individual, check the correct threshold basis: each inward remittance for service exports, and the invoice or contract value for service imports. Ask the AD bank whether an EDF or import-service details are required before the credit or payment.',
      'For non-individual software exports, confirm the EDF filing route with the AD bank or STPI; an SEZ exporter should check the route with the Development Commissioner of the SEZ.',
      'Read the AD bank’s published trade policy and SOP for its document checklist, timelines, charges and grievance route. If the bank’s request appears inconsistent with the RBI FAQ or Regulations, ask for the applicable rule and a written explanation.',
    ],
    limits: 'Checked 21 November 2026. RBI FAQ publication date: 20 November 2026. Second Amendment date: 2 November 2026, with effect from 1 October 2026; the underlying Regulations were notified on 13 January 2026 and also took effect on 1 October. The new framework applies to transactions undertaken on or after 1 October; transactions begun earlier remain under the previous framework even if completed later. The ₹10 lakh test for non-individual service exporters is per inward remittance; for service imports it is the invoice or contract value. This is a services/software reporting clarification, not a tax exemption, general LRS change, waiver of bank KYC or genuineness checks, or blanket relaxation for goods trade. The RBI FAQ is general guidance; FEMA, the Regulations, Directions and permissions prevail if inconsistent. Banks may still request transaction-specific information under their published policies.',
  },
  {
    slug: 'rbi-fusion-finance-penalty-internal-ombudsman-november-2026',
    title: 'RBI penalises Fusion Finance ₹7.5 lakh over KYC and complaint-escalation failures',
    summary: 'RBI says Fusion Finance failed to obtain specified KYC documents while establishing account-based relationships and to escalate partly or wholly rejected complaints to its Internal Ombudsman. The penalty does not decide individual loan validity or award customer relief.',
    category: 'Banking', checkedAt: '2026-11-20', publishedAt: '2026-11-20', announcementDate: '2026-11-20', eventDate: '2026-11-17', dateLabel: 'RBI penalty order dated', statusLabel: 'Clarification checked',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64015',
    sourceLabel: 'RBI: monetary penalty on Fusion Finance Limited',
    sourceLocation: 'Press Release 2026-2027/1537, dated 20 November 2026; order dated 17 November; sustained KYC and Internal Ombudsman findings and express limitation on customer transactions and agreements.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/ScriptS/BS_ViewMasDirections.aspx?id=13274', label: 'RBI: Non-Banking Financial Companies – Internal Ombudsman Directions, 2026 (issued 14 January 2026)' },
      { url: 'https://fusionfin.com/customer-grievance/', label: 'Fusion Finance: current official customer-grievance channels' },
      { url: 'https://cms.rbi.org.in', label: 'RBI Complaint Management System (CMS), for complaints covered by the RBI Integrated Ombudsman Scheme' },
    ],
    audience: 'Fusion Finance customers, particularly microfinance and MSME borrowers whose complaints have been partly resolved or wholly rejected, and customers entering a new account-based relationship.',
    facts: [
      'RBI’s press release dated 20 November 2026 reports an order dated 17 November 2026 imposing a ₹7.50 lakh monetary penalty on Fusion Finance Limited for non-compliance with RBI directions on Know Your Customer (KYC) and Internal Ombudsman requirements. The statutory inspection referred to the company’s financial position as at 31 March 2026.',
      'The KYC finding was that the company failed to obtain PAN, an equivalent electronic document or Form 60 from customers while establishing an account-based relationship. RBI does not identify the affected accounts or disclose how many customers were involved.',
      'The complaint-handling finding was that the company failed to escalate partly or wholly rejected complaints to the Internal Ombudsman for a final decision within the prescribed time.',
      'RBI’s Non-Banking Financial Companies – Internal Ombudsman Directions, 2026 were issued on 14 January 2026 and came into force immediately, except clauses 7(2), 14(2) and 14(4), which were to be complied with by 30 June 2026. Under clause 14, complaints that are partly resolved or wholly rejected by the NBFC’s internal grievance process must be auto-escalated to the Internal Ombudsman for review. For other complaints, the escalation must occur within 20 days of receipt; where RBI, NPCI or card-network rules prescribe a resolution timeline, the NBFC must allow the Internal Ombudsman at least 10 days for review so the final decision can meet the applicable timeline.',
      'The Directions require the NBFC to communicate a final decision within 30 days of receipt of the complaint, subject to the specific timelines that apply to regulated complaint categories. If a complaint remains partly resolved or wholly rejected after Internal Ombudsman review, the NBFC must advise the customer about the RBI Ombudsman option where the complaint is covered by the RBI Integrated Ombudsman Scheme and provide the RBI Complaint Management System URL.',
      'The Internal Ombudsman is not a direct customer complaint channel. The office reviews complaints already examined by the NBFC and partly resolved or wholly rejected by it; customers should use the NBFC’s published grievance channels rather than attempting to contact the Internal Ombudsman directly.',
      'Fusion Finance’s current customer-grievance page lists customercare@fusionfin.com. The page displays inconsistent toll-free number renderings, so this guide links to the official page instead of reproducing a phone number.',
      'RBI expressly says the penalty is based on regulatory-compliance deficiencies and is not intended to pronounce upon the validity of any transaction or agreement entered into with customers. The release does not grant automatic compensation, refund, loan cancellation, reversal of dues or reopening of an individual complaint.',
    ],
    actions: [
      'If a Fusion Finance complaint has been partly resolved or wholly rejected, use the company’s official customer-grievance page and keep a dated copy of the complaint, acknowledgement/reference, documents submitted and written response. Ask the company in writing for the status of the required Internal Ombudsman review; do not send a direct complaint to the Internal Ombudsman.',
      'For ordinary complaints, RBI’s 2026 Directions specify auto-escalation to the Internal Ombudsman within 20 days of receipt. Where RBI, NPCI or card-network timelines apply, the NBFC must allow the Internal Ombudsman at least 10 days to review before the final response. The final decision must be communicated within 30 days of receipt, subject to the applicable specific timeline.',
      'If a complaint remains partly resolved or wholly rejected after Internal Ombudsman review, read the final response for the RBI Ombudsman option. Use the RBI CMS portal only if the complaint is covered by the RBI Integrated Ombudsman Scheme; coverage and outcome are not guaranteed.',
      'If Fusion asks you to complete KYC, submit the requested PAN or Form 60 only through a verified official company channel and retain the acknowledgement. RBI’s press release does not direct all existing customers to re-submit KYC solely because of this penalty.',
      'Do not treat the penalty as a change to your loan agreement or as an automatic right to a refund, compensation, loan cancellation or reversal of dues.',
    ],
    limits: 'Checked 20 November 2026. RBI announcement date: 20 November 2026; penalty order date: 17 November 2026; inspection reference date: 31 March 2026. No separate customer-level effective date is stated for the penalty. RBI does not quantify affected accounts/customers and expressly says the order does not pronounce upon the validity of customer transactions or agreements. It does not itself award compensation, refund, loan cancellation, reversal of dues or reopening of individual complaints, and it does not direct every existing customer to re-submit KYC. The 2026 NBFC Internal Ombudsman Directions are subject to their applicability criteria and clause 14(5) exclusions, including specified matters pending or decided before judicial/quasi-judicial fora and credit-information disputes with a separate statutory remedy. The Internal Ombudsman is not a direct customer complaint channel. RBI Ombudsman access is subject to coverage under the Integrated Ombudsman Scheme. No lending rate, fee, repayment rule or product term is changed. No card-ranking formula or financial record is changed.',
  },
  {
    slug: 'hdfc-flipkart-wholesale-card-phaseout-cashback-december-2026',
    title: 'Flipkart Wholesale HDFC card: migration underway; cashback ends on 1 December',
    summary: 'HDFC is migrating existing Flipkart Wholesale cardholders. Spends on the old card earn no cashback from 1 December; HDFC says eligible November cashback will be credited in the first week of December.',
    category: 'Credit cards', checkedAt: '2026-12-01', publishedAt: '2026-11-20', eventDate: '2026-12-01', dateLabel: 'Cashback stops on card spends',
    updateNote: '1 December 2026 recheck: HDFC’s current product page still states that the card is being phased out and existing customers are being migrated. It repeats that spends from 1 December earn no cashback and eligible November cashback will be credited in the first week of December. The page still displays legacy cashback benefit bullets below the Important Information notice; the explicit dated cutoff is the current rule for spends from 1 December. The public notice does not identify each replacement variant or individual migration date.',
    source: 'https://www.hdfc.bank.in/business-credit-cards/flipkart-wholesale-credit-card',
    sourceLabel: 'HDFC Bank: Flipkart Wholesale Credit Card — migration and cashback notice',
    sourceLocation: 'Important Information block, rechecked 1 December 2026: phase-out and migration statement, customer communication date of 31 October, 1 December cashback cutoff and first-week-of-December credit timing; legacy benefit bullets remain lower on the same page.',
    audience: 'Existing holders of the Flipkart Wholesale HDFC Bank Credit Card. HDFC lists this as a business credit-card product for Flipkart Wholesale / Best Price members.',
    facts: [
      'HDFC Bank says the Flipkart Wholesale HDFC Bank Credit Card is being phased out and that it is in the process of migrating all existing customers to another HDFC Bank Credit Card.',
      'HDFC says migration communications were sent to existing customers on 31 October 2026 and directs them to check their SMS or email for individual details. The public page does not state a separate public announcement date or an individual migration schedule.',
      'Effective 1 December 2026, spends on the Flipkart Wholesale HDFC Bank Credit Card will not earn cashback.',
      'HDFC says eligible cashback for spends made in November 2026 will be credited to the account in the first week of December 2026.',
      'The same product page continues to display the card’s legacy cashback-benefit bullets below the Important Information block. The bank’s explicit 1 December notice is the relevant cutoff for future spends; the older benefit bullets should not be read as continuing beyond that date.'
    ],
    actions: [
      'If you hold this card, check the SMS/email HDFC says it sent on 31 October 2026 for your replacement-card details and individual migration timeline. Confirm through an authenticated HDFC channel.',
      'Treat spends dated 1 December 2026 or later on the old Flipkart Wholesale card as non-earning; HDFC explicitly says those spends will not earn cashback.',
      'Check eligible November cashback during the first week of December, as HDFC states. If the credit is not visible after that stated window, compare the statement and ask the issuer about the specific transactions; no blanket refund or claim process is inferred.',
      'When HDFC provides replacement-card details, review that card’s own fees, rewards, limits and exclusions. Check recurring card-on-file payments and card controls; the public notice does not say existing mandates or controls transfer automatically.'
    ],
    limits: 'Checked 1 December 2026. HDFC’s current product page states that existing cardholders are being migrated to another HDFC Bank credit card, migration communications were sent on 31 October 2026, spends from 1 December earn no cashback, and eligible November cashback is due in the first week of December. No separate public announcement date is stated. The page still displays legacy cashback-benefit bullets below the Important Information notice; this guide follows the explicit dated cutoff. The public notice does not identify each replacement variant, individual migration date, choice/consent process, replacement-card fees or rewards, credit-limit treatment, or transfer of recurring mandates. It does not clarify transactions made before 1 December but posted later, reversals, individual exclusions or a separate cashback-claim process. No automatic migration detail, refund eligibility or replacement-card benefit is inferred. No card-ranking formula is changed.'
  },
  {
    slug: 'npci-upi-p2m-dispute-routing-december-2026',
    title: 'UPI merchant disputes: NPCI changes bank routing from 23 December; timelines stay unchanged',
    summary: 'NPCI’s revised routing for most applicable UPI person-to-merchant disputes is now effective in URCS, UDIR and MyUPI from 23 December. Listed exceptions remain with the beneficiary bank; existing resolution timelines and customer compensation are unchanged.',
    category: 'Banking', checkedAt: '2026-12-23', publishedAt: '2026-11-20', updateNote: 'Rechecked on 23 December 2026: NPCI’s scheduled implementation date has arrived. The notice states that the revised routing applies in URCS from today and is also implemented in UDIR and MyUPI.', announcementDate: '2026-11-04', eventDate: '2026-12-23', dateLabel: 'Revised UPI dispute routing implemented',
    source: 'https://www.npci.org.in/uploads/UPI_URCS_OC_241_Revision_of_dispute_routing_logic_for_UPI_P2_M_transactions_in_URCS_1c6c076393.pdf',
    sourceLabel: 'NPCI: UPI Operating Circular 241/2026–27 — revision of dispute routing for UPI P2M transactions',
    sourceLocation: 'Pages 1–3: revised Payee PSP routing, timed-out transaction categories, unchanged dispute processes and implementation date; Annexures I–II: Payee PSP and beneficiary-bank routing lists.',
    audience: 'People who pay merchants using UPI and may need to raise a person-to-merchant (P2M) transaction dispute. This is a bank-side URCS routing change, not a new UPI refund or complaint entitlement.',
    facts: [
      'NPCI circular UPI/OC No. 241/2026–27 is dated 4 November 2026 and is addressed to UPI members. Its implementation date of 23 December 2026 has now arrived; NPCI’s circular specifies that the revised routing applies in URCS from that date.',
      'For applicable UPI person-to-merchant disputes, the actioning/responding route moves to the Payee PSP bank instead of the Beneficiary Bank, across two-party, three-party and four-party transaction models. The circular also says the revised logic is implemented in UDIR and MyUPI.',
      'The page-1 summary names these timed-out P2M dispute families for beneficiary-bank handling: Deferred Chargeback (reason code 121), Chargeback (reason code 108), Online Refunds, Negative Good Faith Chargeback, Transaction Credit Confirmation (TCC) and Complaint Raise. The detailed annexures then assign actioning and responding banks by dispute type, reason code, transaction model and UDIR applicability; the broad labels are not blanket consumer-level routing rules.',
      'Annexures I and II contain separate Payee PSP and Beneficiary Bank tables. Online/UDIR Refund and Complaint Raise categories appear in both tables with code-specific bank roles, and the Beneficiary Bank annexure also lists TCC, representment, chargeback acceptance, complaint response and specific post-TAT good-faith / negative-chargeback / debit-adjustment entries. The circular is a member-bank routing specification; this guide does not infer which bank will handle an individual customer case from a broad label.',
      'Two further routing exceptions are stated: disputes remain with the beneficiary bank when the Payee PSP field is blank for IFSC-and-account-number-based transactions, or when the Payee PSP entity is NPI (BHIM Services Limited).',
      'NPCI says existing dispute processes, rules, timelines and obligations remain unchanged, including RBI-prescribed turnaround times, customer compensation and dispute-resolution timelines. The circular does not announce a new consumer refund process, refund eligibility rule or compensation amount.',
      'Disputes and adjustments raised before 23 December 2026 remain unaffected and continue under the existing routing lifecycle.',
    ],
    actions: [
      'No change to your UPI app or bank complaint channel is announced in this circular. If a merchant-payment dispute arises, continue following the existing complaint instructions shown by your bank or UPI app; do not contact a different bank solely because the internal routing changes.',
      'Keep the UPI transaction ID, date, amount, merchant details and any existing complaint reference so the bank or app can identify the transaction.',
      'If you raised a dispute or adjustment before 23 December 2026, NPCI says the existing routing remains applicable. The circular does not ask customers to re-file earlier disputes.',
      'Do not treat this as a promise that a merchant payment will be refunded. The circular changes member-bank dispute routing; it does not change refund eligibility or customer-facing timelines.',
    ],
    limits: 'Checked 23 December 2026. NPCI issued the circular on 4 November and its stated implementation date of 23 December 2026 has now arrived. The revised routing is effective from 23 December in URCS, UDIR and MyUPI. Scope is UPI person-to-merchant (P2M) disputes in URCS, not person-to-person transfers. Timed-out dispute categories listed in the circular, blank Payee PSP field for IFSC/account-number transactions, and NPI (BHIM Services Limited) Payee PSP cases remain routed to the beneficiary bank. Disputes and adjustments raised before the effective date are unaffected. NPCI expressly says existing processes, RBI TATs, customer compensation and dispute-resolution timelines remain unchanged. The circular is addressed to UPI members and describes back-office routing. Page 1 gives high-level timed-out dispute families, while Annexures I and II provide code-by-code Payee PSP and Beneficiary Bank tables; Online/UDIR Refund and Complaint Raise entries appear in both annexures with different bank roles and UDIR applicability. The guide does not infer the route for an individual case from a broad dispute label. It does not establish a new consumer complaint channel, refund eligibility, refund process or additional compensation. No such entitlement is inferred.',
  },
  {
    slug: 'axis-select-district-movie-offer-spend-condition-november-2026',
    title: 'Axis Select: District movie offer requires ₹25,000 eligible spend from 1 November',
    summary: 'Axis says the Select card’s District offer now requires ₹25,000 in eligible spend in the preceding three calendar months; the offer remains capped at ₹250 off twice monthly.',
    category: 'Credit cards', checkedAt: '2026-11-20', publishedAt: '2026-11-20', eventDate: '2026-11-01', dateLabel: 'Minimum eligible spend condition effective',
    source: 'https://cug.axisbank.com/cards/credit-card/axis-bank-select-credit-card',
    sourceLabel: 'Axis Bank: Select Credit Card official product page',
    sourceLocation: 'Buy one get one offer on movie tickets; explicit 1 November 2026 effective-date line and ₹25,000 preceding-three-calendar-month spend condition',
    additionalSources: [
      { url: 'https://cug.axisbank.com/cards/credit-card/privilege-credit-card-with-unlimited-benefits', label: 'Axis Bank Privilege Credit Card official page: separate once-monthly District offer and ₹25,000 prior-three-calendar-month spend condition; no separate effective date stated on the page' },
      { url: 'https://cug.axisbank.com/cards/credit-card/privilege-easy-credit-card', label: 'Axis Bank Privilege Easy Credit Card official page: separate once-monthly District offer and ₹25,000 prior-three-calendar-month spend condition; no separate effective date stated on the page' },
    ],
    audience: 'Existing Axis Bank Select Credit Card holders who use the District app movie-ticket offer.',
    facts: [
      'Axis Bank’s Select card page says that from 1 November 2026 access to the District movie offer is subject to minimum eligible spend of ₹25,000 in the preceding three calendar months.',
      'The Select offer is a 100% discount on the second movie ticket, up to ₹250 off, twice per month, using the code AXISSELECT. The discount is capped; it is not a guaranteed ₹250 saving on every booking.',
      'Axis Bank’s separate Privilege and Privilege Easy product pages also show a ₹25,000 spend condition in the previous three calendar months, but each page lists the offer as once per month and does not state the same 1 November effective date. Those product-specific terms are not treated as part of the dated Select notice.',
      'The Select page does not define which transaction categories count as eligible spend or state a new-card exception. Do not assume every card transaction qualifies or that newly issued cards are exempt.',
    ],
    actions: [
      'Before booking, check the eligible spend total for the preceding three calendar months on the Select card and confirm the offer is available in the District app. Use AXISSELECT only where the issuer’s offer terms show it applies.',
      'If the card is newly issued, replaced or recently upgraded, or if a transaction category is unclear, ask Axis which transactions count and whether any transition exception applies; the product page does not specify one.',
      'If holding Privilege or Privilege Easy instead, check that product’s own page and offer frequency. Do not apply the Select twice-monthly cap to those variants.',
    ],
    limits: 'Checked 20 November 2026. The Select product page gives 1 November 2026 as the effective date but does not separately state an announcement date. This dated statement is specific to Axis Select. Privilege and Privilege Easy product pages separately display the ₹25,000/three-calendar-month condition but do not state the same effective date and list a once-monthly offer. Axis does not define eligible-spend categories or new-card transition treatment on the pages checked. No before/after spend threshold is asserted and no card-ranking formula is changed.',
  },
  {
    slug: 'jana-small-finance-bank-retail-fd-rd-rates-november-2026',
    title: 'Jana Small Finance Bank FD and RD rates: 8.00% general and 8.30% resident seniors',
    summary: 'The 6 November schedules cover retail FDs below ₹3 crore and recurring deposits. Senior rates apply only to resident Indians aged 60 or above; NRE deposits have a one-year minimum.',
    category: 'Bank deposits', checkedAt: '2026-11-20', publishedAt: '2026-11-20', announcementDate: '2026-11-06', eventDate: '2026-11-06', dateLabel: 'Retail FD and RD rates effective',
    updateNote: '20 November: the current Jana rate page and the 6 November FD and RD notices agree on the retail rate rows. The separate RD product page sets a six-month minimum, so the shorter RD bands shown in the rate table are not presented as bookable. The rate page also lists separate FD Plus and bulk schedules as effective 20 November, but their linked PDFs still show 8 April and 15 July dates respectively; those separate products are held out pending matching current notices.',
    source: 'https://www.jana.bank.in/interest-rates/',
    sourceLabel: 'Jana Small Finance Bank: current interest-rate page',
    sourceLocation: 'Retail Fixed Deposits for Domestic/NRO/NRE Customers and Recurring Deposit tables, both marked effective 6 November 2026; related product-specific eligibility and premature-withdrawal notes.',
    additionalSources: [
      { url: 'https://www.jana.bank.in/images/Notice/Interest-Rate-for-Domestic-NRE-NRO-Retail-Fixed-Deposits.pdf', label: 'Jana Small Finance Bank notice dated 6 November 2026: revised domestic/NRO/NRE retail FD rates' },
      { url: 'https://www.jana.bank.in/images/Notice/Notice-Revision-in-Interest-Rates-Recurring-Deposits.pdf', label: 'Jana Small Finance Bank notice dated 6 November 2026: revised recurring-deposit rates' },
      { url: 'https://www.jana.bank.in/deposits/recurring-deposit/', label: 'Jana Small Finance Bank Recurring Deposit product page: six-month minimum tenure and instalment terms' },
      { url: 'https://www.jana.bank.in/images/policies/deposits-and-deposit-interest-policy.pdf', label: 'Jana Small Finance Bank Deposits and Deposit Interest Rate Policy: premature-withdrawal, interest calculation and payout rules' },
      { url: 'https://www.jana.bank.in/images/Notice/Revision-in-premature-withdrawal-penal-rate.pdf', label: 'Jana Small Finance Bank notice dated 2 October 2024: 1% premature-withdrawal penalty for retail domestic/NRO/NRE FDs and RDs; Liquid Plus exception' },
    ],
    audience: 'People comparing or booking Jana Small Finance Bank retail fixed deposits or recurring deposits. The FD table covers domestic/NRO/NRE deposits below ₹3 crore; the senior-citizen column is limited to resident Indian senior citizens.',
    facts: [
      'Jana’s current rate page and its notice dated 6 November 2026 show the same retail FD schedule effective from 6 November. For deposits below ₹3 crore, general / eligible resident-senior rates are: 7–14 days 3.50% / 3.50%; 15–60 days 4.25% / 4.25%; 61–90 days 4.75% / 4.75%; 91–120 days 5.00% / 5.00%; 121–180 days 6.00% / 6.00%; 181–270 days 7.30% / 7.80%; 271 days–1 year 7.00% / 7.50%; over 1–2 years 7.30% / 7.80%; over 2–under 3 years 7.65% / 8.15%; 3 years 8.00% / 8.30%; over 3–5 years 7.77% / 8.00%; over 5–10 years 6.50% / 7.00%.',
      'The senior-citizen rates apply only to resident Indian customers aged 60 or above. Jana says there is no senior premium for retail tenures from 7 days to 180 days; the higher senior rates begin at 181 days. The senior column does not apply to NRE/NRO deposits.',
      'NRE fixed deposits have a minimum tenure of one year. Jana says no interest is payable if an NRE deposit is liquidated before completing one year. Interest earned on NRO fixed deposits is taxable under applicable income-tax provisions.',
      'For a premature retail FD closure, Jana says the applicable rate is the lower of the contracted rate or the rate for the period actually maintained, less a 1% premature-withdrawal penalty. No interest is payable if the FD is withdrawn within 7 days. Tax Saver FD has a 5-year lock-in, a ₹1.5 lakh maximum and no senior-citizen preferential rate.',
      'The current RD table is marked effective from 6 November 2026. Jana’s separate RD product page sets a 6-month minimum, so the shorter 1–6 month bands also shown in the rate table are not presented as available. At the 6-month minimum, the general / senior rate is 6.00% / 6.00%; over 6–9 months 7.30% / 7.80%; over 9–12 months 7.00% / 7.50%; over 12–24 months 7.30% / 7.80%; over 24–35 months 7.65% / 8.15%; 36 months 8.00% / 8.30%; over 36–60 months 7.77% / 8.00%; over 60–120 months 6.50% / 7.00%.',
      'Jana lists a minimum RD tenure of 6 months and a minimum monthly instalment of ₹100, in multiples of ₹100. A 5-day grace period applies to late instalments; a 1.5% instalment penalty is listed for delayed or missed payments, and the bank reserves the right to close an RD after five consecutive missed instalments.',
      'For premature RD withdrawal, the bank lists a 1% penalty and says no interest is payable if the RD is withdrawn within 30 days. Jana says no senior premium applies from 30 days to 6 months; the additional senior rate of up to 0.50% applies only to tenures above 6 months. The 6-month minimum itself has no senior premium.',
      'The page also labels FD Plus and bulk-deposit schedules as effective from 20 November 2026, but the linked FD Plus PDF itself is dated 8 April 2026 and the linked bulk-deposit PDF is dated 15 July 2026. Those separate schedules are not included here because the dates do not reconcile.',
    ],
    actions: [
      'Match the exact FD tenure and depositor category to the retail table, then recheck the rate on the booking/value date. Jana says rates may change without prior notice.',
      'Use the senior column only if the depositor is a resident Indian aged 60 or above. Do not apply the resident-senior premium to NRE/NRO deposits or to retail FD tenures of 180 days or less.',
      'For an NRE FD, account for the one-year minimum and the no-interest rule for liquidation before one year. For an NRO FD, check the applicable tax treatment before comparing post-tax returns.',
      'Before closing an FD early, ask the bank for the applicable rate for the period actually maintained and the 1% penalty. Tax Saver FD has a five-year lock-in; no early-withdrawal assumption is made for it.',
      'For an RD, use the six-month minimum and do not assume the shorter 1–6 month rate-table bands can be booked; Jana’s RD product page says the minimum is six months. Check the ₹100 instalment multiples and five-day grace period. Five consecutive missed instalments may lead the bank to close the RD.',
      'Do not rely on the separate FD Plus or bulk rates shown as 20 November-effective until the linked official notice dates and the live page reconcile; confirm those products with the bank before booking.',
    ],
    limits: 'Checked 20 November 2026. The FD and RD notices are dated 6 November and match the current rate page, which marks both retail schedules effective 6 November. The retail FD table applies to deposits below ₹3 crore; senior rates are only for resident Indian customers aged 60 or above and are not an NRE/NRO benefit. NRE premature liquidation before one year earns no interest; retail FD early closure carries a 1% penalty and no interest is payable within 7 days. The RD rate table displays sub-six-month bands, but the separate RD product page and terms state a six-month minimum; only the six-month point and longer terms are described as available. RD early closure carries a 1% penalty and no interest is payable within 30 days. The page’s separate FD Plus and bulk sections say 20 November, but their linked PDFs show 8 April and 15 July respectively; those schedules remain on HOLD and are not represented. Rates can change without prior notice. This is not a cross-bank comparison or a post-tax return estimate.',
  },
  {
    slug: 'sbi-card-google-pay-flex-pay-in-emi-rates-november-2026',
    title: 'Google Pay Flex SBI: Pay in EMI rates vary by bureau-score band; eligible fee waiver',
    summary: 'Only selected primary Google Pay Flex SBI cardholders are covered. From 12 November, published rate bands range from 10.25%–25.00% p.a.; eligible 18/24/36-month requests get a promotional processing-fee waiver.',
    category: 'Credit cards', checkedAt: '2026-11-19', publishedAt: '2026-11-19', eventDate: '2026-11-12', dateLabel: 'Pay in EMI rates and promotional fee offer effective',
    updateNote: '19 November: added the current issuer terms for this Google Pay Flex SBI-only Pay in EMI facility. The issuer states a 12 November effective date but does not separately state an announcement date.',
    source: 'https://www.sbicard.com/en/pay-in-emi-tnc.page', sourceLabel: 'SBI Card: Pay in EMI terms for Google Pay Flex SBI cardholders', sourceLocation: 'Pay in EMI Terms & Conditions, clauses 1–3 (eligibility and eligible transactions), 6–8 (minimum and tenures), 11–13 (rate bands and processing-fee offer), 15–20 (EMI billing and payment obligations), and 31 (applicable GST).',
    additionalSources: [{ url: 'https://www.sbicard.com/en/most-important-terms-and-conditions.page', label: 'SBI Card: current cardholder MITC for Minimum Amount Due and standard charges' }],
    audience: 'Selected eligible Indian-resident primary holders of a valid Google Pay Flex SBI Credit Card using the Google Pay app. This is not a facility for every SBI Cardholder.',
    facts: [
      'SBI Card limits this Pay in EMI offer to selected Indian-resident customers with a valid and subsisting primary Google Pay Flex SBI Credit Card. The facility is available only through the Google Pay app; delinquent or otherwise ineligible customers and add-on cardholders are excluded.',
      'Only eligible retail transactions from the latest bill can be converted. The minimum booking amount is ₹2,500, and the request window runs from bill generation until the upcoming payment due date. Previous-cycle transactions, cash, ongoing EMIs, excluded merchant categories, interest, fees, charges, GST and other card charges are excluded.',
      'From 12 November 2026, the issuer lists annual interest-rate bands by bureau score: 700 or below, 19.25%–25.00%; 701–780, 16.00%–21.50%; above 780, 10.25%–16.00%. These are ranges, not a guaranteed rate for every customer. SBI Card says the offer uses the bureau score at launch and that rates and charges may change.',
      'A promotional processing-fee waiver applies to eligible Pay in EMI service requests raised from 12 November 2026 for 18-, 24- and 36-month tenures. The 36-month option requires a booking amount of at least ₹30,000. For other tenures, the listed processing fee is 1% of the booking amount or ₹2,000, whichever is lower.',
      'The waiver is not an interest-free offer. SBI Card says interest is charged on a reducing balance and the monthly EMI forms part of the Minimum Amount Due. The remaining statement amount must still be paid; unpaid dues can attract late-payment fees and standard finance charges under the cardholder MITC. Applicable taxes are separate.',
    ],
    actions: [
      'If this offer appears for your eligible primary card in Google Pay, check the personalized annual rate, tenure, processing fee, GST and total repayment shown before confirming. Do not assume the lowest rate in a score band is your offered rate.',
      'Check that the purchase is an eligible retail transaction in the latest bill, is at least ₹2,500 and is still within the bill-generation-to-payment-due-date window. Earlier-cycle transactions, cash, ongoing EMIs and excluded charges are not eligible.',
      'For an 18-, 24- or 36-month request, confirm that the service request is raised on or after 12 November and that the processing-fee waiver is shown at booking. For 36 months, confirm the booking amount is at least ₹30,000.',
      'Continue paying the remaining statement amount and each EMI by its due date. Compare the total interest and taxes with paying the purchase in full; a processing-fee waiver does not remove interest.',
    ],
    limits: 'Checked: 19 November 2026. SBI Card states that the rate bands and promotional processing-fee waiver take effect from 12 November 2026; the page does not separately state an announcement date. This offer is limited to selected eligible Indian-resident primary Google Pay Flex SBI Credit Cardholders using Google Pay, not all SBI cards or all Flexipay bookings. The rate bands are ranges and the issuer may revise rates and charges. The fee waiver is promotional and limited to eligible 18-, 24- and 36-month requests; the 36-month option has a ₹30,000 minimum booking amount. No card-ranking formula or normalized card valuation is changed.',
  },
  {
    slug: 'sgb-2020-21-series-ii-premature-redemption-price-november-2026',
    title: 'SGB 2020–21 Series II: ₹13,345 per unit for 19 November premature redemption',
    summary: 'RBI announced the price on 18 November. The request window for this tranche closed on 9 November.',
    category: 'Markets', checkedAt: '2026-11-19', publishedAt: '2026-11-19', announcementDate: '2026-11-18', eventDate: '2026-11-19', dateLabel: 'Premature redemption date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63996',
    sourceLabel: 'RBI: 18 November premature redemption price notice',
    sourceLocation: 'Press Release 2026–2027/1518, paragraphs 1–2',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416', label: 'RBI: October 2026–March 2027 SGB redemption calendar, row 12' },
      { url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11864&Mode=0', label: 'RBI: SGB 2020–21 Series II issuance schedule, 13 April 2020' },
    ],
    audience: 'Holders of SGB 2020–21 Series II, issued on 19 May 2020, who submitted a premature-redemption request for 19 November 2026.',
    facts: [
      'RBI announced on 18 November 2026 that the premature-redemption price for SGB 2020–21 Series II due on 19 November 2026 is ₹13,345 per unit.',
      'The price is based on the simple average of IBJA-published closing prices for 999-purity gold on 16, 17 and 18 November 2026. It is specific to this tranche, not a quote for other SGB series.',
      'RBI’s 21 August 2026 calendar identifies this tranche as issued on 19 May 2020 and lists the request window as 19 October–9 November 2026. That window has closed.',
      'The price notice says premature redemption may be permitted after the fifth year from issue on an interest-payment date. It does not announce a fresh request window.',
    ],
    actions: [
      'If you submitted a request during 19 October–9 November, match the series and issue date on your holding record, then compare the accepted unit count and ₹13,345 per-unit amount with the redemption entry from your receiving office, depository/depository participant or RBI Retail Direct account.',
      'If no request was submitted during that window, do not treat the 18 November price notice as reopening it; check RBI’s current calendar and your servicing institution for a later eligible date.',
      'Keep the request acknowledgement and holding statement if the unit count or per-unit amount differs.',
    ],
    limits: 'Checked: 19 November 2026. Announcement date: 18 November 2026. Premature-redemption date: 19 November 2026. RBI’s calendar lists the request window as 19 October–9 November, now closed. The price notice does not confirm any individual request, accepted unit count, payment-credit date or tax outcome. ₹13,345 applies only to SGB 2020–21 Series II; it is not a quote for other tranches, a reopened application window or a recommendation to redeem.',
  },
  {
    slug: 'sebi-direct-plan-default-amc-digital-platforms-november-2026',
    title: 'SEBI Chairman says Direct Plans become default on AMC digital platforms from 1 November',
    summary: 'A 28 October SEBI speech states that Direct Plans would be the default on AMC digital platforms from 1 November, with higher-expense disclosure for investors choosing Regular Plans. App-by-app implementation is not independently verified.',
    category: 'Mutual funds', checkedAt: '2027-01-02', publishedAt: '2026-11-19', announcementDate: '2026-10-28', eventDate: '2026-11-01', dateLabel: 'Stated effective date',
    statusLabel: 'Implementation date unconfirmed',
    updateNote: '2 January 2027: rechecked the official SEBI Chairman speech and the 20 March 2026 Master Circular. No AMC-by-AMC implementation notice or operational direction was located. The statement remains attributed to the Chairman’s speech, not a standalone SEBI circular; app-by-app implementation and any ranking impact remain on HOLD. 19 November: the official speech PDF and current Master Circular were first read; implementation details remained unverified.',
    source: 'https://www.sebi.gov.in/media-and-notifications/speeches/oct-2026/address-by-chairman-at-ndtv-profit-ignite_105475.html',
    sourceLabel: 'SEBI: Address by Chairman at NDTV Profit Ignite',
    sourceLocation: 'Speech dated 28 October 2026; page 4, paragraph Third, strengthen governance and investor protection, lines 117–119.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1793194286661.pdf', label: 'SEBI: Chairman speech PDF, 28 October 2026, page 4' },
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/mar-2026/1774024028162.pdf', label: 'SEBI Master Circular for Mutual Funds, 20 March 2026, Part III section 3.4' },
    ],
    audience: 'People making new mutual-fund purchases through AMC-operated digital platforms and anyone checking whether an application is Direct or Regular.',
    facts: [
      'In his 28 October 2026 NDTV Profit Ignite speech, SEBI Chairman Tuhin Kanta Pandey said Direct Plans would be the default option on digital platforms of AMCs from 1 November 2026. Investors choosing Regular Plans must be informed about their higher expense ratio.',
      'The statement names AMC digital platforms. It does not say that every third-party app, bank portal, distributor portal or stock-exchange route will show the same default.',
      'SEBI’s 20 March 2026 Master Circular describes Direct Plan as a separate plan for investments not routed through a distributor, with a lower expense ratio because no distribution commission is paid. The plan has a separate NAV.',
      'The speech does not describe automatic conversion of existing holdings or SIPs, and it does not specify an app-by-app implementation process.',
    ],
    actions: [
      'Before confirming a purchase on an AMC’s own digital platform, verify the selected plan and the scheme’s current expense ratio shown in the application and confirmation.',
      'If the purchase is intended to be routed through a distributor, confirm the route and plan label with the AMC or distributor before submitting; do not assume the displayed default reflects your intended distribution arrangement.',
      'Keep the application acknowledgement and statement so the plan requested can be compared with the plan allotted.',
      'For existing units or SIPs, check the folio or statement; do not assume the 1 November announcement changed them.',
    ],
    limits: 'Announcement date: 28 October 2026. Stated effective date: 1 November 2026. Checked: 19 November 2026. The primary source is a SEBI Chairman’s speech, not an implementing circular. The official speech states the intended default on AMC digital platforms, but the app-by-app rollout and operational exceptions were not independently confirmed. No universal default across third-party apps, distributor, bank or exchange channels, automatic conversion of existing holdings or SIPs, or legal consequence beyond the speech is claimed. This is a report of the official statement, not a recommendation to choose Direct or Regular.',
  },
  {
    slug: 'indian-bank-bulk-term-deposit-rates-3-5-crore-november-2026',
    title: 'Indian Bank publishes separate 3–5 crore bulk deposit rates as of 17 November',
    summary: 'The separate bulk table shows 6.00% callable and 6.05% non-callable for 1-year and over-1-year to under-2-year deposits. Treasury approval and no senior-citizen add-on apply.',
    category: 'Bank deposits', checkedAt: '2026-11-19', publishedAt: '2026-11-19', eventDate: '2026-11-17', dateLabel: 'Bulk schedule marked as on',
    statusLabel: 'Clarification checked',
    updateNote: '19 November: added the bank’s separately displayed 3–5 crore bulk schedule. The reviewed page gives no previous table or separate commencement date, so no before/after rate movement is claimed.',
    source: 'https://indianbank.bank.in/en/deposit-rates/',
    sourceLabel: 'Indian Bank: Deposit Rates',
    sourceLocation: 'Revision of Interest Rates for Bulk Term Deposits (₹3 crore–₹5 crore) marked as on 17.11.2026; notes on senior-citizen additional interest and Treasury Branch approval.',
    audience: 'Depositors considering Indian Bank bulk term deposits of ₹3–5 crore; this is not the bank’s ordinary retail schedule for deposits below ₹3 crore.',
    facts: [
      'Indian Bank’s official deposit-rate page shows a separate bulk-term-deposit schedule for ₹3–5 crore marked as on 17.11.2026. The page does not state a separate announcement date or exact effective date.',
      'For 1 year and above 1 year to less than 2 years, the published annual rates are 6.00% callable and 6.05% non-callable. For 181 days to under 9 months and 9 months to under 1 year, they are 5.50% callable and 5.55% non-callable.',
      'For 7–14 days the rate is 4.50% for both options; 15–45 days 5.00% for both; 46–90 days 5.00% callable and 5.05% non-callable; 91–180 days 5.25% and 5.30%. For 2 years and longer the page lists 5.50% for both options.',
      'Indian Bank says bulk deposits opened in a day for ₹3 crore and above are not eligible for the additional senior-citizen rate. The page also says Treasury Branch approval is required for bulk deposits of ₹3 crore and above, including where an individual customer’s same-day aggregate reaches ₹3 crore.',
      'The retail term-deposit table on the same page is separately labelled for deposits below ₹3 crore; do not use the bulk table for ordinary retail FD comparisons.',
    ],
    actions: [
      'Before placing a ₹3–5 crore deposit, ask the branch to confirm the exact tenor, callable or non-callable option, rate accepted by Treasury and booking date.',
      'Do not add the retail senior-citizen premium to a bulk deposit; Indian Bank states that bulk deposits do not qualify for the additional rate.',
      'If you already have same-day deposits at Indian Bank, ask the bank to check the same-day aggregate and tenor before placing another deposit.',
      'For deposits below ₹3 crore, use the separate retail schedule and confirm the applicable rate on the booking date.',
    ],
    limits: 'Checked: 19 November 2026. The bank labels the bulk schedule as on 17.11.2026; no separate announcement or commencement date is stated. This is a ₹3–5 crore bulk schedule, not the under-₹3 crore retail table. Treasury approval applies to bulk deposits of ₹3 crore and above, and same-day aggregate deposits can trigger bulk treatment. The bank excludes additional senior-citizen interest on bulk deposits. Rates are published per annum; no post-tax yield or maturity value is estimated. Confirm acceptance and the rate with the bank before placement.',
  },
  {
    slug: 'hdfc-bank-retail-fd-rates-november-2026',
    title: 'HDFC Bank FD rates: up to 6.60% general and 7.20% for resident seniors',
    summary: 'HDFC’s under-₹3 crore Domestic/NRO/NRE table is effective from 4 November 2026. General rates top out at 6.60% p.a.; eligible resident seniors get up to 7.20% for a narrower tenure band.',
    category: 'Bank deposits', checkedAt: '2026-11-18', eventDate: '2026-11-04', dateLabel: 'Retail FD rate table effective',
    source: 'https://www.hdfc.bank.in/fixed-deposit/fd-interest-rate',
    sourceLabel: 'HDFC Bank: fixed deposit interest rates',
    sourceLocation: 'Domestic / NRO / NRE FD table for deposits below ₹3 crore, plus notes on NRI eligibility, NRE minimum tenor, value-date rate and premature withdrawal.',
    audience: 'People comparing or booking HDFC Bank fixed deposits below ₹3 crore, especially resident senior citizens and NRI depositors.',
    facts: [
      'HDFC Bank’s official Domestic / NRO / NRE table for deposits below ₹3 crore is marked applicable from 4 November 2026. The page does not separately state an announcement date.',
      'For general customers, the listed rate is 6.60% p.a. for tenures from 3 years 1 day to 10 years.',
      'The resident senior-citizen column lists 7.20% p.a. from 3 years 1 day to 5 years, and 7.10% p.a. from 5 years 1 day to 10 years.',
      'Selected shorter-tenure rows include 5.65% / 6.15% for 6 months 1 day to 9 months, 5.90% / 6.40% for 9 months 1 day to under 1 year, and 6.25% / 6.75% for 1 year to under 15 months (general / resident senior).',
      'HDFC says resident senior-citizen rates apply only to resident individuals aged 60 or above and do not apply to NRIs. The minimum tenor for an NRE deposit is 1 year.',
      'For deposits booked on or after 22 July 2023, HDFC says premature closure, sweep-in or partial withdrawal uses a rate 1% less (as applicable) than the rate on the booking date for the period the deposit remained with the bank, rather than the contracted rate. HDFC says an NRE deposit prematurely withdrawn before one year earns no interest.',
      'For tenures above six months, HDFC calculates interest quarterly. Its monthly-interest option pays at a discounted rate over the standard FD rate.',
      'HDFC says rates may change without prior notice. It asks depositors to ascertain the rate on the FD value date; the applicable base rate is tied to the date the deposit is accepted.',
    ],
    actions: [
      'Match the amount and exact tenure to the under-₹3 crore table. HDFC publishes separate rate schedules for deposits of ₹3 crore and above.',
      'For an NRE deposit, account for the one-year minimum and do not use the resident senior-citizen rate column for an NRI deposit.',
      'Recheck the rate on the value date / deposit-acceptance date. If you may need early access, read the premature-withdrawal rule and its effect on the applicable rate; for NRE deposits, check the one-year minimum carefully.',
      'If you want monthly interest, confirm the discounted payout rate with HDFC. The standard annual rate is not a monthly-payout yield or a maturity-value / post-tax return estimate.'
    ],
    limits: 'Checked 18 November 2026. The official page identifies 4 November as the effective date but gives no separate announcement date. Rates are per annum and apply to the published under-₹3 crore table; higher deposit bands have separate schedules. Senior-citizen rates are for resident individuals aged 60+ and do not apply to NRIs; NRE deposits have a one-year minimum. Rates can change without prior notice, so confirm the value-date rate before booking. No maturity or post-tax return is inferred.',
  },
  {
    slug: 'bobcard-lounge-mumbai-t1c-etihad-november-2026',
    title: 'BOBCARD lounge access: Mumbai T1-C is listed and Etihad cards have separate rules',
    summary: 'The newer BOBCARD terms list Travel Club at Mumbai T1-C. They also specify quarterly Etihad card visits without a minimum spend.',
    category: 'Credit cards', checkedAt: '2026-11-18', eventDate: '2026-11-18', dateLabel: 'Issuer list verified',
    statusLabel: 'Clarification checked',
    source: 'https://media.bobcard.co.in/media/0h5cim12/features-and-rewards-important-terms-conditions-16112026.pdf',
    sourceLabel: 'BOBCARD: current features and rewards terms (PDF)',
    sourceLocation: 'Sections 5.1–5.2 and Annexure 2, Domestic Airports Lounge List.',
    additionalSources: [
      { url: 'https://media.bobcard.co.in/media/0h5cim12/features-and-rewards-important-terms-conditions-11112026.pdf', label: 'BOBCARD: preceding terms (PDF), Annexure 2' },
      { url: 'https://media.bobcard.co.in/media/utrlq3g0/bobcard-etihad-global-lounge-list.pdf', label: 'BOBCARD: Etihad cards’ global lounge list (PDF)' },
    ],
    audience: 'BOBCARD cardholders checking lounge access before a flight, especially Mumbai domestic departures and holders of either Etihad card.',
    facts: [
      'The current Annexure 2 lists Travel Club for domestic departures at Mumbai T1-C. The preceding edition lists Mumbai T1-B and T2 entries but has no T1-C row.',
      'The Etihad Guest card lists 2 domestic and 1 international visit per quarter. Etihad Guest Premium lists 3 domestic and 2 international visits per quarter. The current eligibility table gives both cards a minimum-spend exception.',
      'The current table lists unlimited visits for Eterna, Eterna–FD and Tiara after ₹75,000 in eligible net spend in the previous calendar quarter. Premier, Premier–FD and HPCL each list one visit per quarter after ₹20,000 in eligible net spend.',
      'BOBCARD counts eligible settled transactions for its spend conditions. Section 5.2 excludes fees, interest, other bank charges, reversals and EMI instalments.',
    ],
    actions: [
      'Check your flight’s terminal and departure type in Annexure 2, then look up your exact card in the eligibility table and check how many visits remain. Confirm availability before relying on lounge access.',
      'If your card has a spend requirement, check your previous calendar quarter’s settled eligible spend. For an international Etihad visit, consult the issuer’s separate global list and confirm your exact lounge before travelling.',
    ],
    limits: '18 November is the verification date. The PDFs give no separate announcement or effective date for the T1-C listing. The domestic annexure repeats a Kolkata entry, so the guide uses named locations and avoids an aggregate network count. Access is subject to authorization, lounge capacity and operator rules.',
  },
  {
    slug: 'sebi-commodity-derivatives-margin-december-2026',
    title: 'SEBI lowers agricultural commodity-derivative minimum margin floors from 1 December',
    summary: 'From 1 December, the minimum initial-margin floors for agricultural commodities fall by 2 percentage points and minimum MPOR by one day in each volatility band. Non-agri floors are unchanged; actual contract margins may be higher.',
    category: 'Markets', checkedAt: '2026-11-21', publishedAt: '2026-11-18', announcementDate: '2026-11-17',
    eventDate: '2026-12-01', dateLabel: 'Revised regulatory margin floors take effect',
    updateNote: '21 November: added a before/after comparison against the table in SEBI’s 4 August 2023 Commodity Derivatives Master Circular that the 17 November 2026 circular expressly replaces. The comparison is limited to regulatory minimum floors; clearing corporations and exchanges may impose higher or additional margins.',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1794917100786.PDF',
    sourceLabel: 'SEBI: 17 November 2026 commodity derivatives margin circular (PDF)',
    sourceLocation: 'Paragraphs 2–5 and the table replacing paragraph 9.1.3.I.a(iv) of the commodity derivatives master circular.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/legal/circulars/nov-2026/review-of-margin-framework-for-commodity-derivatives-segment_105799.html', label: 'SEBI: official circular listing, dated 17 November 2026' },
      { url: 'https://www.sebi.gov.in/legal/master-circulars/aug-2023/master-circular-for-commodity-derivatives-segment_74974.html', label: 'SEBI: 4 August 2023 Commodity Derivatives Master Circular (replaced table)' },
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2023/1691151096694.pdf', label: 'SEBI: original 2023 Master Circular PDF, paragraph 9.1.3.I.a(iv), pages 89–90' },
    ],
    audience: 'Existing retail participants holding exchange-traded commodity-derivative positions in India, particularly agricultural commodity contracts.',
    facts: [
      'SEBI’s circular is dated 17 November 2026 and takes effect on 1 December 2026. It replaces only the minimum initial-margin and minimum Margin Period of Risk (MPOR) table in paragraph 9.1.3.I.a(iv) of the 4 August 2023 Commodity Derivatives Master Circular. The circular applies for one year from issuance unless SEBI extends it through a separate circular.',
      'Compared with the table in the 2023 Master Circular that the new circular expressly replaces, agricultural minimum initial margin changes from 8% to 6% for low-volatility commodities, 10% to 8% for medium-volatility commodities, and 12% to 10% for high-volatility commodities. The corresponding minimum MPOR changes from 3 to 2 days, 3 to 2 days, and 4 to 3 days. Each agricultural minimum initial-margin floor therefore falls by 2 percentage points and each minimum MPOR by one day.',
      'The non-agricultural minimums are unchanged by this comparison: low volatility 6% IM / 2-day MPOR, medium 8% / 2 days, and high 10% / 3 days. The 17 November circular sets the same minimum IM and MPOR values for agricultural and non-agricultural commodities in each band.',
      'The Master Circular categorises commodities using realised annualised volatility over the previous three years: low is 0–15%, medium is above 15% through 20%, and high is above 20%. The lead stock exchange determines categories using the prescribed method; a participant should not assume a category from the commodity name alone.',
      'MPOR is a risk-model parameter used by clearing corporations to estimate the period needed to close out exposure after a participant default. It is not a customer payment grace period or a settlement extension.',
      'These are regulatory minimum floors, not a promise that a broker’s or exchange’s actual margin will fall. The Master Circular permits exchanges to charge higher margins based on risk and separately provides for additional, pre-expiry, delivery-period and concentration margins.',
    ],
    actions: [
      'If you already hold an affected commodity-derivative position, review the exchange or clearing corporation’s contract-level margin notice before 1 December and ask your broker for the applicable volatility category, current margin, any revised floor and all additional margins.',
      'Do not assume the cash collateral required for an existing position will fall by 2 percentage points. The actual requirement can remain higher than SEBI’s minimum floor and may include separate risk margins.',
      'Do not interpret the MPOR number as extra time to pay a margin call or settle a trade; it is a clearing-risk model parameter.',
    ],
    limits: 'Checked 21 November 2026. Announcement/circular date: 17 November 2026. Effective date: 1 December 2026. The before/after comparison uses the minimum-margin table in the 4 August 2023 Master Circular that the 17 November circular expressly replaces; the official SEBI commodity-derivatives circular index was checked for intervening margin-framework revisions. Only regulatory minimum IM and MPOR floors are compared. Clearing corporations and exchanges may impose higher margins and additional, pre-expiry, delivery-period or concentration margins. The circular does not quantify the cash margin for any individual contract, guarantee a lower broker requirement or establish an individual customer benefit. Volatility categorisation is exchange-determined.',
  },
  {
    slug: 'hdfc-bizblack-tax-rewards-quarterly-voucher-december-2026',
    title: 'HDFC BizBlack Metal: check December tax rewards and the January voucher milestone',
    summary: 'From 21 December, eligible tax payments earn 4 core points per ₹200 and are excluded from the ₹50,000 spend needed to unlock 5X. The quarterly voucher threshold falls to ₹4 lakh from January.',
    category: 'Credit cards',
    checkedAt: '2026-11-26',
    publishedAt: '2026-11-18',
    eventDate: '2026-12-21',
    dateLabel: 'Tax reward and 5X changes begin',
    updateNote: '26 November: rechecked HDFC Bank’s current two-page BizBlack Metal terms and the linked cardholder communication. The revised terms retain the 21 December 2026 reward-cycle changes and the ₹4 lakh quarterly milestone from 1 January 2027. HDFC’s product-page benefit summary still shows the earlier ₹5 lakh milestone; the revised terms and linked change notice specify the upcoming ₹4 lakh threshold. The document does not state a separate announcement date.',
    source: 'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/business-credit-cards/biz-black/pdfs/biz-black-t-and-c.pdf',
    sourceLabel: 'HDFC Bank: revised BizBlack Metal terms, effective from 21 December 2026',
    sourceLocation: 'Two-page revised terms: page 1 sections 1–3 on core reward points, calendar-quarter milestone and accelerated reward categories; page 2 on settlement/posting, reversal, PayZapp exclusions and card-upgrade/billing-cycle exceptions. The HDFC product page still displays the earlier ₹5 lakh milestone in its benefit summary and links to the revised change notice.',
    additionalSources: [
      {
        url: 'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/business-credit-cards/biz-black/pdfs/biz-black-customer-communication-3-nov-2026.pdf',
        label: 'HDFC Bank: BizBlack Metal cardholder communication describing the December and January changes'
      },
      {
        url: 'https://www.hdfc.bank.in/business-credit-cards/biz-black-credit-card/onboarding',
        label: 'HDFC Bank: current BizBlack Metal product page, including the link to the revised change notice'
      }
    ],
    audience: 'HDFC Bank BizBlack Metal cardholders who pay income tax or GST, use the card’s accelerated business rewards, or track quarterly milestone vouchers.',
    facts: [
      'The revised two-page HDFC terms state that the reward-structure and accelerated-reward changes apply from the statement cycle beginning 21 December 2026 (21 December 2026–20 January 2027). The documents checked do not state a separate announcement date; this entry was rechecked on 26 November 2026.',
      'From 21 December, eligible Income Tax and GST payments earn 4 core Reward Points per ₹200. Other eligible spends earn 5 core Reward Points per ₹150; the revised terms exclude Income Tax, GST, fuel, wallet, rent, education and EMI from that other-spend rate. The overall maximum remains 1,50,000 Reward Points per statement cycle.',
      'The revised 5X programme covers bill payments through SmartPay and PayZapp; Income Tax/Advance Tax through eportal.incometax.gov.in; GST through payment.gst.gov.in; hotel and flight bookings on MMT MyBiz powered by SmartBuy BizDeals; and business software bought through Nuclei on SmartBuy BizDeals. It requires ₹50,000 of qualifying retail spend per statement cycle, excluding Income Tax and GST. EMI spends are not counted as retail spend for this threshold.',
      'HDFC defines 5X as 1X core plus 4X accelerated Reward Points. Accelerated points on Business Essential spends are capped at 7,500 per statement cycle and are posted in the next billing cycle. Only settled transactions count. If reversals within the statement cycle bring qualifying spend below ₹50,000, accelerated points are not awarded; later returns/cancellations can reverse the corresponding points in the next cycle. An upgrade or downgrade during the cycle also disqualifies accelerated points on eligible business spends.',
      'All PayZapp transactions are eligible for accelerated points except Clubs, Housing, Rent, Hospital, Education, Donation, Mutual Funds, Loans, Credit Card payments and Wallet Load. The named Income Tax and GST portals are the routes specified for accelerated tax rewards; the terms do not promise the same treatment for every payment channel.',
      'From 1 January 2027, a ₹5,000 Taj Stay or SmartBuy Flight voucher is listed for ₹4 lakh of eligible spend in each calendar quarter (January–March, April–June, July–September and October–December). Income Tax, GST, fuel, rent and EMI transactions do not count. The communication describes up to four vouchers, worth up to ₹20,000, in a year.',
      'HDFC’s product-page benefit summary still displays the earlier ₹5 lakh milestone. Its linked change notice and the revised two-page terms specify the upcoming ₹4 lakh milestone from 1 January 2027. This is disclosed as a current-page summary lag; no assumption is made about when HDFC will refresh that summary.'
    ],
    actions: [
      'For the 21 December statement cycle, track qualifying retail spend separately from Income Tax, GST and EMI. Count only settled transactions and allow for reversals that may take the total below ₹50,000.',
      'For accelerated tax rewards, use the specific Income Tax/Advance Tax and GST portals named in the revised terms. Check the statement posting date and the applicable exclusions before assuming points will accrue.',
      'Track the ₹4 lakh milestone separately for each calendar quarter from January 2027. Do not make tax payments or extra purchases solely to chase points or a voucher; compare payment charges and the redemption value you can actually use.'
    ],
    limits: 'Applies only to HDFC Bank BizBlack Metal. Checked 26 November 2026. The revised terms specify the 21 December 2026 statement-cycle start for core and accelerated reward changes and 1 January 2027 for the ₹4 lakh quarterly voucher milestone; a separate announcement date is not stated in the documents checked. HDFC’s product-page summary still shows the earlier ₹5 lakh milestone while its linked change notice and revised terms specify ₹4 lakh from January; this discrepancy is disclosed. The ₹50,000 5X threshold excludes Income Tax and GST, and EMI is not retail spend. Only settled transactions count; reversals, card upgrades/downgrades and billing-cycle changes have specific consequences. PayZapp exclusions and the named tax-payment routes remain product-specific. The overall 1,50,000-point statement-cycle cap and 7,500-point accelerated Business Essential cap remain. No point-to-rupee valuation, individual tax treatment or ranking formula is changed.'
  },
  {
    slug: 'marriott-bonvoy-hdfc-anniversary-enrolled-spend-november-2026',
    title: 'Marriott Bonvoy HDFC: enrolled cardholders have until 30 November to meet the spend milestone',
    summary: 'Enrolment closed on 10 November. Eligible spend can earn 15,000 or 30,000 bonus points, but HDFC tracks replacement cards separately.',
    category: 'Credit cards', checkedAt: '2026-11-17', statusLabel: 'Limited-time offer', eventDate: '2026-11-30', dateLabel: 'Eligible spend window closes',
    source: 'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/marriott-bonvoy-credit/faqs-anniversary.pdf',
    sourceLabel: 'HDFC Bank: Marriott Bonvoy Anniversary Offer 2026 FAQ',
    sourceLocation: 'Questions 3, 7 and 12–19',
    additionalSources: [{ url: 'https://www.hdfc.bank.in/credit-cards/marriott-bonvoy-credit-card', label: 'HDFC Bank: Marriott Bonvoy card page, Anniversary Offer 2026' }],
    audience: 'Primary Marriott Bonvoy HDFC Bank credit-card holders who successfully enrolled in the 2026 anniversary offer.',
    facts: [
      'The offer runs from 1 October to 30 November 2026. Enrolment closed on 10 November. If you enrolled on or before 1 October, eligible spending counts from 1 October. If you enrolled later, it counts from your enrolment date.',
      'The offer awards either 15,000 Marriott Bonvoy points at ₹1.5 lakh of eligible spend or 30,000 points at ₹2.5 lakh. EMI and wallet reloads are excluded. Bill payments, fees and other card charges do not count as purchases.',
      'HDFC tracks spending on a lost card and its reissued replacement separately for this offer. For qualifying cardholders, HDFC says points will go to the linked Marriott Bonvoy account by 28 February 2027.',
    ],
    actions: [
      'Find your enrolment confirmation and total eligible purchases on statements from the applicable start date. If your card was reissued after a loss, track each card’s spending separately.',
      'If a purchase is close to 30 November, ask HDFC which date it uses to count the transaction. Check the linked Marriott Bonvoy account by the published credit date and keep the enrolment confirmation and relevant statements.',
    ],
    limits: 'Checked on 17 November. HDFC gives the offer and enrolment dates without a separate announcement date. The spend window remained open for enrolled cardholders at the check. The FAQ does not specify a cutoff hour or settle how a transaction posted after the deadline will be counted.',
  },
  {
    slug: 'dynasif-sip-stp-minimum-swp-november-2026',
    title: 'DynaSIF lowers SIP and STP minimums and adds withdrawals to one strategy',
    summary: 'From 17 November, monthly SIPs and STPs start at ₹1,000 per instalment. A new monthly SWP applies to Equity Long-Short only.',
    category: 'Mutual funds', checkedAt: '2026-11-17', announcementDate: '2026-11-09', eventDate: '2026-11-17', dateLabel: 'Revised terms effective',
    source: 'https://x-docket.360.one/Addendum_Changes_in_SIP_STP_Amount_in_all_Strategies_and_Introduction_of_SWP_in_a_Strategy_ba625aa860.pdf',
    sourceLabel: '360 ONE Asset Management: DynaSIF addendum 21/2026',
    sourceLocation: 'Pages 1–3, strategy tables, withdrawal conditions and signing date',
    additionalSources: [{ url: 'https://nsearchives.nseindia.com/content/circulars/NMF77441.pdf', label: 'NSE MF Invest: circular 1846/2026 dated 16 November' }],
    audience: 'Eligible DynaSIF investors setting up a SIP or STP, and Equity Long-Short investors considering a systematic withdrawal plan.',
    facts: [
      'The addendum identifies Equity Long-Short, Equity Ex-Top 100 Long-Short and Active Asset Allocator Long-Short. For these three, monthly SIP and STP minimums fall from ₹20,000 to ₹1,000 per instalment, with a minimum of six months. The quarterly SIP minimum falls from ₹50,000 to ₹3,000 per instalment, with a minimum of six quarters.',
      'Only Equity Long-Short adds a monthly systematic withdrawal plan. It requires at least ₹10,000 per instalment, then allows ₹1 increments, with a minimum of six months. The scheduled date is the seventh, or the following business day when the seventh is a non-business day.',
      'For that SWP, the addendum lists a minimum investment threshold of ₹10 lakh across DynaSIF strategies for individuals and ₹1 lakh for accredited investors. It says the SWP is rejected if the balance falls below the applicable threshold.',
    ],
    actions: [
      'Check the strategy name, instalment frequency and processing date before registering. The default monthly STP timing differs by strategy. Verify the options shown by your platform.',
      'Before setting a withdrawal, ask the fund how it checks the balance threshold and review the applicable exit and tax terms. A lower instalment minimum and an investment threshold are separate conditions.',
    ],
    limits: 'The fund signed the addendum on 9 November. NSE confirmed implementation on NSE MF Invest in its 16 November circular. The fund applies the amendments to prospective investments from 17 November. Automatic changes to existing instructions and availability on other platforms were not verified.',
  },
  {
    slug: 'sgb-series-viii-premature-redemption-price-november-2026',
    title: 'SGB 2020–21 Series VIII: ₹13,499 per unit for 18 November premature redemption',
    summary: 'RBI announced the price on 17 November. The request window for this tranche closed on 9 November.',
    category: 'Markets', checkedAt: '2026-11-17', announcementDate: '2026-11-17', eventDate: '2026-11-18', dateLabel: 'Premature redemption date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63990',
    sourceLabel: 'RBI: 17 November premature redemption price notice',
    sourceLocation: 'Release 2026-2027/1512, paragraphs 1–2',
    additionalSources: [{ url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416', label: 'RBI: October 2026–March 2027 premature redemption calendar, row 18' }],
    audience: 'Holders of SGB 2020–21 Series VIII, issued on 18 November 2020, who submitted a premature redemption request for this date.',
    facts: [
      'RBI sets the premature redemption price at ₹13,499 per unit for 18 November 2026. The price uses the average of IBJA closing prices for 999-purity gold on 13, 16 and 17 November.',
      'RBI’s calendar listed 17 October to 9 November 2026 for investors to submit requests through their receiving office, depository or RBI Retail Direct.',
    ],
    actions: [
      'Check the tranche and issue date on your holding record. If you submitted a request, confirm its status and the number of units accepted through the same channel.',
      'Use ₹13,499 per accepted unit to reconcile the redemption entry. If you missed the request window, check RBI’s calendar for any later eligible date.',
    ],
    limits: 'The 18 November redemption was upcoming when checked. The price applies to this tranche’s premature redemption. The announcement gives no separate bank-credit time or individual tax treatment and establishes no reopening of the request window.',
  },
  {
    slug: 'nagar-sahakari-etawah-rbi-directions-february-2027',
    title: 'Nagar Sahakari Bank, Etawah: RBI extends directions to 18 February',
    summary: 'The three-month extension begins at close of business on 18 November. Depositors can check existing claims through DICGC.',
    category: 'Bank deposits', checkedAt: '2026-11-17', announcementDate: '2026-11-17', eventDate: '2026-11-18', dateLabel: 'Extension starts at close of business',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63988',
    sourceLabel: 'RBI: Nagar Sahakari Bank Ltd., Etawah extension',
    sourceLocation: 'Release 2026-2027/1510, paragraphs 1–4',
    additionalSources: [
      { url: 'https://www.dicgc.org.in/check_your_claim_status', label: 'DICGC: official deposit-insurance claim status' },
      { url: 'https://dicgc.org.in/contact_details_banks_liquidators', label: 'DICGC: bank nodal contact directory' },
    ],
    audience: 'Depositors of Nagar Sahakari Bank Ltd. in Etawah, Uttar Pradesh.',
    facts: [
      'RBI extends its existing directions from close of business on 18 November 2026 through close of business on 18 February 2027, subject to review. The other terms of the original directive continue.',
      'RBI cautions against treating an extension as evidence that it is satisfied with the bank’s financial position. The 17 November notice gives no new deposit-insurance claim or payment date.',
    ],
    actions: [
      'Confirm any account-specific withdrawal conditions with the bank through its official contact. If you filed a deposit-insurance claim, check its status using DICGC’s claim-status page.',
      'For a missing or pending claim, ask the bank’s nodal contact in the DICGC directory what records it has and what documents it needs.',
    ],
    limits: 'The extension was upcoming at the 17 November check. The announcement establishes the new period for this specific bank. Individual withdrawal access, claim eligibility and payment timing require confirmation.',
  },
  {
    slug: 'central-bank-of-india-cent-green-deposit-rates-november-2026',
    title: 'Cent Green Deposit: check the rate and maturity before booking',
    summary: 'Central Bank of India’s 10 November table lists three tenures. The 2,222-day and 3,333-day options carry the same quoted rate.',
    category: 'Bank deposits', checkedAt: '2026-11-17', eventDate: '2026-11-10', dateLabel: 'Revised scheme rates effective',
    source: 'https://centralbank.bank.in/en/domestic-term-deposit-interest-rate-per-annum',
    sourceLabel: 'Central Bank of India: domestic term deposit rates',
    sourceLocation: 'Cent Green Deposit table effective 10 November 2026',
    additionalSources: [{ url: 'https://centralbank.bank.in/en/CENT_GRREN_TIME_DEPOSIT_SCHEME', label: 'Central Bank of India: Cent Green Time Deposit scheme features' }],
    audience: 'People considering a new Cent Green Time Deposit, including eligible senior citizens.',
    facts: [
      'At 1,111 days the quoted rates are 6.75% p.a. for the general public and 7.25% for eligible seniors. The bank lists annualised yields of 6.92% and 7.45%, respectively.',
      'Both the 2,222-day and 3,333-day terms quote 7.00% p.a. for the general public and 7.50% for eligible seniors. The corresponding annualised yields are 7.19% and 7.71%.',
      'The scheme page lists a minimum of ₹50,000 and a maximum of ₹1,99,99,999. It says to open it through Cent Net Banking or Cent Mobile. At maturity the amount goes to the linked account, with no automatic renewal.',
    ],
    actions: [
      'Compare the quoted rate, annualised yield and exact maturity date in the booking screen. If your choice is between 2,222 and 3,333 days, check how long you want the money committed at the same quoted rate.',
      'Confirm senior eligibility and premature-closure terms with the bank. Check the linked account for maturity credit and make a fresh booking if you decide to reinvest.',
    ],
    limits: 'The bank’s rate table specifies 10 November 2026 as effective. It gives no separate announcement date. These are the scheme’s published rates and annualised yields, before individual tax effects. Confirm your final rate and payout terms on the booking quote.',
  },
  {
    slug: 'cosmos-bank-740-775-day-retail-fds-november-2026',
    title: 'Cosmos Bank: special general and senior FD rates use different tenures',
    summary: 'The 16 November table lists 7.40% for 740 days in the general column and 7.75% for 775 days in the resident senior column. Both rows specify monthly payout.',
    category: 'Bank deposits', checkedAt: '2026-11-17', eventDate: '2026-11-16', dateLabel: 'Date of the published rate table',
    source: 'https://cosmos.bank.in/interest-rates',
    sourceLabel: 'Cosmos Bank: domestic term deposit interest rates',
    sourceLocation: '16 November table, general and resident senior columns and payout footnotes',
    audience: 'People comparing domestic term deposits at Cosmos Co-operative Bank, including eligible resident seniors.',
    facts: [
      'The 16 November 2026 rate table lists 7.40% p.a. for 740 days in the general column and 7.75% p.a. for 775 days in the resident senior column. Both rows are marked for monthly payout only.',
      'The first bulk column, ₹1 crore to ₹3 crore, gives 6.65% p.a. for the general 740-day row and 7.10% for the resident senior 775-day row. At exactly 16 months, the general and resident senior columns list 7.10% and 7.30%, respectively, with monthly or quarterly payout.',
    ],
    actions: [
      'Ask for a quote that shows your deposit amount, customer category, exact tenure, payout frequency and applicable interest rate. If you prefer cumulative interest, compare the quote for a deposit that offers it.',
      'Confirm the premature-closure terms before booking. Ask the bank to confirm which table applies if your deposit is near a bulk threshold.',
    ],
    limits: 'Checked on 17 November 2026. The table is dated 16 November and gives no separate announcement date. These are annual rate quotes for the stated rows. The guide does not establish a change for all tenures or any NRE rate.',
  },
  {
    slug: 'indian-overseas-bank-444-day-retail-fd-november-2026',
    title: 'Indian Overseas Bank: 444-day FD rate rises as shorter rates fall',
    summary: 'For deposits below ₹3 crore, IOB lists 6.75% on the 444-day domestic FD and 4.50% on 180–269 days. Check the separate NRE and bulk tables.',
    category: 'Bank deposits', checkedAt: '2026-11-17', eventDate: '2026-11-10', dateLabel: 'Retail rates effective',
    source: 'https://www.iob.bank.in/en/domestic-nro-nre-retail-term-deposit-rates',
    sourceLabel: 'Indian Overseas Bank: domestic, NRO and NRE term deposit rate tables',
    sourceLocation: 'Domestic Rates, NRE Term Deposits and 16 November Bulk Deposit sections',
    audience: 'People booking or renewing an Indian Overseas Bank term deposit below ₹3 crore, including eligible senior and super senior depositors.',
    facts: [
      'From 10 November 2026, the 444-day domestic rate below ₹3 crore rises from 6.60% to 6.75% p.a. The 180–269-day rate falls from 4.75% to 4.50%. The one-year rate stays at 6.50%.',
      'The domestic table retains a 0.50 percentage point addition for eligible depositors aged 60 or above and 0.75 points for those aged 80 or above. That puts the eligible 444-day rates at 7.25% and 7.50%, respectively.',
      'The separate NRE table also lists 6.75% p.a. for 444 days below ₹3 crore. The 16 November bulk table applies to a single rupee deposit of ₹3 crore or more and has its own callable and non-callable columns.',
    ],
    actions: [
      'Check the exact tenure, account type, deposit size and any age concession on the booking or renewal quote. For NRE deposits, use the separate rate table.',
      'If you might need the money early, ask IOB for the premature-closure terms and the amount you would receive before booking or breaking a deposit. The bank lists foreclosure charges by deposit size and says non-callable deposits cannot be closed early.',
    ],
    limits: 'The bank updated the rate page on 16 November and specifies 10 November as the retail effective date. A separate announcement date was unavailable. The rates are annual quoted rates and the booking or renewal quote determines the terms on your deposit.',
  },
  {
    slug: 'rbi-retail-direct-government-bond-auction-20-november-2026',
    title: 'RBI 20 November bond auction: cut-off yields published; retail allotment price differs',
    summary: 'The 20 November auction is complete. RBI published cut-off prices and yields for the 2031 and 2066 bonds; non-competitive bidders should check their own weighted-average allotment price before settlement on 23 November.',
    category: 'Markets', checkedAt: '2026-11-20', publishedAt: '2026-11-16', announcementDate: '2026-11-16', eventDate: '2026-11-23', dateLabel: 'Settlement for successful bidders', statusLabel: 'Investor advisory',
    updateNote: '20 November: added RBI auction result 2026-2027/1533. The published cut-off price/yield is not the non-competitive allotment price; retail allotment uses the weighted-average price/yield of successful competitive bids. Settlement is due 23 November.',
    source: 'https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64011',
    sourceLabel: 'RBI: 20 November government stock auction cut-off result',
    sourceLocation: 'Press Release 2026-2027/1533, cut-off price/implicit yield table and accepted amounts',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63983', label: 'RBI: 16 November auction notice and non-competitive allotment method' },
      { url: 'https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3337', label: 'RBI Retail Direct FAQ: primary auctions and non-competitive pricing' },
      { url: 'https://rbiretaildirect.org.in/index.html', label: 'RBI Retail Direct portal' },
    ],
    audience: 'Individuals who submitted a non-competitive bid for 6.53% GS 2031 or 7.71% GS 2066, including RBI Retail Direct users and customers who bid through an intermediary.',
    facts: [
      'The 16 November notice scheduled the reissue of 6.53% GS 2031, maturing on 7 September 2031, and 7.71% GS 2066, maturing on 18 May 2066, for auction on 20 November. Settlement is scheduled for 23 November 2026.',
      'RBI’s 20 November result lists a cut-off price/yield of ₹97.66 / 7.1116% for 6.53% GS 2031 and ₹98.80 / 7.8083% for 7.71% GS 2066. The full notified amounts were accepted: ₹19,000 crore and ₹14,000 crore respectively.',
      'These are the competitive-auction cut-off prices and yields. Under the original RBI notice, non-competitive allotment is at the weighted-average price/yield of successful competitive bids. The 20 November cut-off result does not state that weighted-average figure, so the cut-off is not the retail allotment price.',
      'The 6.53% and 7.71% figures in the security names are coupon rates, not the auction yields. The yield depends on the purchase price; accrued interest is payable under the auction notice.',
      'The non-competitive bidding window closed at 11:00 a.m. IST and the competitive window at 11:30 a.m. IST on 20 November. The minimum bid was ₹10,000 face value, with additional bids in multiples of ₹10,000.',
      'Successful bidders must settle on 23 November 2026. Check the allotted amount and payment instructions in RBI Retail Direct or with the intermediary that accepted the bid.',
    ],
    actions: [
      'If you submitted a non-competitive bid, check the allotted face value and actual weighted-average allotment price in your RBI Retail Direct account or through your intermediary. Do not use the published cut-off price as your allotment price.',
      'Confirm the final settlement amount, accrued interest and payment deadline for 23 November 2026 with your platform. Use only its official payment route.',
      'If you did not submit a bid before the 20 November cutoff, this auction’s bid window is closed. This result does not establish the terms of any future auction.',
      'Before holding or selling, compare the bond’s coupon, price, yield, maturity and accrued interest. A sale before maturity can result in a gain or loss.',
    ],
    limits: 'Checked 20 November 2026. The original auction notice was dated 16 November; the auction result was announced on 20 November. RBI’s result page publishes competitive cut-off prices/yields and accepted amounts, but not the weighted-average price used for non-competitive allotments. A separate customer-facing cutoff was not verified. Settlement is due 23 November. Coupon rates are not yields, and the auction result does not guarantee a return on a sale before maturity.',
  },
  {
    slug: 'tata-neu-plus-hdfc-lifetime-free-offer-january-2027',
    title: 'Tata Neu Plus HDFC: check eligibility for the lifetime-free offer',
    summary: 'HDFC lists a 31 January deadline for qualifying new applications made through its digital platform without staff assistance.',
    category: 'Credit cards', checkedAt: '2026-11-16', statusLabel: 'Limited-time offer', eventDate: '2027-01-31', dateLabel: 'Listed application window ends',
    source: 'https://www.hdfc.bank.in/credit-cards/tata-neu-plus-hdfc-bank-credit-card',
    sourceLabel: 'HDFC Bank: Tata Neu Plus credit card',
    sourceLocation: 'More about the card → Fees & Charges',
    cardIds: ['tata-neu-plus-hdfc'],
    audience: 'New Tata Neu Plus HDFC Bank credit-card applicants considering the bank’s self-service digital application.',
    facts: [
      'The offer covers eligible applications HDFC receives from 10 November 2026 through 31 January 2027 via its digital platform without bank staff assistance. HDFC excludes existing customers from this offer.',
      'HDFC says eligible cards will be converted to lifetime free within 90 days of card opening. The same page lists a standard joining and renewal fee of ₹499 plus applicable taxes and a separate ₹1 lakh annual-spend waiver for renewal.',
      'HDFC excludes lifetime-free and first-year-free cardholders from the welcome benefit.',
    ],
    actions: [
      'Before submitting, check that your exact card and application channel show the lifetime-free terms. If you already have an HDFC relationship, ask the bank how it defines an existing customer for this offer.',
      'Save the application confirmation and the quoted fee terms. After approval, check the fee status and ask HDFC to confirm conversion if it is still unclear 90 days after opening.',
    ],
    limits: 'The offer was listed when checked on 16 November 2026. A separate announcement date and a cutoff hour were unavailable. HDFC may change or withdraw the offer. The page gives no fee-refund procedure or promise of approval.',
  },
  {
    slug: 'bank-of-india-home-car-processing-fee-waiver-march-2027',
    title: 'Bank of India waives processing fees on eligible home and new car loans through 31 March',
    summary: 'Check the loan type, CIBIL score and exceptions for home loan takeovers and electric vehicles before relying on the waiver.',
    category: 'Banking', checkedAt: '2026-11-16', statusLabel: 'Limited-time offer', eventDate: '2027-03-31', dateLabel: 'Processing-fee waiver period ends',
    source: 'https://bankofindia.bank.in/documents/20121/28761619/Floating_ROI_wef-07102026.pdf',
    sourceLabel: 'Bank of India: floating-rate retail loan rates and processing charges',
    sourceLocation: 'Pages 1 and 4, revised processing-charge columns for 1 October 2026 to 31 March 2027',
    audience: 'Applicants for Bank of India floating-rate Star Home, Star Smart Home, Star Diamond Home or Star Vehicle loans for a new four-wheeler, including borrowers considering a home loan takeover.',
    facts: [
      'The bank lists nil processing charges for the qualifying rows from 1 October 2026 through 31 March 2027. The floating-rate schedule itself is marked effective 7 October 2026.',
      'For the listed home loans, the nil-charge row covers a personal CIBIL score of 725 or above or a score shown as −1 or 0. The row also lists home loan takeovers. Other home loan borrowers below 725 fall under the standard-charge row.',
      'For a new four-wheeler, the individual nil-charge row uses the same personal CIBIL threshold and score codes. A separate EV row lists nil charges irrespective of personal CIBIL score. The table also lists nil charges for non-individuals rated BBB or above or CMR-3 or better, with separate charges for other non-individual borrowers.',
    ],
    actions: [
      'Ask Bank of India to name the fee row that applies to your quote. If you are transferring a home loan or buying an EV, ask the bank to confirm the relevant exception in writing.',
      'Before paying or applying near 31 March, ask whether application, sanction or disbursement determines eligibility. Compare the interest rate and any legal, valuation or other charges on the written quote.',
    ],
    limits: 'Checked on 16 November 2026. A separate announcement date was unavailable. The waiver applies to the processing charge. The schedule gives no cutoff time, treatment for applications already in progress or refund terms.',
  },
  {
    slug: 'indusind-indulge-crest-celesta-golf-spend-december-2026',
    title: 'Three IndusInd cards need more than ₹50,000 in statement spend for complimentary golf',
    summary: 'From 3 December, the higher threshold applies to Indulge, Crest and Celesta. Check the last statement of the card you use to book.',
    category: 'Credit cards', checkedAt: '2026-11-16', eventDate: '2026-12-03', dateLabel: 'Revised golf spend threshold effective',
    source: 'https://bank.indusind.bank.in/content/dam/indusind-corporate/Other/Golf-T-C-doc.pdf',
    sourceLabel: 'IndusInd Bank Golf Program terms and conditions',
    sourceLocation: 'General Conditions, dated 3 December change and card-specific spending rules',
    audience: 'Primary IndusInd Indulge, Crest and Celesta credit cardholders booking complimentary golf games or lessons.',
    facts: [
      'The dated change raises the threshold for Indulge, Crest and Celesta from ₹25,000 to more than ₹50,000 in eligible retail spending on the last generated statement. Exactly ₹50,000 falls short for these three variants.',
      'Pioneer Heritage, Pioneer Legacy and Pinnacle retain the stated ₹25,000 threshold. Pioneer Private retains its stated ₹50,000 threshold. Tiger has no minimum spend requirement under the terms.',
      'For holders of multiple variants, the terms use the highest variant for the benefit limits and check spend on the specific card entered at booking. Eligible add-on card purchases count towards spend. Complimentary bookings are for primary cardholders.',
    ],
    actions: [
      'Check eligible retail spending on your latest generated statement before booking. The terms exclude cash withdrawals, loans, EMI conversions, fees and interest from eligible spending.',
      'Enter the card whose statement you checked and verify the booking charge before confirming. Ask IndusInd how it will treat a booking made before 3 December for a later game or lesson.',
    ],
    limits: 'The change was upcoming when checked on 16 November. The PDF gives an effective date without a separate announcement date. Its general FAQ retains generic threshold wording. The dated clause specifies the new threshold for the three named variants. The notice gives no transition rule for existing bookings.',
  },
  {
    slug: 'roarbank-emi-foreclosure-fee-november-2026',
    title: 'Roarbank credit card: 3% EMI foreclosure fee now applies from 21 November',
    summary: 'The 3% fee on remaining principal plus GST now applies to both Standard EMI and Partner EMI; the current tariff page also displays 3%.',
    category: 'Credit cards', checkedAt: '2026-11-22', publishedAt: '2026-11-16', eventDate: '2026-11-21', dateLabel: 'Revised EMI foreclosure fee effective',
    updateNote: '22 November: the 21 November effective date has passed. The current tariff page displays 3%, consistent with the dated KFS and MITC for both Standard EMI and Partner EMI. The documents still do not say whether a request submitted before 21 November but processed afterwards uses the request date or processing date.',
    source: 'https://roar.unity.bank.in/doc/Key%20Fact%20Sheet%20Roarbank.pdf',
    sourceLabel: 'Unity Small Finance Bank: Roarbank credit card Key Fact Statement',
    sourceLocation: 'KFS page 3 and MITC pages 8, 21 and 30: standard EMI and Partner EMI rows separately show 3% of remaining principal from 21 November 2026, plus applicable GST.',
    additionalSources: [
      { url: 'https://roar.unity.bank.in/doc/MITC%20Credit%20card.pdf', label: 'Roarbank MITC: standard EMI early closure and Partner EMI foreclosure clauses, including the 21 November rate and no-partial-prepayment rule' },
      { url: 'https://roar.unity.bank.in/en/tariffs', label: 'Current Roarbank tariff page, checked 22 November: displays a 3% early-repayment/foreclosure fee' },
    ],
    audience: 'Unity Small Finance Bank Roarbank credit card holders considering early closure of a standard or Partner EMI plan.',
    facts: [
      'The September 2026 KFS and MITC show the earlier 2% fee and a separate 3% fee effective 21 November 2026 for both standard EMI and Partner EMI. The fee is calculated on principal outstanding at foreclosure; applicable GST is additional.',
      'The MITC says partial prepayments are not permitted for standard EMI or Partner EMI. Early closure requires payment of the remaining principal and the applicable foreclosure fee and tax.',
      'Checked 22 November, the current public tariff page displays 3% for early repayment/foreclosure, consistent with the dated KFS and MITC. The tariff page itself does not state the effective date; the dated documents specify 21 November.',
      'The documents do not say whether a request submitted before 21 November but processed on or after that date uses the request date or processing date.',
    ],
    actions: [
      'For an active Standard EMI or Partner EMI plan, if you are considering full early closure now, request a written payoff quote that itemizes remaining principal, the 3% foreclosure fee and GST.',
      'If you submitted a foreclosure request before 21 November but it is still pending or was processed on or after that date, ask the bank in writing which date determines the fee; the issuer documents do not specify this transition.',
      'Partial prepayments are not permitted under the MITC. Compare the full payoff amount with the remaining scheduled instalments before deciding.'
    ],
    limits: 'Checked 22 November 2026. The revised 3% fee became effective on 21 November 2026 for both Standard EMI and Partner EMI; a separate announcement date is not stated. The fee is calculated on remaining principal and applicable GST is additional. The current tariff page displays 3% but does not state the effective date. The issuer documents do not resolve how a request submitted before 21 November but processed afterwards is treated. Partial prepayments are not permitted. No fee is calculated here for an individual account.',
  },
  {
    slug: 'motilal-oswal-seven-schemes-100-monthly-sip-november-2026',
    title: 'Seven Motilal Oswal funds lower the lump-sum and monthly SIP minimum to ₹100',
    summary: 'The ₹500 minimum drops to ₹100 on 16 November for the seven schemes in the fund’s addendum. NSE confirms the change on its MF Invest platform.',
    category: 'Mutual funds', checkedAt: '2026-11-15', announcementDate: '2026-11-12', eventDate: '2026-11-16', dateLabel: 'Revised minimum investment effective',
    source: 'https://nsearchives.nseindia.com/content/circulars/NMF77428.zip',
    sourceLabel: 'NSE circular NSE/NMFTM/77428 and signed Motilal Oswal Mutual Fund addendum (ZIP)',
    sourceLocation: 'Open NMF77428.pdf for the 13 November NSE platform notice and REVISION IN MINIMUM INVESTMENT AMOUNT_v1.pdf for the 12 November fund addendum and scheme list',
    audience: 'Investors placing a lump-sum order or setting up a monthly SIP in one of the seven named Motilal Oswal Mutual Fund schemes.',
    facts: [
      'From 16 November 2026, the minimum lump-sum investment and monthly SIP amount fall from ₹500 to ₹100. The fund allows ₹1 increments above the minimum.',
      'The seven schemes are Motilal Oswal Large and Midcap Fund, Midcap Fund, Small Cap Fund, Quant Fund, Active Momentum Fund, Special Opportunities Fund and Quality Fund.',
      'The fund signed its addendum on 12 November. NSE published its platform circular on 13 November and confirms the same effective date for NSE MF Invest.',
    ],
    actions: [
      'From 16 November, select the exact scheme and check the minimum displayed by your intermediary before submitting an order or registering a monthly SIP.',
      'To change an existing monthly SIP amount, check the mandate and the platform’s modification process before changing or cancelling instructions.',
    ],
    limits: 'The revised minimum was upcoming when checked on 15 November. The addendum covers lump-sum purchases and monthly SIPs for the seven listed schemes. The NSE circular confirms platform support for NSE MF Invest. Availability elsewhere, changes to existing SIP mandates and other SIP frequencies require separate confirmation.',
  },
  {
    slug: 'au-zenith-plus-currency-markup-taj-december-2026',
    title: "AU Zenith+: 1 December 0% forex-markup date remains unresolved",
    summary: "AU's current product page still shows 0.99% forex markup, while the latest retrieved 2 November MITC schedules 0% from 1 December. The linked MITC could not be re-read today, so the effective customer charge remains unconfirmed; international rewards are still advertised.",
    category: 'Credit cards', checkedAt: "2026-12-01", publishedAt: '2026-11-15', eventDate: '2026-12-01', dateLabel: "Scheduled 0% markup date; issuer confirmation unresolved",
    statusLabel: "Implementation date unconfirmed",
    updateNote: "1 December 2026 recheck: AU's official product page still displays 0.99% forex markup. The latest retrieved MITC in the existing source record, version 2.23 dated 2 November, schedules 0% from today, but the linked PDF was too large for the current retrieval route and no newer MITC or issuer clarification was verified. The markup outcome remains on HOLD. The product page still advertises up to 2 Reward Points per ₹100 on international spends; no reward removal is verified.",
    source: 'https://www.au.bank.in/as/as/SOC_CC-MITC%28with-Schedule-of-Charges%29.pdf',
    sourceLabel: 'AU Small Finance Bank: Most Important Terms and Conditions, version 2.23 dated 2 November 2026',
    sourceLocation: 'Foreign-currency transaction and dynamic/static conversion markup table; Zenith+ is listed at 0% effective 1 December 2026',
    additionalSources: [
      { url: 'https://www.au.bank.in/premium-banking/credit-cards/zenith-plus-credit-card', label: 'AU Zenith+ official product page: current reward wording and 12 lakh yearly milestone/Taj Preferred footnote' },
    ],
    audience: 'AU Zenith+ credit card holders planning international transactions or approaching the ₹12 lakh yearly milestone.',
    facts: [
      'AU’s 2 November 2026 MITC lists 0.99% for Zenith+ in the current markup row and places Zenith+ in the 0% row effective 1 December 2026. The current Zenith+ product page still displays a 0.99% forex-markup headline, so use the dated MITC for the upcoming effective date and do not treat 0% as effective before 1 December. This is the issuer’s currency markup; a merchant’s own conversion or dynamic currency conversion can still affect the total price.',
      'AU’s current product page continues to advertise up to 2 Reward Points per ₹100 on dining, travel and international spends. The official sources checked on 20 November do not show a dated removal of international reward points from 1 December, so the earlier claim of a reward stop is withdrawn.',
      'The product page says customers who become eligible for the yearly milestone from 1 December by spending at least ₹12 lakh in their card-anniversary year become eligible for Taj Preferred membership, which includes a complimentary night at selected hotels.',
      'The product page does not explain how existing Taj memberships or customers who crossed the yearly milestone before 1 December will be treated.',
    ],
    actions: ["Until AU reconciles the two official documents, check the current card-specific markup in the bank's latest written confirmation or statement before relying on 0% for an international transaction; merchant dynamic currency conversion remains separate.","Do not assume international reward points stop: AU's current product page still advertises up to 2 points per ₹100 on dining, travel and international spends, but exact eligibility remains subject to the card's reward terms.","If approaching ₹12 lakh, check the card-anniversary year and eligible net retail spend with AU before relying on the Taj Preferred benefit; the current page does not explain treatment of customers who qualified before 1 December."],
    limits: 'Checked 1 December 2026. MITC version 2.23 is dated 2 November and lists the Zenith+ 0% issuer markup effective 1 December; a separate announcement date is not stated. The current product page still advertises up to 2 points per ₹100 on dining, travel and international spends, and no dated removal of international rewards was found in the official sources checked. The current product page still shows a 0.99% forex-markup headline while the dated MITC sets 0% from 1 December; the dated MITC is used for the future effective date. The issuer markup is not the same as merchant currency conversion. Existing Taj membership and pre-cutoff milestone transition treatment remain unverified. No reward valuation or card-ranking formula is changed. Rechecked 1 December 2026: the current product page still displays 0.99%; the linked 11.9 MB MITC could not be re-read through this retrieval route, so the latest retrieved 2 November schedule remains unconfirmed against any newer issuer document. Keep the 0% claim on HOLD.',
  },
  {
    slug: 'bobcard-onecard-late-payment-slabs-october-2026',
    title: 'BOBCARD OneCard: check the late-payment slabs in force since 11 October',
    summary: 'BOBCARD’s new slabs range from ₹0 to ₹1,300 before GST. Check the issuer and the outstanding amount on your statement.',
    category: 'Credit cards', checkedAt: '2026-11-15', eventDate: '2026-10-11', dateLabel: 'Revised late-payment slabs effective',
    source: 'https://assets.getonecard.app/assets/legal/BOBCARD_KFS.pdf',
    sourceLabel: 'BOBCARD One co-branded credit card Key Fact Statement',
    sourceLocation: 'Page 2, item 09 and the GST note. Page 3, Minimum Amount Due',
    audience: 'OneCard holders whose card issuer is BOBCARD Limited.',
    facts: [
      'For outstanding amounts up to ₹250 the fee is ₹0. For ₹251–₹1,000 it is ₹250. For ₹1,001–₹5,000 it is ₹700, up from ₹500.',
      'For ₹5,001–₹10,000 the fee is ₹1,000. For ₹10,001–₹15,000 it is ₹1,100 and for ₹15,001–₹25,000 it is ₹1,200. The previous fee across those three bands was ₹1,000.',
      'For ₹25,001 and above, the fee is ₹1,300, up from ₹1,250. GST applies to chargeable fees. The Key Fact Statement ties late-payment charges to failure to pay the Minimum Amount Due by the due date.',
    ],
    actions: [
      'Confirm the issuer in the OneCard app or on your statement before applying these slabs.',
      'Check the Minimum Amount Due, payment due date and outstanding balance on the statement. Allow enough time for the payment to be credited. Interest can still apply if you carry a balance.',
    ],
    limits: 'The Key Fact Statement gives the effective date. A separate announcement date was not established. The schedule applies to BOBCARD’s co-branded OneCard. Check your own issuer’s terms for any other OneCard.',
  },
  {
    slug: 'tiruvalla-afzalpur-dicgc-claims-november-2026',
    title: 'Tiruvalla and Afzalpur depositors: 22 November notice date passed; willingness forms remain possible under AID',
    summary: 'The notices’ 22 November date has passed. DICGC says willingness forms may still be submitted while a bank remains under AID; inclusion in the current claim list and 6 January payment are not guaranteed.',
    category: 'Bank deposits', checkedAt: '2026-11-23', publishedAt: '2026-11-15', announcementDate: '2026-10-09', eventDate: '2026-11-22', dateLabel: 'Notice date passed; willingness-form rule clarified', statusLabel: 'Clarification checked',
    updateNote: '23 November: the date in both notices has passed. DICGC’s FAQ says willingness forms may be submitted at any time while the bank remains under AID. This is not a blanket extension of every supporting-document deadline and does not guarantee inclusion in the current claim list or payment on 6 January. The latest published DICGC Banks Under AID list is dated 14 October and includes both banks; confirm the bank’s AID status when submitting.',
    source: 'https://dicgc.org.in/sites/default/files/2026-10/5b-press-release-english-and-hindi-the-tiruvalla-urban-co-operative-bank-ltd-tiruvalla-pathanamthitta_0.pdf',
    sourceLabel: 'DICGC: Tiruvalla Urban Co-operative Bank payment notice',
    sourceLocation: 'English release dated 9 October 2026, table and paragraphs 1–3 on page 2; DICGC FAQ question “Is there any cut-off date for submission of willingness forms by depositors?”; Banks Under AID list last updated 14 October; RBI directions dated 8 October state a six-month period subject to review. DICGC press-release register rechecked 23 November; no later bank-specific extension or replacement notice was found.',
    additionalSources: [
      { url: 'https://dicgc.org.in/sites/default/files/2026-10/4b-press-release-english-and-hindi-sri-mahatma-basaveshwar-co-operative-bank-ltd-afzalpur_0.pdf', label: 'DICGC: Sri Mahatma Basaveshwar Co-operative Bank, Afzalpur, payment notice' },
      { url: 'https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2755&prid=63763', label: 'RBI: Tiruvalla directions effective from close of business on 8 October; six-month period subject to review' },
      { url: 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63764', label: 'RBI: Afzalpur directions effective from close of business on 8 October; six-month period subject to review' },
      { url: 'https://www.dicgc.org.in/FAQs', label: 'DICGC: FAQ — no cut-off for willingness forms while a bank remains under AID' },
      { url: 'https://www.dicgc.org.in/information-corner/press-release', label: 'DICGC: current press-release register, rechecked 23 November 2026' },
      { url: 'https://www.dicgc.org.in/banks-under-aid', label: 'DICGC: Banks Under AID list, last updated 14 October 2026' },
    ],
    audience: 'Depositors of Tiruvalla Urban Co-operative Bank Ltd. in Pathanamthitta, Kerala, and Sri Mahatma Basaveshwar Co-operative Bank Ltd. in Afzalpur, Karnataka.',
    facts: [
      'Both DICGC notices dated 9 October 2026 list 22 November 2026 as the last date for claim/willingness submission to the respective bank. Both list 6 January 2027 for payment, subject to the bank submitting the claim list in the prescribed form and DICGC verifying the claim documents.',
      'The 22 November date in the bank-specific notices has passed. DICGC’s current FAQ says there is no cut-off date for willingness forms: depositors may submit them to the bank for onward submission to DICGC at any time, provided the bank is under AID when the form is submitted. The FAQ addresses willingness forms; it does not state that every supporting-document deadline or the bank’s claim-list submission timetable is extended.',
      'The latest published DICGC Banks Under AID list is dated 14 October 2026 and includes both banks. RBI’s 8 October press releases say the respective directions remain in force for six months from close of business on 8 October, subject to review. Depositors should confirm with the bank that it remains under AID at the time of submission. The DICGC press-release register, rechecked 23 November, still lists the 9 October notices and shows no later bank-specific extension or replacement notice.',
      'Each notice calls for officially valid identity documents, written willingness and alternate bank account details. The insurance ceiling is ₹5 lakh for deposits held in the same capacity and right.',
      'RBI’s separate directions restrict withdrawals at both banks from close of business on 8 October, subject to review. Loan set-off is permitted only under the conditions in the relevant directions.',
    ],
    actions: [
      'If you have not submitted the form, contact the bank’s CEO/administrator promptly. Ask whether the bank remains under AID and how to submit the signed willingness form, officially valid identity documents and alternate bank details. Keep a dated acknowledgement.',
      'DICGC’s FAQ says willingness forms have no cut-off while the bank remains under AID. Ask the bank whether a late form and its supporting documents can still be included in the claim list it sends to DICGC. Do not assume this guarantees inclusion in the current list or payment on 6 January.',
      'If you already submitted the documents, retain the acknowledgement and ask the bank to confirm whether your claim details are included in the list sent to DICGC.',
    ],
    limits: 'Checked 23 November 2026. Both bank-specific DICGC notices are dated 9 October and list 22 November as the last date for claim/willingness submission; that notice date has passed. DICGC’s FAQ says willingness forms may be submitted at any time provided the bank is under AID at the time of submission. The FAQ does not establish a blanket extension for every supporting document or the bank’s claim-list timetable. The latest published Banks Under AID list is dated 14 October and includes both banks; RBI’s directions dated 8 October state a six-month period from close of business that day, subject to review. Confirm the bank’s current AID status and handling of late documents directly with the bank. The 6 January 2027 payment date remains conditional on bank list submission and DICGC verification. No individual eligibility or payment is inferred.',
  },
  {
    slug: 'puducherry-cooperative-bank-dicgc-claim-december-2026',
    title: 'Puducherry Co-operative Urban Bank: DICGC lists 5 December for claim documents; payment date is conditional',
    summary: 'DICGC’s 22 October notice lists 5 December for claim/willingness submission and 19 January for conditional payment. Its FAQ separately says willingness forms may be submitted while the bank remains under AID; late supporting-document acceptance and claim-list inclusion are not guaranteed.',
    category: 'Bank deposits',
    checkedAt: '2026-11-27',
    publishedAt: '2026-11-15',
    announcementDate: '2026-10-22',
    eventDate: '2026-12-05',
    dateLabel: 'Claim/willingness date printed in notice (FAQ clarifies willingness forms)',
    source: 'https://dicgc.org.in/sites/default/files/2026-10/4b-press-release-english-and-hindi-puducherry-co-operative-urban-bank-ltd-puducherry-tamil-nadu.pdf',
    sourceLabel: 'DICGC Press Release 2026-2027/17 dated 22 October 2026',
    sourceLocation: 'English release, page 2: table row 1 and paragraphs 1–3',
    updateNote: '27 November 2026: rechecked DICGC’s official press-release register and corrected the primary PDF link to the current file linked by DICGC. The notice dates remain unchanged. DICGC’s FAQ confirms no cut-off for willingness forms only while the bank remains under AID; it does not establish late supporting-document acceptance or guaranteed claim-list inclusion/payment.',
    audience: 'Depositors of Puducherry Co-operative Urban Bank Ltd. in Puducherry. The DICGC notice and RBI direction concern this named bank only.',
    facts: [
      'DICGC’s bank-specific press release dated 22 October 2026 lists 5 December 2026 as the last date for claim/willingness submission to the bank, and 19 January 2027 as the payment date. The payment date is conditional on the bank submitting the depositor list in the prescribed form and manner within statutory timelines and DICGC verifying the claims. Checked 27 November 2026.',
      'The notice asks depositors to submit claims to the bank with officially valid identity document(s), written willingness, and alternate bank-account details. It says one willingness declaration applies to all deposit accounts held by a depositor at the bank. It states a maximum of ₹5 lakh in the same capacity and same right; this is not ₹5 lakh per account.',
      'DICGC’s current FAQ says there is no cut-off date for willingness forms, provided the bank is under All-Inclusive Directions (AID) when the form is submitted. This FAQ answer concerns willingness forms; it does not say that late supporting documents will be accepted, that a late file will be included in the current claim list, or that the 19 January payment date applies to late submissions.',
      'DICGC’s FAQ says deposits held in the same capacity and same right are aggregated, the ₹5 lakh cover includes principal and interest, and bank dues may be set off before the insured amount is determined. The bank-specific notice does not determine an individual depositor’s admissible amount.',
      'RBI’s separate directions took effect at close of business on 21 October 2026. They permit withdrawals up to ₹5,000 per depositor and allow loan set-off subject to the directions. RBI says the directions remain in force for six months, subject to review. This withdrawal limit is separate from DICGC’s deposit-insurance payment.',
      'DICGC’s claim-willingness portal states that final payment is made only after the bank verifies KYC documents under the claim-settlement procedure.'
    ],
    actions: [
      'If you are a depositor of the exact bank named, contact the bank or administrator through official channels now for the current willingness form and supporting-document requirements. The DICGC notice lists 5 December; keep a dated acknowledgement of what you submit.',
      'If the 5 December date passes before you complete the documents, contact the bank promptly. DICGC’s FAQ says willingness forms may be submitted while the bank remains under AID at the time of submission, but do not assume late supporting documents will be accepted or included in the current claim list; ask the bank to confirm its handling.',
      'Read DICGC’s current FAQ on deposit aggregation and set-off before estimating an amount. The ₹5 lakh ceiling is not per account and can be affected by balances held in the same capacity and right and by dues.',
      'Do not treat RBI’s ₹5,000 withdrawal limit as a DICGC payment or as a guarantee of immediate access to all deposits.'
    ],
    limits: 'Checked 27 November 2026. DICGC’s notice is dated 22 October; it lists 5 December for claim/willingness submission and 19 January 2027 for payment. The 19 January date is conditional on the bank submitting its depositor list within statutory timelines and DICGC verifying the documents. DICGC’s FAQ has no cut-off for willingness forms only, provided the bank remains under AID when the form is submitted; it does not establish late supporting-document acceptance, claim-list inclusion or payment on 19 January. The bank-specific notice gives no cutoff hour. RBI’s direction took effect on 21 October for six months, subject to review; the ₹5,000 withdrawal limit is separate. DICGC’s general ₹5 lakh cap applies per depositor per bank in the same capacity and same right, with accounts aggregated and principal/interest included; bank dues may be set off. No individual eligibility, admissible amount or payment is inferred.',
    additionalSources: [
      { url: 'https://www.dicgc.org.in/information-corner/press-release', label: 'DICGC: official press-release register' },
      { url: 'https://www.dicgc.org.in/FAQs', label: 'DICGC: deposit-insurance coverage, aggregation, set-off and AID willingness-form FAQ' },
      { url: 'https://www.dicgc.org.in/claim_willingness_form', label: 'DICGC: claim willingness portal; final payment follows bank KYC verification' },
      { url: 'https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2755&prid=63840', label: 'RBI: Puducherry Co-operative Urban Bank directions effective 21 October 2026' }
    ]
  },
  {
    slug: 'idfc-business-card-upi-rewards-october-2026',
    title: 'Three IDFC FIRST business cards: UPI rewards depend on the app',
    summary: 'From 26 October, the bank lists the higher rate on eligible UPI payments above ₹2,000 made in its own app.',
    category: 'Credit cards', checkedAt: '2026-11-15', eventDate: '2026-10-26', dateLabel: 'Revised UPI rewards effective',
    source: 'https://www.idfcfirst.bank.in/credit-card/micro-enterprise-credit-card',
    sourceLabel: 'IDFC FIRST Bank: Micro Enterprise credit card terms',
    sourceLocation: 'Rewards section and its effective-date footnote',
    additionalSources: [
      { url: 'https://www.idfcfirst.bank.in/credit-card/business-max-credit-card', label: 'IDFC FIRST Bank: Business Max rewards and effective date' },
      { url: 'https://www.idfcfirst.bank.in/credit-card/business-multiplier-credit-card', label: 'IDFC FIRST Bank: Business Multiplier and its FIRST Digital companion card' },
    ],
    audience: 'Holders of IDFC FIRST Bank’s Micro Enterprise and Business Max cards, and Business Multiplier holders using their complimentary FIRST Digital credit card for UPI.',
    facts: [
      'The three card pages list up to 3 points per ₹200 on eligible UPI payments above ₹2,000 via the IDFC FIRST Bank Mobile App. They list 1 point per ₹200 for eligible payments below ₹2,000 and for eligible UPI payments through other apps.',
      'The issuer values a point at ₹0.25. Business Multiplier’s UPI rules apply to its complimentary FIRST Digital card.',
    ],
    actions: [
      'For an eligible business UPI payment above ₹2,000, confirm that the correct card is selected in the bank app if you are counting on the higher rate.',
      'Check the points credited on your statement. Ask the bank about a payment of exactly ₹2,000 or one in an excluded category.',
    ],
    limits: 'The issuer pages give the effective date without a separate notice date. They describe the threshold as above or below ₹2,000, leaving the exact boundary unclear. Micro Enterprise’s page also lists insurance in both a reward row and an exclusion. Insurance reward treatment remains unverified.',
  },
  {
    slug: 'google-pay-flex-axis-rewards-october-2026',
    title: 'Google Pay Flex Axis: check the previous cycle before counting on 3.2% in Stars',
    summary: 'Axis’s 16 October promotion uses a ₹15,000 spend threshold, a prior-cycle ₹100 test and a combined 1,500-Star cap per reward cycle.',
    category: 'Credit cards', checkedAt: '2026-11-15', eventDate: '2026-10-16', dateLabel: 'Axis promotional rewards effective',
    source: 'https://www.axis.bank.in/docs/default-source/default-document-library/credit-card/terms-and-conditions-for-google-pay-flex-axis-bank-credit-card.pdf',
    sourceLabel: 'Axis Bank: Google Pay Flex Axis card terms',
    sourceLocation: 'Rewards Program exclusions, Accelerated Stars milestone table and Cycles, Fees and Charges',
    additionalSources: [{ url: 'https://support.google.com/pay/india/answer/16547967?hl=en', label: 'Google Pay Help: Flex Stars, eligible payments and redemption' }],
    audience: 'Existing Google Pay Flex Axis Bank Credit Card holders comparing rewards on eligible personal spending.',
    facts: [
      'With at least ₹100 of eligible net spend in the previous reward cycle, Axis lists 1.6% in Stars for eligible Google One members on up to ₹15,000 of current-cycle spend and 3.2% after crossing ₹15,000. For non-members the rates are 0.8% and 1.6%. The higher tier applies to all eligible spend in that cycle.',
      'Below ₹100 of eligible net spend in the previous cycle, the corresponding rates are 0.8% and 1.6% for eligible members, and 0.4% and 0.8% for non-members. The reward cycle runs from the 16th to the 15th.',
      'Eligible Google One members can earn 450 extra Stars for ₹3,000 in qualifying Google Pay bills and recharges and 250 extra Stars for ₹5,000 in qualifying Google Pay UPI food and grocery spend. Each bonus is available once per cycle. The combined cap is 1,500 Stars per reward cycle, including category bonuses.',
      'Google Pay values one Star at ₹1 when redeemed through its supported options. Google One memberships billed through third parties and family-group members are excluded from the membership benefit. Axis lists 15 October 2027 as the scheduled end of the promotion, subject to extension.',
    ],
    actions: [
      'Open Flex in Google Pay and check your previous cycle’s eligible spend, membership status and current Stars. Check that the payment method and merchant qualify before counting a category bonus.',
      'Use the reward-cycle dates when checking a threshold. Review Axis’s excluded categories, including rent, insurance and wallet spend, before budgeting for rewards.',
    ],
    limits: 'The dated Axis terms govern this Axis promotion. Google Pay’s help page uses “below ₹15,000”; the Axis milestone table includes exactly ₹15,000 in its lower tier. The announcement date was not established. SBI Card offers and Google’s device and subscription promotions have separate terms.',
  },
  {
    slug: 'pnb-680-day-regular-uttam-fd-rates-november-2026',
    title: 'PNB’s 680-day FD: compare regular and Uttam rates before locking in',
    summary: 'PNB lists 6.80% p.a. for the regular 680-day FD and 6.90% for eligible Uttam deposits. Uttam restricts early withdrawals.',
    category: 'Bank deposits', checkedAt: '2026-11-14', eventDate: '2026-11-05', dateLabel: 'Revised deposit rates effective',
    source: 'https://pnb.bank.in/Interest-Rates-Deposit.html',
    sourceLabel: 'Punjab National Bank deposit rate schedules',
    sourceLocation: 'Domestic term deposits below ₹3 crore, Domestic/NRO and Uttam tables and senior eligibility notes',
    additionalSources: [{ url: 'https://pnb.bank.in/pnb-uttam-deposit-scheme.html', label: 'PNB Uttam scheme terms and premature withdrawal exceptions' }],
    audience: 'Depositors comparing PNB’s regular domestic fixed deposits below ₹3 crore and the retail Uttam rate bracket for deposits above ₹1 crore and below ₹3 crore.',
    facts: [
      'At exactly 680 days, the regular domestic FD lists 6.80% p.a. for the general public, 7.30% for resident seniors and 7.55% for resident super seniors. At 444 days, the respective rates are 6.70%, 7.20% and 7.45%.',
      'For the retail Uttam bracket above ₹1 crore and below ₹3 crore, PNB lists 6.90%, 7.40% and 7.65% p.a. at 680 days for those same categories. Uttam is non-callable. PNB’s scheme terms list limited early-withdrawal exceptions, including death of a depositor and certain legal or regulatory directions.',
      'The senior category is age 60 to under 80. The super senior category starts at 80. PNB excludes NRO deposits from the domestic senior rate uplift.',
    ],
    actions: [
      'Match the exact number of days, deposit amount and age category against the bank’s booking quote.',
      'Before choosing Uttam for the extra 0.10 percentage point at 680 days, check whether you can leave the funds in place until maturity. For an existing FD, ask the bank for the early-closure proceeds before comparing them with a fresh booking.',
    ],
    limits: 'The rate table was updated on 5 November and gives the same effective date. A separate advance announcement date is unspecified. The figures are annual interest rates for the stated brackets. Bulk deposits and other PNB products have separate terms.',
  },
  {
    slug: 'federal-bank-bank-of-baroda-retail-fd-rates-november-2026',
    title: 'Federal Bank and Bank of Baroda FDs: check the exact tenure and rate',
    summary: 'Federal Bank lists 6.80% p.a. at 18 months. Bank of Baroda’s 555-day Golden Goal reaches 7.50% p.a. for eligible resident super seniors in the non-callable bracket.',
    category: 'Bank deposits', checkedAt: '2026-11-14', publishedAt: '2026-11-13', updateNote: '14 November: added Bank of Baroda’s non-callable Golden Goal rates, amount bracket and withdrawal terms.', eventDate: '2026-11-12', dateLabel: 'Retail rate schedules effective',
    source: 'https://www.federal.bank.in/deposit-rate',
    sourceLabel: 'Federal Bank resident term deposit rate table',
    sourceLocation: 'Resident Term Deposits effective from 12 November 2026, single deposits below ₹3 crore',
    additionalSources: [
      { url: 'https://bankofbaroda.bank.in/interest-rate-and-service-charges/deposits-interest-rates/fixed-deposits-callable-and-non-callable-upto-ten-crores', label: 'Bank of Baroda domestic retail and Baroda Advantage rate tables' },
    ],
    audience: 'Resident depositors comparing fresh retail fixed deposits or renewals below ₹3 crore, including those eligible for senior or super senior rates.',
    facts: [
      'Federal Bank’s resident table lists 6.80% p.a. for general depositors and 7.40% for senior citizens at exactly 18 months and from 2 years to under 3 years. Above 1 year to under 18 months and above 18 months to under 2 years, the corresponding rates are 6.55% and 7.15%.',
      'Federal Bank lists 6.00% for general depositors and 6.60% for seniors across 181–270 days.',
      'Bank of Baroda lists 6.85%, 7.35% and 7.45% p.a. for the callable 555-day bob Golden Goal deposit for general, resident senior and resident super senior depositors respectively. The corresponding 444-day bob Square Drive rates are 6.45%, 6.95% and 7.05%.',
      'For the non-callable 555-day Golden Goal in the Baroda Advantage table, the rates are 6.90%, 7.40% and 7.50% p.a. for general, resident senior and resident super senior depositors respectively. The table applies to a single deposit above ₹1 crore and below ₹3 crore.',
      'The Bank of Baroda schedule explicitly covers fresh deposits and renewals. Its standard one-year rate is 6.25% for general depositors and 6.75% for both resident senior categories.',
    ],
    actions: [
      'Match the exact maturity date, single deposit amount and age category against the bank’s current booking quote. Compare annual interest rates on the same payout basis.',
      'Before choosing the non-callable option for the extra 0.05 percentage point at 555 days, check whether you can leave the deposit until maturity. The bank’s schedule says premature withdrawal is unavailable for non-callable deposits.',
      'If you are considering closing an existing deposit early, check the interest payable for the actual time held and any premature-withdrawal penalty before comparing the proceeds with a fresh booking.',
    ],
    limits: 'Both linked tables specify an effective date of 12 November 2026. No separate announcement date is stated for these tables. Rates shown are annual interest rates. The 7.50% rate is specific to the non-callable Golden Goal bracket and resident super senior eligibility. Separate schedules apply to Federal Bank’s non-callable deposits, bulk deposits and certain non-resident deposits.',
  },
  {
    slug: 'sgb-2018-19-series-iii-final-redemption-november-2026',
    title: 'SGB 2018–19 Series III matures on 13 November at ₹14,024 per unit',
    summary: 'Check the bank account on record for the maturity credit. RBI’s final redemption price applies to units still held in this tranche.',
    category: 'Markets', checkedAt: '2026-11-13', announcementDate: '2026-11-12', eventDate: '2026-11-13', dateLabel: 'Final redemption date',
    source: 'https://www.rbi.org.in/scripts/bs_pressreleasedisplay.aspx/BS_PressReleaseDisplay.aspx?prid=63964',
    sourceLabel: 'RBI press release 2026–2027/1486',
    sourceLocation: '12 November release, paragraphs 1–2',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12181', label: 'RBI SGB guidelines, sections 5, 12, 13 and 18' },
      { url: 'https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/NOTI57_E08102018.PDF', label: 'Original RBI issue circular, issuance calendar and interest terms' },
    ],
    audience: 'Investors who still hold units of Sovereign Gold Bond 2018–19 Series III, issued on 13 November 2018.',
    facts: [
      'RBI announced on 12 November that the tranche matures on 13 November 2026 at ₹14,024 per unit. The price uses the average of the IBJA closing prices for 999-purity gold on 10, 11 and 12 November.',
      'RBI’s guidelines provide for maturity proceeds to be credited to the bank account on record without a claim to RBI. The original terms provide for the final interest instalment at maturity.',
    ],
    actions: [
      'Match the tranche on your holding record, multiply ₹14,024 by the units you still hold and check the registered bank account for the redemption credit.',
      'If the credit is missing or the bank details are outdated, contact your receiving office for certificate holdings or your depository participant for demat holdings. For Retail Direct holdings, use the service request option on the RBI Retail Direct portal.',
    ],
    limits: 'The ₹14,024 figure is the redemption price per unit for this tranche. Interest is calculated separately under the issue terms. RBI’s price release gives no intraday credit time.',
  },
  {
    slug: 'baroda-bnp-paribas-three-schemes-riskometer-october-2026',
    title: 'Three Baroda BNP Paribas schemes move to higher risk-o-meter levels',
    summary: 'The risk labels rise for Equity Savings, Income Plus Arbitrage Active FOF and Corporate Bond, based on their 31 October portfolios.',
    category: 'Mutual funds', checkedAt: '2026-11-13', announcementDate: '2026-11-09', eventDate: '2026-10-31', dateLabel: 'Portfolio assessment date', statusLabel: 'Clarification checked',
    source: 'https://www.barodabnpparibasmf.in/assets/download_documents/Disclosure_of_Changes_in_the_Scheme_Risk-o-meter_20776.pdf',
    sourceLabel: 'Baroda BNP Paribas Mutual Fund addendum 105/2026',
    sourceLocation: 'Page 1 compares the September and October portfolio risk levels. Page 2 gives the notice date',
    additionalSources: [{ url: 'https://www.barodabnpparibasmf.in/downloads/notice-cum-addenda', label: 'Baroda BNP Paribas Mutual Fund notice register' }],
    audience: 'Investors who hold or are considering any of the three named Baroda BNP Paribas Mutual Fund schemes.',
    facts: [
      'Baroda BNP Paribas Equity Savings Fund moves from Moderate to Moderately High.',
      'Baroda BNP Paribas Income Plus Arbitrage Active FOF moves from “Low to Moderate” to “Moderate”.',
      'Baroda BNP Paribas Corporate Bond Fund moves from “Low to Moderate” to “Moderate”.',
      'The addendum compares risk levels assessed on 30 September and 31 October 2026 and identifies only these three schemes.',
    ],
    actions: [
      'Match the full scheme name on your folio or order screen. Check the AMC’s latest risk label and portfolio before investing more, especially if you chose the fund for a lower risk level.',
      'If you are considering a switch, check the applicable exit load and tax treatment before placing an order.',
    ],
    limits: 'The AMC dated the notice 9 November and gives 31 October as the assessment date. It specifies no separate effective date or investor action deadline. The revised labels describe portfolio risk. The notice gives no special exit window.',
  },
  {
    slug: 'icici-card-replacement-insurance-inox-november-december-2026',
    title: 'ICICI cards: business fees effective; retail changes due in December',
    summary: 'The current issuer PDF confirms 25 November changes for listed business, corporate and purchase cards. Separate retail-card replacement, Priority Pass, insurance and INOX changes are scheduled for 11 and 15 December, with card-specific exceptions.',
    category: 'Credit cards',
    checkedAt: '2026-11-25',
    publishedAt: '2026-11-12',
    eventDate: '2026-11-25',
    dateLabel: 'Business-card changes effective; retail changes upcoming',
    updateNote: '25 November 2026, 16:24 IST: re-opened the current 11-page issuer notice on icici.bank.in. Pages 4–6 confirm the 25 November business/corporate/purchase-card rows; pages 1–2 confirm separate 11 and 15 December retail-card rows. The current retail MITC, updated 19 November 2026, independently confirms the 11 December replacement and Priority Pass charges and card-specific exceptions. The notice does not state a separate publication date. The earlier HOLD is removed; no all-card scope is inferred.',
    source: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/credit-card-charges-updated-notice.pdf',
    sourceLabel: 'ICICI Bank: credit-card features and charges notice (11-page PDF)',
    sourceLocation: 'PDF pages 1–2: 11 and 15 December retail-card changes and card lists; pages 4–6: 25 November business, corporate and purchase-card DCC/replacement rows. Cross-check: retail MITC updated 19 November 2026, pages 9–11 for replacement, Priority Pass and retail DCC rates.',
    additionalSources: [
      { url: 'https://www.icici.bank.in/managed-assets/docs/personal/cards/mitc_cc.pdf', label: 'ICICI Bank: retail credit-card MITC, last updated 19 November 2026' },
      { url: 'https://www.icici.bank.in/about-us/notice-board', label: 'ICICI Bank official notice board' },
    ],
    cardIds: ['amazon-pay-icici', 'icici-coral', 'icici-rubyx', 'icici-sapphiro', 'icici-hpcl-super-saver'],
    audience: 'ICICI retail cardholders whose exact variant appears in the replacement, Priority Pass, insurance or INOX rows, and business, corporate or purchase-card holders whose exact product appears in the 25 November rows.',
    facts: [
      'Checked 25 November 2026. The current 11-page issuer PDF does not state a separate publication/announcement date. Its first two pages list retail-card changes effective 11 and 15 December; pages 4–6 separately list business, corporate and purchase-card changes effective 25 November. The PDF title mentions December, so the later business-card pages must not be missed.',
      'Effective 25 November: for the business, corporate and purchase-card variants listed on PDF pages 4–5, DCC on international transactions performed in INR at international locations, and INR transactions with merchants located in India but registered abroad, changes from 1% to 3.50%. The notice says the revised DCC fee is aligned with the card’s forex markup. It is not a blanket change for all ICICI retail cards.',
      'Effective 25 November: the same listed business/corporate/purchase-card group has a replacement fee change from ₹200 to ₹300 plus GST. This is a separate row from the DCC change and does not establish a change for every ICICI business card.',
      'Effective 11 December: the general retail-card replacement fee changes from ₹200 to ₹300 plus GST. The current retail MITC updated 19 November confirms special replacement amounts for the three exceptions: ₹3,500 for Emeralde Private Metal, ₹3,500 for Times Black and ₹5,000 for 1838 Reserve; these are not treated as ₹300 cards.',
      'Effective 11 December: Priority Pass replacement changes from nil to ₹300 plus GST for the variants listed separately in the issuer notice and current MITC: Emeralde Private Metal, Emeralde Private, Emeralde, Sapphiro, Times Black, MakeMyTrip Signature, MakeMyTrip ICICI Bank Credit Card, Emirates Skywards Emeralde, Emirates Skywards Sapphiro, Adani One Signature, Parakram Select and Diamant World Mastercard. This separate list includes Emeralde Private Metal and Times Black even though they have special amounts in the general physical-card replacement row.',
      'Effective 15 December: complimentary air-accident and related insurance cover is listed for discontinuation on Emeralde Private Metal, Times Black, Emeralde, Emeralde Private, Diamant, Sapphiro and Rubyx. The separate Cancellation For Any Reason cover row names only Emeralde Private Metal, Times Black, Emeralde and Emeralde Private.',
      'Effective 15 December: a separate personal and air-accident insurance cover row names Parakram Select and Parakram. It is not the same cover row as the seven-card list above.',
      'Effective 15 December: the complimentary INOX benefit is listed for discontinuation on Rubyx, Coral, Expressions, Chennai Super Kings, MakeMyTrip Platinum, HPCL Super Saver, Emirates Rubyx, MakeMyTrip Signature and MakeMyTrip ICICI Bank Credit Card.',
      'The 19 November retail MITC lists its own product-specific DCC rates and exceptions. It is separate from the 25 November business/corporate/purchase-card table; do not apply the business-card 25 November DCC row to retail cards. The retail MITC lists 2% for Emeralde Private Metal, Emeralde Private and Emeralde; no DCC fee for MakeMyTrip ICICI Bank Credit Card (not Signature or Platinum); 1.49% for Times Black; 1.99% for Amazon Pay; no DCC fee for 1838 Reserve; and restricted foreign-currency transactions for PM SVANidhi.',
    ],
    actions: [
      'Match the exact card name and variant to the relevant issuer row. Do not rely on a generic ICICI brand name or assume every co-branded variant shares the same treatment.',
      'For a listed business/corporate/purchase card, check the card-specific forex markup and the final quoted amount before accepting an INR DCC conversion. The 25 November row applies only to the variants named in that business-card table.',
      'For a replacement after 11 December, check the physical-card replacement row separately from the Priority Pass replacement row; the exception lists and fees differ.',
      'If you rely on one of the named insurance covers or INOX benefit, check the current issuer/insurer terms for your exact card and ask how the date applies to an existing booking or claim. The notice alone does not determine an individual claim outcome.',
    ],
    limits: 'Checked 25 November 2026. The issuer notice does not state a separate announcement/publication date. The 25 November DCC and replacement changes are limited to the named business, corporate and purchase-card variants. The 11 December replacement and Priority Pass rows have separate product lists and fee exceptions; the current 19 November retail MITC supplies the special physical-card replacement amounts and retail DCC exceptions. The 15 December insurance and INOX withdrawals apply only to the named benefit/card rows. The documents do not specify treatment of an individual existing booking, insurance claim or prior transaction; no retroactive cancellation, claim eligibility, refund, compensation or blanket benefit removal is inferred. No reward valuation or card-ranking formula is changed.',
  },
  {
    slug: 'sebi-iepfa-niveshak-shivir-delhi-november-2026',
    title: 'Delhi investor help camp on 17 November: unpaid dividends and share records',
    summary: 'SEBI and IEPFA will offer in-person help with unpaid dividends, pending claims, nomination and share records. Bring government ID.',
    category: 'Markets', checkedAt: '2026-11-12', announcementDate: '2026-11-12', eventDate: '2026-11-17', dateLabel: 'Delhi help camp · 10 am to 4 pm IST',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1794478121235.pdf',
    sourceLabel: 'SEBI press release 71/2026',
    sourceLocation: 'Page 1 lists services and participants. Page 2 gives the venue, hours and identification guidance.',
    additionalSources: [{ url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2026/niveshak-shivir-to-be-held-on-november-17-2026-at-new-delhi_105731.html', label: 'SEBI announcement page' }],
    audience: 'Shareholders and their representatives who can attend in New Delhi and need help with unpaid dividends, shares or related records.',
    facts: [
      'The camp is on 17 November 2026 from 10 am to 4 pm at Jacaranda Hall, India Habitat Centre, Lodhi Road, New Delhi. SEBI specifies entry from Gate 3 on Vardhaman Marg.',
      'The organisers list help with unpaid dividends up to seven years, pending IEPFA claims, company KYC and nomination updates, transmission of securities and duplicate share certificates.',
    ],
    actions: [
      'Bring official government identification, as SEBI advises for shareholders and representatives.',
      'If you have them, keep the company name, folio or demat details and any pending claim reference handy so the relevant registrar can identify your case.',
    ],
    limits: 'SEBI announced the camp on 12 November. It was upcoming when checked the same day. The camp provides assistance. Resolution and eligibility depend on the case and the applicable process.',
  },
  {
    slug: 'sebi-digital-kyc-overseas-investors-december-2026',
    title: 'SEBI digital KYC from abroad: who can use the new process from 3 December',
    summary: 'Eligible overseas clients can complete digital KYC from a FATF-compliant country once the new process takes effect. Ask your intermediary which documents and verification steps it supports.',
    category: 'Markets', checkedAt: '2026-11-12', announcementDate: '2026-11-04', eventDate: '2026-12-03', dateLabel: 'Digital KYC framework effective',
    source: 'https://www.sebi.gov.in/legal/circulars/nov-2026/review-of-know-your-client-process-for-individual-person-resident-outside-india-clients_105603.html',
    sourceLabel: 'SEBI circular on KYC for individuals resident outside India',
    sourceLocation: 'Circular 25175/2026, paragraphs 3–5 on eligibility and verification and paragraphs 6–8 on scope and commencement.',
    additionalSources: [{ url: 'https://nsdl.com/nsdl/2026-11/2026-0179-Policy-SEBI%20circular%20on%20Review%20of%20Know%20Your%20Client%20process%20for%20individual%20Person%20Resident%20Outside%20India%20clients..pdf', label: 'NSDL circular with the full SEBI text attached' }],
    audience: 'Individual NRIs, OCI cardholders and foreign nationals who qualify as persons resident outside India and need securities KYC with a SEBI-regulated intermediary.',
    facts: [
      'From 3 December 2026, an intermediary may accept digital KYC from an eligible individual in a FATF-compliant country. The circular also covers re-KYC from a FATF-compliant country.',
      'The intermediary checks PAN and collects a passport copy, the OCI card where applicable, and proof of identity and current overseas address. Documents in another language require an attested English translation.',
      'If in-person verification is impractical, video verification requires an authorised official and checks on the client’s location. The intermediary can retrieve existing KYC records and may request more information where verification or due diligence requires it.',
    ],
    actions: [
      'Ask your intermediary whether it supports the process for your country and account type. Confirm the accepted documents, signature requirements and how to schedule video verification.',
      'Have your PAN, passport and current overseas address proof ready, plus your OCI card and Central KYC ID if applicable. Use the intermediary’s official channel to submit documents.',
    ],
    limits: 'The circular was issued on 4 November and checked on 12 November. The new process was upcoming at that check. Existing KYC rules continue for clients in FATF non-compliant countries and for KYC performed before commencement. Foreign nationals applying as Foreign Portfolio Investors follow the separate FPI framework. The circular permits digital submission and intermediaries still verify eligibility.',
  },
  {
    slug: 'invesco-overseas-fof-sip-pause-november-2026',
    title: 'Three Invesco overseas FoFs: existing SIP instalments are paused',
    summary: 'Invesco paused new registrations and existing instalments for three overseas FoFs from 3 November. Check your mandate before setting up a replacement SIP.',
    category: 'Mutual funds', checkedAt: '2026-11-12', announcementDate: '2026-11-03', eventDate: '2026-11-03', dateLabel: 'Systematic investment pause · close of business', statusLabel: 'Subscription restrictions',
    source: 'https://invescomutualfund.com/docs/default-source/addendum-pdf/75---notice---suspension-of-sips-etc---fof-overseas---nov-3-26.pdf',
    sourceLabel: 'Invesco Mutual Fund: 3 November notice and addendum',
    sourceLocation: 'Signed notice dated 3 November, including the target-scheme exception and existing instalment treatment.',
    additionalSources: [{ url: 'https://www.invescomutualfund.com/literature-forms/addendums', label: 'Invesco Mutual Fund: notices and addenda' }],
    audience: 'Investors with or considering Invesco India’s Invesco Global Equity Income, Invesco Pan European Equity or Invesco Global Consumer Trends Fund of Fund.',
    facts: [
      'From close of business on 3 November 2026, Invesco paused fresh SIP registrations and new STP and IDCW Transfer Plan registrations into these three schemes. For STP and IDCW Transfer Plan registrations, the restriction applies when a named scheme is the target.',
      'The pause also covers instalments of existing SIPs, STPs and IDCW Transfer Plans into the named schemes. Invesco says the registrations remain active in its system and are to resume when it lifts the suspension.',
      'The November notice cites the separate 29 September pause on lump-sum purchases and switch-ins. Redemptions, switch-outs, switches between plans or options within the schemes, and new or existing SWPs are outside the November pause.',
    ],
    actions: [
      'Check the exact scheme and transaction type in your folio. If an expected instalment was skipped, confirm the status of the mandate with Invesco or your platform.',
      'Before starting a replacement SIP, check whether your existing instruction can restart automatically when the pause is lifted. Confirm the latest AMC notice before submitting a fresh order.',
    ],
    limits: 'The signed notice is dated 3 November and was checked on 12 November. The pause runs until Invesco issues a revocation notice. The addendum gives no restart date.',
  },
  {
    slug: 'rbi-domestic-money-transfer-cash-limits-november-2026',
    title: 'RBI domestic money transfers: existing cash limits remain unchanged',
    summary: 'RBI’s 11 November Directions consolidate the 2011 and 2024 rules. The familiar cash pay-in and cash pay-out limits remain unchanged; this is not a limit hike.',
    category: 'Banking', checkedAt: '2026-11-20', publishedAt: '2026-11-11', announcementDate: '2026-11-11', eventDate: '2026-11-11', dateLabel: 'Directions effective immediately',
    updateNote: '20 November verification: the 2011 circular set the ₹10,000/₹25,000 cash pay-out cap and ₹5,000/₹25,000 BC/ATM cash pay-in cap; the 24 July 2024 review expressly kept all other instructions, including transaction limits, in force. The 11 November 2026 Directions repeat those limits and repeal the earlier circulars. No limit hike is being reported.',
    source: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0',
    sourceLabel: 'RBI Domestic Money Transfer Directions, 2026',
    sourceLocation: 'Circular RBI/DPSS/2026-27/476. Sections A–B cover commencement and applicability; C–D cover cash limits; G–H cover charges and grievances; I repeals the 2011 and 2024 circulars.',
    additionalSources: [
      { url: 'https://rbi.org.in/scripts/FS_Notification.aspx?Id=6750&Mode=0&fn=9', label: 'RBI circular dated 5 October 2011: original cash pay-out and cash pay-in limits' },
      { url: 'https://rbi.org.in/scripts/FS_Notification.aspx?Id=12707&Mode=0&fn=9', label: 'RBI circular dated 24 July 2024: retained all other 2011 instructions, including transaction limits, and excluded card-to-card transfers from the DMT framework' },
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62052', label: 'RBI Integrated Ombudsman Scheme, 2026' },
    ],
    audience: 'People sending cash to a beneficiary’s bank account or sending from a bank account to a recipient without one, including users of bank branches, Business Correspondents and ATMs.',
    facts: [
      'Cash pay-out: when a bank customer sends funds for a recipient without a bank account to collect in cash, the limit is ₹10,000 per transaction and ₹25,000 per month per beneficiary. The remitting bank records the beneficiary’s name and address.',
      'Cash pay-in: a walk-in customer at a bank branch can send up to ₹50,000 to a beneficiary’s bank account via NEFT. For cash pay-in through participating bank correspondents, ATMs or similar channels, the limit is ₹5,000 per transaction and ₹25,000 per month per sender.',
      'For cash pay-in, the remitting bank or its correspondent registers the sender using a verified mobile number and a self-certified officially valid document. Each transfer requires an additional authentication factor.',
      'These are not new limits. The 2011 circular already set the ₹10,000/₹25,000 cash pay-out cap and ₹5,000/₹25,000 BC/ATM cash pay-in cap; the 24 July 2024 review said all other 2011 instructions, including transaction limits, continued to apply. The 2026 Directions consolidate and repeal those two earlier circulars.',
      'Providers may set reasonable charges; RBI does not set one universal fee. Customer grievances under these Directions fall within the RBI Integrated Ombudsman Scheme, 2026, subject to that scheme’s conditions.',
      'Card-to-card transfers are excluded from the DMT Directions and remain governed by the rules for the respective payment instruments.',
    ],
    actions: [
      'Before travelling, identify whether the service is cash pay-out (cash collected by a recipient without a bank account) or cash pay-in (cash sent for credit to a bank account); the limits are different.',
      'Confirm that the branch or authorised agent offers the service you need, what identification to bring and what fee applies. The RBI Directions allow reasonable provider charges and do not promise a free service.',
      'Keep the transfer reference and receipt. If there is a problem, raise it with the provider and retain the complaint reference for any later escalation under the Ombudsman Scheme.',
      'Do not apply these DMT limits to UPI or card-to-card transfers; the Directions concern the specified domestic money-transfer services and expressly exclude card-to-card transfers.',
    ],
    limits: 'Checked 20 November 2026. RBI issued the Directions on 11 November with immediate effect. The transaction limits are unchanged from the 2011 framework and were expressly retained by the 2024 review; the 2026 Directions consolidate and repeal those earlier circulars. Providers may set reasonable charges. Card-to-card transfers are outside this DMT framework; no UPI limit change is asserted.',
  },
  {
    slug: 'motilal-oswal-conservative-fof-merger-november-2026',
    title: 'Motilal Oswal Conservative FoF: merger scheduled for 13 November',
    summary: 'The special exit-load-free window closed on 9 November. Check the receiving scheme and any active systematic instructions before the scheduled merger.',
    category: 'Mutual funds', checkedAt: '2026-11-10', announcementDate: '2026-10-08', eventDate: '2026-11-13', dateLabel: 'Merger scheduled · after close of business',
    source: 'https://nsearchives.nseindia.com/content/circulars/NMF76820.zip',
    sourceLabel: 'NSE archive: signed Motilal Oswal AMC addendum and NSE MF Invest circular (ZIP)',
    sourceLocation: 'Open Addendum .pdf, dated 8 October, especially sections 1–3. NMF76820.pdf is the NSE circular dated 9 October.',
    audience: 'Existing holders of Motilal Oswal Asset Allocation Passive Fund of Fund – Conservative or Motilal Oswal Multi Asset Passive Fund of Funds, including investors with active systematic instructions.',
    facts: [
      'The Conservative scheme is scheduled to merge into Motilal Oswal Multi Asset Passive Fund of Funds after close of business on 13 November 2026. The receiving scheme uses a dynamic allocation across equity, debt and commodities rather than the Conservative scheme’s debt-weighted allocation.',
      'The AMC’s optional exit-load-free window applied to existing holders of both schemes and closed at 3:00 pm IST on 9 November. Holders who did not opt out will continue in the receiving scheme.',
      'NSE MF Invest says it discontinues inflows and outflows for the merging scheme from 10 November and transfers registered SIP, XSIP, STP and SWP instructions to the receiving scheme after business hours on 13 November. These are NSE platform instructions.',
    ],
    actions: [
      'Match the exact scheme and plan on your statement. Read the receiving scheme’s allocation and risk disclosures and check the units and plan shown on your first statement after the merger.',
      'If you have a pending request or want to stop future instalments, ask your platform or the AMC which instructions will carry over and how to cancel or amend them. For demat holdings, check with your depository participant.',
    ],
    limits: 'The 8 October AMC notice and 9 October NSE circular were checked on 10 November. The merger was upcoming at that check. The expired special window does not establish current exit-load relief. Confirm channel-specific transaction availability, applicable exit load and tax treatment before a fresh transaction.',
  },
  {
    slug: 'hdfc-four-schemes-riskometer-october-2026-portfolio',
    title: 'Four HDFC schemes: check the revised risk-o-meter before investing',
    summary: 'Two schemes move to Very High risk; two move lower. These labels assess the portfolio as at 31 October 2026.',
    category: 'Mutual funds', checkedAt: '2026-11-09', announcementDate: '2026-11-06', eventDate: '2026-10-31', dateLabel: 'Portfolio assessment date', statusLabel: 'Clarification checked',
    source: 'https://files.hdfcfund.com/s3fs-public/2026-11/1377%20-%20Addendum%20-%20Change%20in%20riskometer%20of%20Schemes%20-%20as%20at%20October%2031%2C%202026.pdf?VersionId=RhrAiirkOqyESHtnSGnIMMyzS90YOUmf', sourceLabel: 'HDFC Mutual Fund: Risk-o-meter Addendum 1377', sourceLocation: 'Pages 1–2, existing/revised gauges and page 2 assessment/date paragraphs',
    additionalSources: [{ url: 'https://www.hdfcfund.com/statutory-disclosure/form-disclosures/addenda-notices', label: 'HDFC Mutual Fund: current addenda and notices' }],
    audience: 'Investors holding or considering any of the four named HDFC Mutual Fund schemes.',
    facts: ['HDFC Dynamic Term Fund: Moderately High → Moderate.', 'HDFC Multi-Asset Active FOF: High → Very High.', 'HDFC NIFTY SDL Plus G-Sec Jun 2027 40:60 Index Fund: Low to Moderate → Low.', 'HDFC Nifty LargeMidcap250 Plus 8-13 yr G-Sec 70:30 Index Fund: High → Very High.', 'The assessment uses each scheme’s portfolio as at 31 October. Benchmark risk-o-meters, other product-label details and other scheme terms remain unchanged.'],
    actions: ['Match your exact scheme, then read its latest portfolio and SID/KIM alongside the revised label before deciding whether it fits your time horizon and ability to bear losses.', 'If considering a switch, check applicable tax and exit-load consequences first. A risk-label revision alone is not a recommendation to transact.'],
    limits: 'Notice dated 6 November; checked 9 November. The portfolio assessment date is not a separate investment deadline. No separate commencement date or hour is specified. A lower label does not guarantee capital protection or returns. This notice concerns four schemes, not all HDFC funds. Ranking formulas remain unchanged.',
  },
  {
    slug: 'hdfc-base-expense-ratio-selected-plans-november-2026',
    title: 'HDFC Mutual Fund: selected plan expense ratios change on 16 November',
    summary: 'The notices cover Base Expense Ratios: ten Regular Plans fall; four Direct Plans rise and two fall. Check your exact scheme and plan.',
    category: 'Mutual funds', checkedAt: '2026-11-07', announcementDate: '2026-11-06', eventDate: '2026-11-16', dateLabel: 'Proposed BER changes effective',
    source: 'https://files.hdfcfund.com/s3fs-public/2026-11/Consolidated%20Notice%20for%20Expense%20change%2006-11-2026%20RP%20WEF%2016-11-2026.pdf?VersionId=PYeb5blXkxXtnOB2XjDe2x7HPp0ozMKa', sourceLabel: 'HDFC Mutual Fund: consolidated Regular Plan BER notice', sourceLocation: '6 November 2026, page 1, existing/proposed BER table',
    additionalSources: [
      { url: 'https://files.hdfcfund.com/s3fs-public/2026-11/Consolidated%20Notice%20for%20Expense%20change%2006-11-2026%20DP%20WEF%2016-11-2026.pdf?VersionId=3myPqgcpkTvfPnqxhhts8u_x8c0xZVPn', label: 'HDFC Mutual Fund: consolidated Direct Plan BER notice, 6 November' },
      { url: 'https://www.hdfcfund.com/statutory-disclosure/total-expense-ratio-of-mutual-fund-schemes/notices', label: 'HDFC Mutual Fund: current expense-ratio notices' },
    ],
    audience: 'Investors holding or considering the specific HDFC Mutual Fund schemes and plans listed below.',
    facts: [
      'Regular Plans, existing → proposed BER (%): HDFC Arbitrage Fund 0.80 → 0.76; HDFC BSE REITS and Commercial Real Estate Index Fund 0.85 → 0.80; HDFC Gilt Fund 0.70 → 0.65; HDFC Gold Silver Passive FOF 0.48 → 0.42; HDFC Medium Term Fund 1.11 → 1.08.',
      'Other listed Regular Plans, existing → proposed BER (%): HDFC Money Market Fund 0.35 → 0.32; HDFC Nifty Auto Index Fund 0.75 → 0.70; HDFC Nifty India Consumption Index Fund 0.69 → 0.66; HDFC Nifty India Digital Index Fund 0.71 → 0.68; HDFC Nifty500 Multicap 50:25:25 Index Fund 0.64 → 0.61.',
      'Direct Plans, existing → proposed BER (%): HDFC Banking & Financial Services Fund 0.73 → 0.76; HDFC Credit Risk Fund 0.86 → 0.89; HDFC Equity Savings Fund 0.82 → 0.85; HDFC Gold Silver Passive FOF 0.18 → 0.12; HDFC Large Cap Fund 0.83 → 0.82; HDFC Pharma and Healthcare Fund 0.70 → 0.76.',
    ],
    actions: ['Match both the scheme name and Direct/Regular Plan on your holding statement to the relevant notice. Check the latest disclosure again on or after 16 November before comparing ongoing costs.', 'If your platform shows a different expense figure, ask which components and disclosure date it uses. Consider any applicable exit load and tax before deciding to switch; these notices alone are not a reason to transact.'],
    limits: 'Upcoming when checked on 7 November. These are the proposed Base Expense Ratios (BER), not a verified all-in Total Expense Ratio (TER). The two notices cover only the named schemes and plans; they do not establish a blanket HDFC fee reduction or a change for other plans. Current rankings and fund calculations are unchanged.',
  },
  {
    slug: 'sri-guru-raghavendra-bank-rbi-directions-may-2027',
    title: 'Sri Guru Raghavendra Bank: RBI extends directions to 10 May 2027',
    summary: 'The six-month extension starts at close of business on 10 November 2026 and remains subject to review.',
    category: 'Bank deposits', checkedAt: '2026-11-07', announcementDate: '2026-11-06', eventDate: '2027-05-10', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63938', sourceLabel: 'RBI: Sri Guru Raghavendra Sahakara Bank Niyamitha directions extension', sourceLocation: '6 November 2026, release 2026-2027/1460, paragraphs 1–4',
    audience: 'Depositors and account holders of Sri Guru Raghavendra Sahakara Bank Niyamitha, Bengaluru.',
    facts: ['RBI extends the existing directions from close of business on 10 November 2026 to close of business on 10 May 2027, subject to review.', 'Other terms of the directive continue. RBI cautions against treating the extension as an indication of satisfaction with the bank’s financial position.'],
    actions: ['Check the bank’s current written instructions before planning a withdrawal or using the account for a payment.', 'Ask which conditions apply to your account and check for later RBI notices before relying on the stated end date.'],
    limits: 'The extension was upcoming when checked on 7 November. Account-specific withdrawal limits, deposit insurance eligibility and any payout process or date require separate verification.',
  },
  {
    slug: 'sgb-december-2026-premature-redemption-request-windows',
    title: 'Sovereign Gold Bonds: November request windows for three December redemptions',
    summary: 'RBI lists request windows opening on 6, 7 and 9 November for three specific SGB tranches.',
    category: 'Markets', checkedAt: '2026-11-06', announcementDate: '2026-08-21', eventDate: '2026-11-27', dateLabel: 'First listed request window closes', statusLabel: 'Availability checked',
    source: 'https://rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=63416', sourceLabel: 'RBI: SGB premature redemption calendar for October 2026 to March 2027', sourceLocation: '21 August 2026, release 2026-2027/938, table rows 1, 25 and 30',
    audience: 'Holders of SGB 2021–22 Series VIII, 2021–22 Series III or 2019–20 Series I who are considering premature redemption in December 2026.',
    facts: ['2021–22 Series VIII (issued 7 December 2021): requests from 6 through 27 November 2026, with premature redemption scheduled for 7 December 2026.', '2021–22 Series III (issued 8 June 2021): requests from 7 through 30 November 2026, with premature redemption scheduled for 8 December 2026.', '2019–20 Series I (issued 11 June 2019): requests from 9 November through 1 December 2026, with premature redemption scheduled for 11 December 2026.'],
    actions: ['Match the series and issue date to your holding. Ask the channel through which you hold the bonds for its submission process, applicable cutoff and acknowledgement.', 'Check RBI for revisions and the applicable redemption price announcement before relying on an amount.'],
    limits: 'At the 6 November check, the Series VIII window was scheduled to open that day. The other two windows were upcoming. RBI says unscheduled holidays can change the dates. The calendar does not specify a submission hour or a redemption price for these dates.',
  },
  {
    slug: 'hdfc-balanced-advantage-value-online-daily-sip-november-2026',
    title: 'HDFC Balanced Advantage and Value: online daily SIP minimum drops to ₹20',
    summary: 'From 2 November, the two schemes require at least 30 online daily SIP instalments instead of six.',
    category: 'Mutual funds', checkedAt: '2026-11-06', announcementDate: '2026-10-30', eventDate: '2026-11-02', dateLabel: 'Online daily SIP change effective',
    source: 'https://files.hdfcfund.com/s3fs-public/2026-10/1376%20-%20Addendum%20-%20Change%20in%20minimum%20application%20amount%20for%20SIP%20in%20Select%20Schemes.pdf?VersionId=sBTduv1w_8aGn00QHLvo0cgfJNfRxq1h', sourceLabel: 'HDFC Mutual Fund: Addendum 1376', sourceLocation: '30 October 2026, page 1, existing and revised provisions table',
    audience: 'Investors setting up an online daily SIP in HDFC Balanced Advantage Fund or HDFC Value Fund.',
    facts: ['From 2 November 2026, the minimum per daily instalment falls from ₹100 to ₹20, with ₹1 increments. The minimum number of instalments rises from six to 30.', 'At the stated minimums, the scheduled total is ₹600 under either set of terms. Other SIP terms remain unchanged.'],
    actions: ['Before registering, select the exact scheme and daily frequency, then confirm the minimum instalment count and debit schedule shown in the online form.', 'If you already have a daily SIP, check its registration details with your platform or the fund before assuming its amount or schedule has changed.'],
    limits: 'The addendum covers online daily SIPs in these two schemes. Physical transactions and other frequencies are outside its scope. It does not specify automatic changes to existing instructions. The separate HDFC covered-call and optional-exit notice has different terms and applies to a different pair of schemes.',
  },
  {
    slug: 'digital-life-certificate-campaign-november-2026',
    title: 'Digital Life Certificate Campaign 5: find pension submission help in November',
    summary: 'The 1–30 November campaign offers help with Jeevan Pramaan through camps and participating pension agencies.',
    category: 'Pensions', checkedAt: '2026-11-06', announcementDate: '2026-10-30', eventDate: '2026-11-30', dateLabel: 'Campaign ends', statusLabel: 'Campaign underway',
    source: 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2330361&lang=1&reg=3', sourceLabel: 'PIB: Nationwide Digital Life Certificate Campaign 5', sourceLocation: '30 October 2026 public announcement, release 2330361',
    additionalSources: [
      { url: 'https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2331689&lang=1&reg=3', label: 'PIB: SBI camps and branch assistance, 2 November' },
      { url: 'https://jeevanpramaan.gov.in/v1.0/misc/faq', label: 'Jeevan Pramaan: eligibility, submission and certificate status' },
      { url: 'https://jeevanpramaan.gov.in/v1.0/locatecentre/locate', label: 'Official Jeevan Pramaan centre locator' },
    ],
    audience: 'Pensioners and family members helping them submit a life certificate, especially people who need in-person assistance.',
    facts: [
      'The nationwide campaign runs from 1 to 30 November 2026. DoPPW announced camps across 2,000 cities and districts. Its 2 November update says SBI is running special camps across 115 cities and providing branch assistance.',
      'Eligible pensioners can use face authentication on a compatible smartphone or get help at a Jeevan Pramaan centre. The certificate is shared digitally with the pension disbursing agency and has a unique Pramaan ID.',
    ],
    actions: [
      'Confirm your certificate due date and accepted submission methods with your pension disbursing agency. If you want in-person help, use the official centre locator or ask your branch to confirm its local camp date and what to bring.',
      'Keep your Pramaan ID after generation. Check certificate status and ask the disbursing agency to confirm acceptance if there is any doubt. If you cannot use Jeevan Pramaan, ask the agency which alternative it accepts.',
    ],
    limits: '30 November is the campaign end date. Your certificate validity and submission deadline depend on the pension authority. Jeevan Pramaan eligibility depends on the authority being onboarded and the official FAQ conditions. Confirm local camp, doorstep availability and any applicable service charge with the provider.',
  },
  {
    slug: 'navi-fund-minimum-redemption-switch-out-november-2026',
    title: 'Navi Mutual Fund revises minimum redemption and switch-out for 11 schemes',
    summary: 'For investments made from 6 November 2026, the minimum is the lowest of ₹100, one unit or the account balance.',
    category: 'Mutual funds', checkedAt: '2026-11-05', announcementDate: '2026-11-05', eventDate: '2026-11-06', dateLabel: 'Effective for new investments',
    source: 'https://public-assets.prod.navi-tech.in/navi-website-assests/documents/November_05_2026_Change_in_minimum_redemption_amount_20261105123719.pdf', sourceLabel: 'Navi AMC: Notice cum Addendum No. 15 of 2026–27', sourceLocation: '5 November 2026, pages 1–2',
    audience: 'Investors making new investments from 6 November 2026 in the 11 Navi Mutual Fund schemes listed below.',
    facts: [
      'For both redemption and switch-out, the revised minimum is ₹100, one unit or the account balance, whichever is lower, with ₹1 increments thereafter. The previous redemption minimum was the lowest of ₹10, 10 units or the account balance per option.',
      'Seven schemes listed on page 1: Navi Nifty 50 Index Fund, Navi Nifty Next 50 Index Fund, Navi Nifty Bank Index Fund, Navi Nifty Midcap 150 Index Fund, Navi Nifty India Manufacturing Index Fund, Navi ELSS Tax Saver Nifty 50 Index Fund and Navi BSE Sensex Index Fund.',
      'Four schemes listed on page 2: Navi Nifty IT Index Fund, Navi Nifty 500 Multicap 50:25:25 Index Fund, Navi Total Stock Market US Specific Equity Passive FoF and Navi Nasdaq100 US Specific Equity Passive FoF.',
    ],
    actions: ['Before placing a small redemption or switch-out request, check the scheme, investment date and minimum shown for the request. Ask Navi AMC or your platform how it handles a request against a holding with purchases on both sides of 6 November.'],
    limits: 'Upcoming when checked on 5 November. The addendum applies to prospective investments from 6 November and keeps other scheme terms unchanged, including any applicable lock-in. It gives no processing rule for requests against a mix of older and newer units.',
  },
  {
    slug: 'pusad-urban-cooperative-bank-rbi-directions-february-2027',
    title: 'Pusad Urban Co-operative Bank: RBI extends directions to 7 February',
    summary: 'The extension runs from close of business on 7 November 2026 to close of business on 7 February 2027, subject to review.',
    category: 'Bank deposits', checkedAt: '2026-11-05', announcementDate: '2026-11-05', eventDate: '2027-02-07', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63924', sourceLabel: 'RBI: The Pusad Urban Co-operative Bank Ltd. directions extension', sourceLocation: '5 November 2026, press release 2026-2027/1446, paragraphs 1–4',
    audience: 'Depositors and account holders of The Pusad Urban Co-operative Bank Ltd., Pusad, Yavatmal district, Maharashtra.',
    facts: ['RBI announced the extension on 5 November. It runs from close of business on 7 November 2026 through close of business on 7 February 2027, subject to review.', 'The other terms of the existing directive continue. RBI cautions against reading the extension as an indication of satisfaction with the bank’s financial position.'],
    actions: ['Check the bank’s current written instructions before planning a withdrawal or relying on the account for a payment.', 'Ask the bank which conditions apply to your account and check for later RBI notices before relying on the stated end date.'],
    limits: 'The extension was upcoming when checked on 5 November. Account-specific withdrawal conditions and any deposit insurance eligibility or payout dates require separate confirmation.',
  },
  {
    slug: 'dehradun-urban-cooperative-bank-rbi-directions-february-2027',
    title: 'Dehradun Urban Co-operative Bank: RBI extends directions to 10 February',
    summary: 'The extension runs from close of business on 10 November 2026 to close of business on 10 February 2027, subject to review.',
    category: 'Bank deposits', checkedAt: '2026-11-05', announcementDate: '2026-11-05', eventDate: '2027-02-10', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63922', sourceLabel: 'RBI: Urban Co-operative Bank Limited, Dehradun directions extension', sourceLocation: '5 November 2026 release, paragraphs 1–4',
    audience: 'Depositors and account holders of Urban Co-operative Bank Limited, Dehradun.',
    facts: ['RBI announced the extension on 5 November. The three-month extension begins at close of business on 10 November 2026 and runs to close of business on 10 February 2027, subject to review.', 'The RBI release carries forward the other terms of the existing directive. RBI expressly cautions against treating the extension as an indication of satisfaction with the bank’s financial position.'],
    actions: ['Before planning a withdrawal or relying on the account for a payment, check the bank’s current written instructions and any later RBI notice.', 'Ask the bank to confirm which existing conditions apply to your account and retain the response for reference.'],
    limits: 'The extension was upcoming when checked on 5 November. This release establishes the extended period and continuation of existing terms. Account-specific limits and any deposit insurance claim or payout require separate confirmation.',
  },
  {
    slug: 'amex-november-2026-fees-and-service-dates',
    title: 'Amex November: cash-advance, fraud-dispute credit and sign-in rules',
    summary: "The 15 November credit-card MITC sets a 30-day overseas cash-advance limit and states that a notified fraudulent transaction is credited to the card account within 10 working days under its dispute policy. It separately describes due-date adjustments for specified refunds/reversals and credit-balance refund requests; no universal eligibility or cash-refund timeline is inferred.",
    category: 'Credit cards', checkedAt: "2027-01-02", publishedAt: '2026-10-24', updateNote: "2 January 2027: re-opened the official 15 November 2026 MITC PDF. Page 16 confirms that a notified fraudulent transaction is credited to the card account within 10 working days, and that the dispute case is closed within 30 days; if the dispute is not settled in the customer’s favour, the amount is debited back after written communication. This is a card-account credit under the fraud-dispute policy, not a cash refund or general credit-balance refund. The Consumer Experience Updates page was inaccessible in this check, so no new platform/service restoration claim is made. The separate credit-balance FAQ remains unverified and its ₹50,000 supporting-document detail stays on HOLD. 24 December 2026: the current Consumer Experience Updates page is now accessible and still lists the 15 November changes; the current issuer MITC is explicitly updated as of 15 November. No later issuer revision was found. The separate credit-balance FAQ could not be retrieved in this check, so the previously noted ₹50,000 supporting-document detail is on HOLD and is not presented as a universal requirement. No refund eligibility or processing timeline is inferred. 26 November: re-read page 15 of the current 15 November credit-card MITC. It contains two distinct provisions: eligible refunds/reversals can adjust the Minimum and Total Amount Due when received by the due date and payment has not been made; separately, an overpayment or merchant credit that leaves a credit balance should be followed by a refund request using the number on the card or Mobile App chat, with NEFT details ready. The MITC does not define which credits qualify for the due-date adjustment. Amex’s consumer credit-balance FAQ adds that, for an unclaimed balance greater than ₹50,000, the cardmember may be asked for a bank statement reflecting the last payment, payee name, bank account number and IFSC. The FAQ does not say these details are mandatory for every request. No blanket eligibility or processing timeline is inferred. 25 November: rechecked the 15 November credit-card MITC; it remains the current accessible issuer document. The Consumer Experience Updates page returned an HTTP 400 fetch error, so no additional restoration or service-availability claim is inferred. 19 November: added the credit-card-only eligible refund and reversal adjustment wording from the 15 November MITC; no eligibility, process or timeline inferred. 15 November: added the overseas cash advance limit, fees and domestic restriction, plus first sign-in and recovery steps. 14 November: added overseas replacement delivery and reporting guidance, overnight service windows and payment posting after 9 pm. 10 November: added verified cancellation channels and points-redemption guidance. 8 November: added overdue-payment points suspension, next-statement trigger and retained-points guidance. 6 November: added Select and Redeem statement-credit and minimum-payment guidance. 4 November: added card-specific EMI processing and benefit-enrolment windows; retained restoration conflict and original publication. 28 October: added service windows, statement timing and restoration-date conflict. 25 October: added milestone posting-date rules and separate reward balances. Original publication retained.", eventDate: '2026-11-15', dateLabel: 'Platform upgrade, payment posting and benefit changes effective',
    source: 'https://www.americanexpress.com/en-in/support/digital/consumer-experience-updates/', sourceLabel: 'American Express India: Consumer Experience Updates', sourceLocation: 'First-time sign-in walkthrough and login FAQs; Payments & Charges; MITC page 15 credit-balance refund request instruction and separate eligible refund/reversal adjustment; page 16 fraud-dispute card-account credit within 10 working days and 30-day case closure; cash advance fee on page 3 and drawal limits on page 14; Replacement Card Services; Temporary Service Disruptions; milestone, points, Select and Redeem, overdue-payment, waiver, supplementary-card and late-fee sections',
    additionalSources: [{ url: 'https://www.americanexpress.com/content/dam/amex/in/legal/mitc/Lending_MITC_English.pdf', label: 'Amex India: 15 November credit-card MITC, cash advance fee and drawal limits on pages 3 and 14, plus credit-balance refund and eligible refund/reversal clauses on page 15' }, { url: 'https://www.americanexpress.com/in/customer-service/faq.payments-statements-and-balance.claim-a-refund-of-the-credit-balance.html', label: 'Amex India: consumer credit-balance refund FAQ; additional details may be requested for unclaimed balances greater than ₹50,000' }, { url: 'https://rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13155', label: 'RBI credit-card directions, paragraph 23(5), late charges' }, { url: 'https://www.americanexpress.com/en-in/customer-service/card-cancellation/', label: 'Amex India: Card cancellation and remaining points' }, { url: 'https://www.americanexpress.com/content/dam/amex/en-in/benefits/rewards/membership-rewards/membership-rewards-terms.pdf', label: 'Amex India: Membership Rewards terms, cancellation and forfeiture' }, { url: 'https://www.americanexpress.com/in/customer-service/faq.how-do-i-report-a-lost-stolen-or-damage-card.html', label: 'Amex India: report a lost or stolen card' }],
    cardIds: ['amex-smartearn', 'amex-membership-rewards', 'amex-platinum-travel', 'amex-platinum-reserve'],
    audience: 'Existing Amex India cardholders and people planning supplementary-card applications.',
    facts: ['Amex’s credit-card MITC dated 15 November lists a cash advance limit every 30 days of ₹35,000 (or its equivalent) or 20% of the credit limit, whichever is lower. The MITC says cash withdrawals are temporarily suspended in India and the service remains available internationally.', 'The credit-card MITC lists a cash advance fee of 3.5% of the withdrawal, with a ₹250 minimum before applicable taxes. Interest on cash advances starts on the withdrawal date.', 'From 15 November, Amex asks returning users to start their first upgraded sign-in with their existing User ID and password, verify a one-time passcode sent to their registered mobile number or email, and set a new password.', 'Amex asks users to select a security question and create a four-digit Personal Security Key. The app offers an optional biometric passkey on supported devices. On the website, Amex says to sign in again with the existing User ID and new password and complete another OTP check.', 'For a card lost or stolen during international travel, Amex says replacement delivery follows its standard timeline from 10 November 2026, with an estimate of 7–10 business days.', 'Amex scheduled the Membership Rewards redemption pause from 6 pm IST on 14 November, with resumption expected at 6 am IST on 15 November.', 'The published Online Account access window for the app and website ran from midnight to 6 am IST on 15 November.', 'From 15 November 2026, payments made after 9 pm will appear in your Amex card account the following day. This is a posting rule. The separate 12–16 November display delay is part of the temporary platform transition.', 'From 12–15 November, Amex says its website will not accept Card cancellation requests. Its helpline, IVR and Amex Mobile App chat remain available for these requests.', 'Amex advises redeeming remaining Membership Rewards points before requesting Card closure. Its cancellation page says that after closure, eligible remaining points can only be redeemed for a Card account credit and are forfeited if unredeemed after 30 days. The programme terms condition post-cancellation redemption on having no outstanding amount due on the Card.', 'For Platinum Reserve, Platinum Travel, MRCC and SmartEarn credit cards: new EMI requests submitted 11–16 November are processed after 16 November; already-submitted requests need no repeat submission. Post-purchase EMI requests are unavailable 11–15 November.', 'The digital-services summary lists eligible Elite Tier and monthly milestone enrolment interruptions for 11–18 November. Elite Tier eligibility varies by card: Centurion and Platinum have their listed memberships; Platinum Reserve lists Accor Plus and Taj Epicure Plus. Monthly milestone enrolment applies to Platinum Reserve, Gold and MRCC.', 'For Centurion and Platinum, the Elite Tier FAQ says already-enrolled memberships and benefits continue. This does not resolve the conflicting restoration dates for new enrolments.', '11–16 November 2026: contact-detail and transaction-security changes, plus PIN viewing/changing, are unavailable.', '12–16 November: transactions, payments and points may appear late. Amex says this display delay itself causes no late-payment fee or milestone impact; purchases and payments continue.', 'Statements normally generated on 12–17 November will be available by 18 November. The usual statement date remains unchanged; pay by the due date shown.', 'From 15 November 2026, eligible milestone spend uses the posting date instead of the purchase date. A 30 November purchase posted in December counts towards December. Regular reward earning and already-earned milestone benefits remain unchanged.', 'For holders of multiple Basic Amex cards, Membership Rewards balances will be tracked separately by card. Transfers between cards permanently end on 15 November; do not assume balances can be combined for redemption.', 'The overdue-payment FAQ says that if the Minimum Amount Due remains unpaid through the next statement date, earning and redeeming Membership Rewards points stop from that next statement date until the overdue balance is paid. Existing points remain as they are; earning and redemption resume once that balance is paid. Amex treats different Card products separately: the suspension applies to the particular overdue Card.', 'From 15 November, the new Amex app lets eligible cardholders apply Select and Redeem points to the outstanding card balance as a whole. The minimum is 1,000 Membership Rewards points. Amex says a partial redemption still leaves the Minimum Amount Due payable. If points fully cover the Total Amount Due, Amex says no separate minimum payment is needed.', 'From 15 November 2026, Membership Rewards Credit Card (MRCC) loses the 50% annual-fee waiver tied to ₹90,000 membership-year spending.', 'Amex says its revised late-fee schedule applies to credit-card statements generated after 15 November. The MITC publishes fee bands against statement Total Amount Due. RBI paragraph 23(5) describes late charges on the amount outstanding after the due date. How Amex applies its bands when a partial payment changes the balance remains unverified.', 'New supplementary-card applications pause from 27 October; Amex asks applicants to apply before that date and complete by 3 November.', 'The 15 November 2026 credit-card MITC says eligible refunds and reversals received by the card payment due date, where payment has not been made by then, are adjusted towards the Minimum and Total Amount Due, including when the credit arrives after the statement is generated. The MITC does not state a separate commencement date for this clause.',
      'For billing and transaction disputes, the MITC says Amex applies a credit under its internal policy while it investigates and closes the case within 30 days. For a notified fraudulent transaction, Amex says it will credit the amount involved to the card account within 10 working days from customer notification. If the dispute is not settled in the customer’s favour, the disputed amount is debited back after written communication. This is a card-account credit under the fraud-dispute policy, not a cash refund or a general credit-balance refund.',
      'Separately, if an overpayment or merchant credit leaves a credit balance, the MITC instructs the cardmember to promptly request a refund by contacting the number on the back of the card or using the Mobile App chat, and to have NEFT details ready. This credit-balance refund instruction is distinct from the eligible-refund/reversal adjustment to Minimum and Total Amount Due.', "The separate Amex credit-balance FAQ that previously mentioned possible additional bank details for an unclaimed balance above ₹50,000 could not be retrieved on 24 December 2026; that detail is on HOLD and is not stated as a universal documentation requirement."],
    actions: ['Before relying on an Amex credit card for cash abroad, confirm your available cash advance limit and fees with Amex. Carry a backup cash-access method if you need one in India.', 'Update the official Amex app before signing in and have access to your registered mobile or email for the OTP. If you forgot your old sign-in details before completing setup, Amex directs you to its official Activate Card and Create Account flow to register again.', 'If your card is lost or stolen abroad, call Amex Customer Care promptly, particularly while online replacement requests are interrupted. Confirm the delivery address and estimated arrival with Amex. Carry another payment method if travelling.', 'If account access or redemptions are still unavailable after the published overnight window, check with Amex before relying on either service for a time-sensitive task.', 'Allow enough time for your payment method to process before your due date. Check that Amex has recorded the payment and keep the confirmation if the credit is delayed.', 'Before closing a Card, check which points Amex attributes to that Card and redeem eligible points where possible. If your balance changed unexpectedly, save the points activity and cancellation confirmation and ask Amex for a Card-level breakdown and the rule applied.', 'If planning EMI conversion, check the exact request type and processing date with Amex before relying on it for a payment plan. Keep confirmation of an existing request; do not submit a duplicate merely because processing is delayed.', 'If you plan to enrol in a hotel-tier or monthly milestone benefit, confirm eligibility and service availability with Amex.', 'For urgent help with limits, PIN or contact details during the service interruption, use official Amex support.', 'Keep payment confirmations during display delays; check actual payment status with Amex before repeating a payment, and follow the statement due date.', 'Allow time for milestone transactions to post before month-end and check posted activity; a purchase made before the deadline does not guarantee posting in that month.', 'Check each Basic card’s separate reward balance and applicable redemption rules before planning a combined-points redemption.', 'After using points for statement credit, confirm the credit has posted and check what remains payable by the due date. With a partial redemption, pay at least the Minimum Amount Due on time.', 'Check the Minimum Amount Due, payment due date and next statement date together. If already overdue, ask Amex to confirm the balance needed to clear the restriction and verify that your payment has posted. Do not assume payment later earns points for transactions made during the pause.', 'Review the official product-specific notice before relying on a fee waiver.', 'The supplementary-card completion date of 3 November has passed at this check. Confirm an existing application’s status with Amex; do not treat it as a new application window. Keep payments on schedule.', 'If an overpayment or merchant credit leaves a credit balance, the MITC says to promptly request a refund using the number on the back of the card or Mobile App chat, and to have NEFT details ready. This instruction is specific to a resulting credit balance and does not make every merchant credit eligible for the due-date adjustment.', 'For an unclaimed credit balance greater than ₹50,000, Amex says it may ask for a bank statement reflecting the last payment, payee name, bank account number and IFSC. Treat this as a conditional document request, not a mandatory list for every refund request.' ,
      'For the separate eligible-refund/reversal adjustment, check the updated Minimum and Total Amount Due and ask Amex whether the specific credit qualifies if unclear. Do not assume every merchant credit qualifies or ignore the amount shown as payable.',
      'For a suspected fraudulent card transaction, notify Amex promptly and keep the notification reference and timestamp. The MITC’s 10-working-day provision is a credit to the card account under its fraud-dispute policy, not a cash refund or general credit-balance refund.'],
    limits: "Checked 2 January 2027. The 15 November 2026 MITC remains the latest accessible issuer document; the Consumer Experience Updates page was inaccessible in this check. The MITC distinguishes an eligible refund/reversal adjustment to the amount due from a separate credit-balance refund request; it does not establish universal eligibility or a processing timeline. The separate FAQ containing the previously noted ₹50,000 documentation detail could not be retrieved in this check, so that detail is on HOLD. The 10-working-day provision is a card-account credit for notified fraudulent transactions under the dispute policy, not a general refund entitlement. Card-specific fees, points and exclusions remain card-specific; no blanket devaluation or refund entitlement is inferred.",
  },
  {
    slug: 'sebi-digital-accessibility-extension-january-2027',
    title: 'SEBI accessibility extension: three compliance steps due by 31 January 2027',
    summary: 'The 30 October circular extends auditor appointment, digital-platform accessibility audit and remediation; other provisions remain unchanged.',
    category: 'Markets', checkedAt: '2026-11-04', announcementDate: '2026-10-30', eventDate: '2027-01-31', dateLabel: 'Extended compliance deadline · no hour specified',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1793363799724.pdf', sourceLabel: 'SEBI circular HO/53/12/13(2)2026-ITD5-M2IPC/I/24856/2026', sourceLocation: '30 October 2026; page 1 addressees/references and page 2 paragraphs 3–4',
    additionalSources: [{ url: 'https://www.sebi.gov.in/legal/circulars/oct-2026/extension-of-timeline-with-respect-to-compliance-of-digital-accessibility-circulars_105523.html', label: 'Official SEBI circular landing page and issue date' }],
    audience: 'Investors, including persons with disabilities, using SEBI-regulated digital platforms, and regulated entities tracking accessibility compliance.',
    facts: ['SEBI extends three steps to 31 January 2027: appointment of an IAAP auditor, accessibility audit of digital platforms and remediation of audit findings.', 'The circular addresses regulated market institutions/intermediaries and named industry or supervisory bodies. It concerns their compliance timetable, not an investor application deadline.', 'Paragraph 4 keeps all other provisions of the referenced circulars unchanged and requires regulated entities to comply with them. The extension does not certify any platform as accessible.'],
    actions: ['If an accessibility barrier blocks a transaction, document the page/task and ask the provider for an accessible way to complete it and an issue reference.', 'Regulated entities should reconcile these three extended steps with the referenced circulars and their audit/remediation plan. Investors should confirm actual platform availability with their provider.'],
    limits: 'Notice issued 30 October, checked 4 November; the extended deadline is upcoming. No commencement hour or universal service-restoration date is specified. This guide does not infer suspension of every accessibility obligation, a new compensation/refund process or verified accessibility of a particular app. It does not independently restate earlier deadlines.',
  },
  {
    slug: 'hsbc-arbitrage-exit-load-october-2026',
    title: 'HSBC Arbitrage: shorter exit-load period has a systematic-investment exception',
    summary: 'For eligible new investments from 27 October, the 0.25% exit-load period falls from one month to 15 days. Earlier systematic enrolments retain their original load rules.',
    category: 'Mutual funds', checkedAt: '2026-10-31', announcementDate: '2026-10-26', eventDate: '2026-10-27', dateLabel: 'Revised exit load effective · prospective scope below',
    source: 'https://www.assetmanagement.hsbc.co.in/assets/documents/mutual-funds/en/ae626d60-d286-4ef3-a0fb-6db75813b7a9/notice-cum-addendum-change-in-exit-load%20in-hsbc-arbitrage-fund.pdf', sourceLabel: 'HSBC Mutual Fund: change in HSBC Arbitrage Fund exit load', sourceLocation: 'Notice dated 26 October 2026; page 1 comparison table and prospective/systematic-transaction paragraph; page 2 date',
    additionalSources: [{ url: 'https://www.assetmanagement.hsbc.co.in/en/mutual-funds/investor-resources', label: 'HSBC investor resources: notice listed on 26 October 2026' }],
    audience: 'HSBC Arbitrage Fund investors checking redemption or switch-out costs, particularly those with systematic transactions enrolled before 27 October 2026.',
    facts: ['The notice changes the exit-load period, not the 0.25% rate. Previously, redemption or switch-out on or before one month from allotment attracted 0.25%; after one month it was nil. The revised schedule charges 0.25% on or before 15 days from allotment and nil after 15 days.', 'The change applies prospectively to investments made on or after 27 October 2026. It does not retrospectively replace the load terms for earlier investments.', 'Systematic transactions enrolled before the effective date retain the load structure prevalent at enrolment. The notice expressly says the revision has no impact on them; a later instalment date alone does not establish the new 15-day rule.', 'Withdrawals under SWP may also attract exit load like other redemptions. The notice retains no-load exceptions for switches between plans/options within this scheme, units allotted through IDCW reinvestment and the segregated portfolio. Other SID/KIM terms remain unchanged.'],
    actions: ['Check the investment allotment date and, for systematic transactions, the enrolment date and applicable original load terms before placing a redemption or switch-out.', 'Ask HSBC Mutual Fund or its registrar to confirm the applicable load for each unit lot and systematic registration. Do not assume every instalment after 27 October qualifies for the new schedule.', 'Use the official SID/KIM and your transaction records when estimating proceeds; exit-load treatment alone does not establish tax treatment or make a redemption suitable.'],
    limits: 'Effective at the 31 October check; announced 26 October and effective 27 October are separate dates. This concerns HSBC Arbitrage Fund only. Nil exit load is not a tax exemption, guaranteed return or recommendation to redeem. No refund entitlement, retrospective repricing or change to other HSBC schemes is inferred. Rankings are unchanged.',
  },
  {
    slug: 'sgb-2021-22-series-vii-redemption-price-november-2026',
    title: 'SGB 2021-22 Series VII: ₹14,167 per unit for 2 November premature redemption',
    summary: 'RBI’s 30 October price announcement applies to this specific tranche’s upcoming 2 November redemption.',
    category: 'Markets', checkedAt: '2026-10-30', announcementDate: '2026-10-30', eventDate: '2026-11-02', dateLabel: 'Premature redemption due date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63897', sourceLabel: 'RBI: Press Release 2026-2027/1419', sourceLocation: '30 October 2026; tranche identification, due date and price paragraphs',
    audience: 'Holders of SGB 2021-22 Series VII, issued on 2 November 2021, checking an existing premature-redemption instruction.',
    facts: ['RBI sets ₹14,167 per unit for this tranche’s premature redemption due on 2 November 2026.', 'The price uses the average of IBJA’s 999-purity gold closing prices on 28, 29 and 30 October. It is not a market quote for every SGB series.'],
    actions: ['Match your holding’s series and issue date with the redemption instruction acknowledged by your servicing institution.', 'For a redemption already being processed, compare the per-unit price with your confirmation and ask the servicing institution about discrepancies.'],
    limits: 'Announced and checked 30 October; redemption remains upcoming on 2 November. The price notice does not establish that a fresh request can still be submitted, individual eligibility, payment timing, tax treatment or a refund process. It does not change other tranches’ prices, announce universal final maturity or recommend redemption.',
  },
  {
    slug: 'pnb-atm-crm-charges-november-2026',
    title: 'PNB November ATM/CRM charges: distinguish withdrawals from cardless deposits',
    summary: 'Since 1 November 2026, PNB’s revised ATM/CRM schedule is effective; free-transaction limits and exemptions depend on account and channel.',
    category: 'Debit cards', checkedAt: '2026-11-19', publishedAt: '2026-10-30', announcementDate: '2026-09-25', eventDate: '2026-11-01', dateLabel: 'Revised schedule effective', updateNote: '19 November: the current PNB public-notice index still lists the 25 September notice with its 1 November effective date. The PDF was not reopened in this pass; detailed terms are unchanged from the previous source review and no new fee amount is asserted.',
    source: 'https://www.pnb.bank.in/Public-Notices.aspx', sourceLabel: 'PNB: official public-notice index', sourceLocation: '25 September 2026 listing, “Revision in ATM/CRM service charges w.e.f. 01.11.2026”; NoticeDoc2026-09-25_114354903.pdf. The listing was rechecked; the PDF itself was not retrievable in this pass.',
    audience: 'PNB debit-card holders using PNB ATMs/CRMs and customers making cardless CRM deposits into PNB savings accounts.',
    facts: ['From 1 November, section A lists five successful financial transactions per month free at PNB ATMs/CRMs for savings/current accounts, followed by ₹20 per transaction plus applicable taxes. Non-financial transactions at PNB ATMs remain free for PNB customers.', 'Section A exempts staff/ex-staff, cards issued in Basic Saving Accounts, and defence personnel and pensioners from those charges. Do not carry these exemptions into every other section.', 'Section E lists cardless cash deposits into PNB savings accounts at PNB CRMs as nil during 10 am–4 pm business hours and ₹25 plus GST per transaction outside business hours. The notice’s outside-hours wording includes holidays and lists 4:01 pm–9:59 am.', 'Other-bank ATM fees, insufficient-funds failed withdrawals, Cash @PNB cardless withdrawals and interoperable deposits with a debit card are separately marked unchanged. They are not all free.'],
    actions: ['Open the linked notice index and select the exact ATM/CRM revision title. Check your account category, transaction method and applicable free allowance.', 'Before a cardless CRM deposit, confirm the displayed charge and business-hours treatment, especially on holidays. Keep the receipt if the posted charge differs.'],
    limits: 'Checked 19 November 2026. PNB’s current public-notice index still lists the 25 September notice and 1 November effective date. The underlying PDF was not reopened in this pass, so no detailed fee amount or account exception is newly verified here; existing published details remain from the prior official-notice review. Account type, ATM/CRM channel and transaction type matter. No blanket fee increase or new concession is inferred.',
  },
  {
    slug: 'axis-myzone-district-movie-spend-november-2026',
    title: 'Axis movie offers: ₹25,000 spend rule effective for MYZONE, NEO and PRIVILEGE; SELECT on hold',
    summary: 'The 1 November threshold is confirmed in three card-specific notices. SELECT’s current notice could not be retrieved, so its exact condition remains on hold.',
    category: 'Credit cards', checkedAt: '2026-11-19', publishedAt: '2026-10-26', eventDate: '2026-11-01', dateLabel: 'Movie eligibility rule effective',
    updateNote: '19 November: refreshed effective status and verified the MYZONE, NEO and PRIVILEGE PDFs. The SELECT PDF returned HTTP 403; its November condition is held rather than inferred from other card variants.',
    source: 'https://campaign.axis.bank.in/generic/terms-and-conditions-myzone.pdf', sourceLabel: 'Axis Bank: MYZONE card-specific revision notice', sourceLocation: 'November eligibility section, pages 1–2 for MYZONE, NEO and PRIVILEGE; SELECT PDF was not retrievable at the 19 November check.',
    additionalSources: [
      { url: 'https://campaign.axis.bank.in/generic/terms-and-conditions-neo.pdf', label: 'NEO: BookMyShow spend rule and exclusions, pages 1–2' },
      { url: 'https://campaign.axis.bank.in/generic/terms-and-conditions-privilege.pdf', label: 'PRIVILEGE: District spend rule and exclusions, pages 1–2' },
      { url: 'https://campaign.axis.bank.in/generic/terms-and-conditions-select.pdf', label: 'SELECT: official notice URL; retrieval returned HTTP 403, so its November condition remains HOLD' },
    ],
    audience: 'Axis MYZONE, NEO and PRIVILEGE cardholders using the listed movie offers. SELECT cardholders should confirm their current condition directly with Axis; this guide does not assert the SELECT threshold.',
    facts: [
      'Effective 1 November 2026, MYZONE and PRIVILEGE require ₹25,000 eligible spend in the previous 3 months for the District buy-one-get-one offer. NEO requires ₹25,000 for its 10% instant BookMyShow discount, capped at ₹100.',
      'For MYZONE, NEO and PRIVILEGE, Axis says only transactions settled during the preceding 3 calendar months count. Settlement date may differ from transaction date and can take up to 5 working days; eligible spends can be viewed in billed transactions through Net Banking and Mobile Banking.',
      'For a newly issued card, the minimum-spend condition is waived for the month of issuance and the following 3 calendar months. An upgrade is not treated as new issuance; an additional card alongside an existing relationship is. Spends are considered at account level.',
      'Interest, fees, charges, reversals, refunds and other bank-related dues do not count as eligible spend. For EMI transactions, only the monthly instalment billed in the statement cycle counts, not the full transaction value.',
      'The current SELECT card-specific PDF returned HTTP 403 at the 19 November check. Its November eligibility condition remains HOLD and is not included in the confirmed scope.',
    ],
    actions: [
      'Check eligible settled spend in Axis Net Banking or Mobile Banking for the exact card variant; the transaction date may differ from the settlement date.',
      'Allow up to 5 working days for settlement near the threshold and check the billed-transaction view before relying on eligibility.',
      'Use the exact card’s prevailing terms for ticket count, discount cap and booking availability; the spend threshold does not guarantee a ticket or slot.',
      'SELECT cardholders should confirm the current rule with Axis; do not assume the same threshold from the other variants.',
    ],
    limits: 'Checked 19 November 2026. The three retrieved issuer PDFs state an effective date of 1 November 2026; no separate announcement date is stated. They use “previous 3 months” and specify that only transactions settled in the preceding 3 calendar months count. The SELECT PDF was not retrievable and remains HOLD. Ticket quotas, offer caps and booking availability remain card-specific. No blanket Axis card devaluation or ranking change is claimed.',
  },
  {
    slug: 'sgb-2019-20-series-vi-redemption-price-october-2026',
    title: 'SGB 2019-20 Series VI: ₹14,213 per unit for 30 October premature redemption',
    summary: 'RBI’s price applies to the named tranche’s 30 October redemption, separately from the earlier Series I update.',
    category: 'Markets', checkedAt: '2026-10-30', announcementDate: '2026-10-29', eventDate: '2026-10-30', dateLabel: 'Premature redemption due date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63884', sourceLabel: 'RBI: Press Release 2026-2027/1406', sourceLocation: '29 October 2026; tranche, due date and price paragraphs',
    audience: 'Holders of SGB 2019-20 Series VI, issued on 30 October 2019, checking an existing premature-redemption instruction.',
    facts: ['RBI announces ₹14,213 per unit for this tranche’s premature redemption due on 30 October 2026.', 'The price uses IBJA’s 999-purity gold closing prices on 27, 28 and 29 October. It is not a market quote for every SGB series.'],
    actions: ['Match the series and issue date against your holding and acknowledged instruction.', 'For a redemption already being processed, compare the per-unit price with your confirmation; ask your servicing institution about discrepancies.'],
    limits: 'Announced 29 October; checked 30 October, the due date. This price notice does not establish that a fresh request can still be submitted, individual eligibility, payment time, tax treatment or a refund process. It does not announce final maturity of all SGBs or recommend redemption.',
  },
  {
    slug: 'irinjalakuda-town-bank-rbi-directions-january-2027',
    title: 'Irinjalakuda Town bank: existing RBI directions extended to 30 January',
    summary: 'Customers should check continuing account conditions before assuming restrictions end on 30 October.',
    category: 'Bank deposits', checkedAt: '2026-10-30', announcementDate: '2026-10-29', eventDate: '2027-01-30', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63881', sourceLabel: 'RBI: Press Release 2026-2027/1404', sourceLocation: '29 October 2026; extension and unchanged-conditions paragraphs',
    audience: 'Depositors and customers of The Irinjalakuda Town Co-operative Bank Ltd., Kerala.',
    facts: ['RBI extends the existing directions for three months from close of business on 30 October 2026 to close of business on 30 January 2027, subject to review.', 'Other conditions remain unchanged. RBI says the extension does not itself imply satisfaction with the bank’s financial position.'],
    actions: ['Before planning an account transaction, ask the bank to confirm the conditions applicable to it.', 'Check later RBI notices before relying on the January end date.'],
    limits: 'Announced 29 October and checked 30 October; the new period starts at close of business on 30 October. Underlying withdrawal limits and account-specific eligibility are not reconciled here. No new insurance-claim window, payout entitlement, refund process or unrestricted access on 31 January is established.',
  },
  {
    slug: 'edelweiss-overseas-paused-sips-healthcare-reopening-2026',
    title: 'Edelweiss: six funds’ paused SIPs close; Healthcare reopening is separate',
    summary: 'Check your systematic registration: the six-fund closure does not apply to the Healthcare fund’s planned November reactivation.',
    category: 'Mutual funds', checkedAt: '2026-10-29', announcementDate: '2026-10-21', eventDate: '2026-11-20', dateLabel: 'Healthcare paused SIP/STP reactivation scheduled', statusLabel: 'Subscription restrictions',
    source: 'https://www.edelweissmf.com/Files/MF/Downloads/NoticeCumAddendum/NoticeCumAddendum/Reopening_of_subscriptions_in_designed_scheme_21102026164232.pdf', sourceLabel: 'Edelweiss Mutual Fund: 21 October 2026 addendum', sourceLocation: 'Page 1: reopening, paused registrations and six-scheme list',
    additionalSources: [{ url: 'https://www.edelweissmf.com/Files/MF/Downloads/NoticeCumAddendum/NoticeCumAddendum/Restriction_on_existing_subscriptions_in_the_Designated_Schemes_of_Edelweiss_Mutual_Fund_06082026174642.pdf', label: '6 August notice: existing SIP/STP suspension from close of business 11 August' }, { url: 'https://www.edelweissmf.com/downloads/notice-cum-addendum', label: 'AMC current notice index' }],
    audience: 'Investors with paused SIP/STP registrations in the six named Edelweiss overseas schemes or the Healthcare index fund.',
    facts: ['The 21 October notice permanently closes the previously paused SIPs/STPs in Edelweiss ASEAN Equity Off-shore Fund, Greater China Equity Off-shore Fund, US Technology Equity Fund of Fund, Emerging Markets Opportunities Equity Offshore Fund, Europe Dynamic Equity Offshore Fund and US Value Equity Off-shore Fund. These paused instructions will not restart.', 'Separately, fresh lump-sum, SIP and STP subscriptions in Edelweiss MSCI India Domestic & World Healthcare 45 Index Fund reopen from 26 October 2026.', 'Healthcare’s previously paused SIPs/STPs are scheduled for reactivation on 20 November 2026, subject to applicable overseas investment limits. This remains upcoming at the check date.'],
    actions: ['Match the exact scheme and registration in your AMC/RTA account. Ask whether an instruction is closed, paused or active before relying on the next instalment.', 'Check processing status before creating another instruction to avoid unintended duplicate investments.'],
    limits: '21 October is the notice date; no separate six-fund closure implementation time is stated. Closure concerns paused registrations, not cancellation of existing units. Do not infer reopening of the other six funds, guaranteed debits, redemption restrictions or an investment recommendation.',
  },
  {
    slug: 'standard-chartered-federal-migration-consent-checklist-2026',
    title: 'SC to Federal: check replacement-card consent separately from balance transfer',
    summary: 'Received a Standard Chartered migration-consent notice? Your choice about a replacement card does not cancel an outstanding balance.',
    category: 'Credit cards', checkedAt: '2026-10-29', eventDate: '2026-10-29', dateLabel: 'Migration FAQs checked · individual dates vary', statusLabel: 'Phased migration',
    source: 'https://www.sc.bank.in/migration-accept-emailfaq/', sourceLabel: 'Standard Chartered: migration-consent FAQ', sourceLocation: 'Questions 4–9: consent, payment, no response and decline scenarios',
    additionalSources: [{ url: 'https://www.federal.bank.in/credit-cards-welcome-info', label: 'Federal Bank: migration welcome page and general FAQs' }],
    audience: 'Standard Chartered credit-card holders who have received an individual migration-consent SMS or email concerning Federal Bank.',
    facts: ['SC’s FAQ separates replacement-card consent from account transfer: declining a new Federal card does not stop transfer of the existing account and outstanding balance.', 'Without consent and without further usage in the specified consent period, the FAQ says no replacement card is issued; the balance still transfers and must be repaid. Paying the outstanding is not treated as consent.', 'Continued card usage after the date in your communication can count as consent. An explicit decline has a separate exception: the FAQ says later usage does not override that rejection.', 'Federal’s general welcome page says no action is required for now and promises further communications. It does not resolve your individual consent cutoff or override a specific SC notice.'],
    actions: ['Find your own bank communication and its date before deciding or using the card further. Ask the banks to reconcile conflicting instructions for your account.', 'Keep statements and consent acknowledgements. Continue following verified payment instructions; confirm the servicing bank and payment route through official channels when migration occurs.'],
    limits: '29 October is the verification/publication date, not a common migration or consent deadline. Announcement date and each holder’s cutoff were not established. SC says declining ends associated SC benefits upon migration; do not extrapolate Federal’s general reward-preservation claim to a declined replacement. Universal replacement eligibility, delivery date, reward conversion and refunds remain unverified. No legal conclusion, debt waiver or ranking change is inferred.',
  },
  {
    slug: 'lokapavani-sonpeth-rbi-directions-january-2027',
    title: 'Lokapavani and Sonpeth banks: existing RBI directions extended to 30 January',
    summary: 'Both 28 October notices extend existing directions beyond 30 October. They do not announce unrestricted account access or a new insurance-claim window.',
    category: 'Bank deposits', checkedAt: '2026-10-28', announcementDate: '2026-10-28', eventDate: '2027-01-30', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63878', sourceLabel: 'RBI: Lokapavani extension, Press Release 2026-2027/1400', sourceLocation: '28 October 2026; paragraphs 2–4',
    additionalSources: [{ url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63875', label: 'RBI: Sonpeth extension, Press Release 2026-2027/1397' }, { url: 'https://www.dicgc.org.in/sites/default/files/2025-07/6b-press-release-english-and-hindi-lokapavani-mahila-sahakari-bank-niyamitha-mandya_0.pdf', label: 'DICGC: historical Lokapavani notice dated 31 July 2025, English page 2' }],
    audience: 'Depositors and customers of Lokapavani Mahila Sahakari Bank Niyamitha, Mandya, Karnataka, and Sonpeth Nagari Sahakari Bank Maryadit, Sonpeth, Dist. Parbhani.',
    facts: ['RBI extends each bank’s existing directions for three months from close of business on 30 October 2026 to close of business on 30 January 2027, subject to review.', 'Other terms and conditions remain unchanged. RBI says an extension does not itself imply satisfaction with the bank’s financial position.', 'For Lokapavani only, the linked DICGC notice is dated 31 July 2025. Its claim/willingness date is 13 September 2025 and its scheduled payment date is 28 October 2025. Those are historical dates, not new 2026 deadlines or evidence that every claim was paid.'],
    actions: ['Before planning an account transaction after 30 October, ask your bank to confirm the current conditions applicable to it.', 'Check later RBI notices before relying on the January end date. For an existing insurance claim, verify your individual status with your bank or DICGC.'],
    limits: 'The extension is announced and checked on 28 October; its new three-month period begins at close of business on 30 October. Underlying withdrawal limits and account-specific eligibility have not been reconciled here. No fresh claim window, payout entitlement, refund process or unrestricted access on 31 January is established. The historical DICGC document concerns Lokapavani only; do not apply its dates to Sonpeth.',
  },
  {
    slug: 'indusind-debit-card-festive-rewards-november-2026',
    title: 'IndusInd debit cards: check festive voucher eligibility before 15 November',
    summary: 'Shop Plus rewards require eligible spending plus both POS and online transactions. They are vouchers, not cashback.',
    category: 'Debit cards', checkedAt: '2026-10-28', eventDate: '2026-11-15', dateLabel: 'Offer period ends', statusLabel: 'Limited-time offer',
    source: 'https://www.indusind.bank.in/in/en/personal/offer-tnc/festive-offers-tnc.html', sourceLabel: 'IndusInd Bank: festive debit-card terms', sourceLocation: 'Offer B, shared eligibility, exclusions and Shop Plus validity clauses',
    audience: 'Holders of active IndusInd RuPay, Visa or Mastercard debit cards.',
    facts: ['Offer B runs 15 October–15 November 2026: eligible cumulative spends of ₹25,000–below ₹50,000 receive ₹500; ₹50,000–below ₹1 lakh receive ₹1,500; ₹1 lakh or more receives ₹4,000 in Shop Plus points, capped at 4,000 per qualified card.', 'At least two POS and two online transactions of ₹2,000 or more each are required. Purchases must be made and settled within the offer period.', 'ATM, reversed/refunded purchases, fuel, wallets, insurance, loan/credit-card payments, taxes, government services and listed quasi-cash, utility/OTT MCCs are excluded. Consult the full MCC table.', 'Posting is due by 31 December; account and card must remain active. The separate top-spender contest is not an assured reward.'],
    actions: ['Check already-planned purchases against both transaction counts and eligible cumulative spend; do not spend extra solely for a voucher.', 'Keep transaction and settlement records. After posting, confirm your displayed expiry with the bank before redeeming.'],
    limits: 'Checked 28 October; announcement date unestablished. Terms say both three months from posting and 31 March 2027: exact expiry remains HOLD. Do not assume every early credit lasts until March. Brand redemption terms apply; this guide covers Offer B, not the separate contactless offer. No credit-card ranking change.',
  },
  {
    slug: 'sbi-card-transport-fuel-fees-december-2026',
    title: 'SBI Card December fees: transport is per transaction; fuel is per billing cycle',
    summary: 'From 1 December 2026, SBI Card applies 1% fees to individual transport transactions above ₹30,000 and total billing-cycle fuel spends above ₹50,000; the fuel fee is calculated on total cycle fuel spend once the threshold is crossed.',
    category: 'Credit cards',
    checkedAt: '2026-12-01',
    publishedAt: '2026-10-28',
    announcementDate: '2026-10-27',
    eventDate: '2026-12-01',
    dateLabel: 'Fees effective from',
    updateNote: '1 December 2026 recheck: SBI Card’s current MITC states that both fees are effective from today. The public customer-notice index no longer exposes the earlier 27 October notice, so that announcement date is retained from the prior archived research record rather than claimed as currently listed. Transport is tested per transaction; fuel is tested against total eligible spend in the card billing cycle. The MITC example shows ₹25,000 + ₹15,000 + ₹20,000 = ₹60,000 in fuel spend and a ₹600 fee. The published rows do not specify product-specific exemptions, fee caps, reversal rules or first-cycle transition treatment.',
    source: 'https://www.sbicard.com/en/most-important-terms-and-conditions.page', sourceLabel: 'SBI Card: current MITC for transportation and fuel fees effective 1 December 2026', sourceLocation: 'Current MITC, sections G/H: transportation and fuel fee clauses and fuel-spend illustration. The customer-notice index was rechecked on 1 December but no longer displays the earlier 27 October notice; that original notice date is retained from the previous archived research record.',
    additionalSources: [{ url: 'https://www.sbicard.com/en/customer-notices.page', label: 'SBI Card current customer-notice index; rechecked 1 December 2026, original 27 October notice no longer visible' }],
    cardIds: ['cashback-sbi', 'tata-neu-infinity-sbi', 'tata-neu-plus-sbi', 'flipkart-sbi', 'bpcl-sbi-octane', 'bpcl-sbi', 'sbi-miles', 'sbi-miles-prime'],
    audience: 'SBI Card holders whose transport transactions may exceed ₹30,000 or whose eligible fuel transactions may exceed ₹50,000 in a billing cycle.',
    facts: ['Effective from 1 December 2026, each individual transportation transaction exceeding ₹30,000 under MCCs 4111, 4784 or 4131 attracts a 1% fee on that transaction amount. This is not a cumulative monthly threshold.', 'If eligible fuel transactions under MCCs 5172, 5541, 5542 and 5983 together exceed ₹50,000 in a billing cycle, 1% is charged on total fuel spend for that cycle, not only the amount above ₹50,000. The MITC illustration uses ₹25,000, ₹15,000 and ₹20,000 transactions: ₹60,000 total fuel spend produces a ₹600 fee.', 'The current MITC separately describes acquiring-bank fuel surcharge and product-specific surcharge waivers. Those are distinct from the new issuer fee; no offset or waiver is assumed.'],
    actions: ['For transactions dated 1 December 2026 or later, compare each transport transaction separately with the ₹30,000 threshold and aggregate eligible fuel transactions by card billing cycle against ₹50,000.', 'Check the merchant category code shown for the transaction and the statement cycle used by SBI Card. MCC classification is determined by the payment network and can change.', 'If a fee appears inconsistent with the published thresholds, ask SBI Card for an itemised explanation using the transaction date, amount and MCC. Check the exact card terms and applicable taxes; do not assume an existing fuel-surcharge waiver offsets this separate fee.'],
    limits: 'Checked 1 December 2026. The prior research record dates the original notice to 27 October 2026; the current customer-notice index no longer exposes that item, so the announcement date is retained from that earlier record. The current SBI Card MITC independently states that the transportation and fuel fees are effective from 1 December 2026. Transport: 1% of each individual transaction above ₹30,000 under MCCs 4111, 4784 and 4131. Fuel: if eligible transactions under MCCs 5172, 5541, 5542 and 5983 exceed ₹50,000 in a billing cycle, 1% applies to total cycle fuel spend; the MITC example calculates ₹600 on ₹60,000. Payment-network MCC classification may change. The issuer document does not specify product-specific exemptions, fee caps, reversal rules or first-cycle transition treatment. The general MITC tax clause remains applicable, but no specific tax-inclusive amount is inferred. No reward-rate cut or card-ranking formula change is claimed.',
  },
  {
    slug: 'sgb-2020-21-series-i-redemption-price-october-2026',
    title: 'SGB 2020-21 Series I: ₹14,159 per unit for 28 October premature redemption',
    summary: 'RBI’s announced price applies to this tranche’s 28 October 2026 premature redemption. It is not an open invitation to redeem every SGB.',
    category: 'Markets', checkedAt: '2026-10-27', announcementDate: '2026-10-27', eventDate: '2026-10-28', dateLabel: 'Premature redemption due date',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63872', sourceLabel: 'RBI: Press Release 2026-2027/1394', sourceLocation: '27 October 2026; tranche identification and price in paragraphs 1–2',
    audience: 'Holders of SGB 2020-21 Series I, issued on 28 April 2020, checking a premature-redemption instruction for the 28 October 2026 due date.',
    facts: ['RBI sets ₹14,159 per SGB unit for premature redemption of this tranche due on 28 October 2026.', 'The price uses the simple average of IBJA’s closing prices for 999-purity gold on 23, 26 and 27 October 2026. It is not an exchange-traded quote for every SGB series.'],
    actions: ['Match the series and issue date against your holding and the redemption instruction acknowledged by your servicing institution.', 'For a redemption already being processed, compare the stated per-unit price with your confirmation and contact the servicing institution about discrepancies.'],
    limits: 'Announced and checked on 27 October; due date is 28 October. This price notice does not establish that a fresh request can still be submitted, your individual eligibility, processing status or credit time. It does not announce final maturity of all SGBs, change other series’ prices or recommend redeeming. No tax, refund or separate interest-payment conclusion is inferred.',
  },
  {
    slug: 'makemytrip-icici-mycash-rules-november-2026',
    title: 'MakeMyTrip ICICI: check the zero forex and DCC fees and the myCash rules',
    summary: 'The current co-brand has zero issuer forex markup and DCC fees from 10 November. Overseas purchases outside MakeMyTrip stop earning myCash. Signature and Platinum have separate terms.',
    category: 'Credit cards', checkedAt: '2026-11-18', publishedAt: '2026-10-27', eventDate: '2026-11-10', dateLabel: 'Fee and reward rules effective',
    updateNote: '18 November: added the dated forex and DCC fee exceptions and practical billing guidance.',
    source: 'https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/makemytrip-icici-credit-card-terms-and-conditions.pdf', sourceLabel: 'ICICI Bank: MakeMyTrip card terms', sourceLocation: 'Section 6; reward table on PDF page 5 and validity on page 7',
    additionalSources: [
      { url: 'https://promos.makemytrip.com/mmt-icici-rupay-card-terms.html', label: 'MakeMyTrip: current card terms and transition wording' },
      { url: 'https://www.icici.bank.in/managed-assets/docs/personal/cards/mitc_cc.pdf', label: 'ICICI Bank: 6 November MITC, forex markup and DCC exceptions on PDF pages 10–11' },
    ],
    audience: 'Holders of the current MakeMyTrip ICICI Bank Credit Card programme offering Mastercard and RuPay variants.',
    facts: [
      'ICICI’s MITC dated 6 November lists zero issuer forex markup on foreign-currency transactions and no issuer DCC fee on covered INR transactions from 10 November 2026. Both exceptions apply to the current MakeMyTrip ICICI Bank Credit Card. The bank excludes the older MakeMyTrip Signature and Platinum cards from both exceptions.',
      'From 10 November, international spends outside MakeMyTrip earn no myCash under the current programme’s reward table. Eligible MakeMyTrip bookings have separate reward rules.',
      'Both official sources introduce 24-month myCash validity. ICICI uses 10 November as the effective date. MakeMyTrip says rewards earned through 10 November retain lifetime validity and those earned later expire two years from credit. The treatment of rewards earned on 10 November remains unconfirmed.',
      'ICICI separately lists 12-month myCash validity from credit for the older Signature and Platinum programmes.',
    ],
    actions: [
      'Check your exact card name and the charge in the issuer’s terms before paying abroad. Compare the merchant’s final INR offer with paying in local currency. The merchant’s quoted exchange rate can still affect the total.',
      'Use the applicable reward category when comparing a purchase. Track new and older myCash balances separately, and ask ICICI or MakeMyTrip to verify any unclear expiry date.',
      'Before closing a card, check the remaining myCash. ICICI’s terms say card-earned myCash remains available while the card is active.',
    ],
    limits: 'Checked on 18 November. The MITC was updated on 6 November and gives 10 November as the effective date. A separate announcement date was unavailable. The exact myCash expiry boundary on 10 November and pending-transaction treatment remain on HOLD. The fee exceptions describe issuer charges. Merchant conversion rates, refund treatment and cash withdrawal terms require separate checks.',
  },
  {
    slug: 'axis-vistara-spending-discontinuation-december-2026',
    title: 'Axis Vistara cards: current spending cutoff is after 15 December 2026',
    summary: 'The Vistara, Signature and Infinite pages carry the same upcoming spending-discontinuation notice. Confirm your own transition instructions.',
    category: 'Credit cards', checkedAt: '2026-10-27', eventDate: '2026-12-15', dateLabel: 'Spending discontinued after this date',
    source: 'https://www.axis.bank.in/cards/credit-card/axis-bank-vistara-credit-card', sourceLabel: 'Axis Bank: Vistara card current notice', sourceLocation: 'Product heading and spending-discontinuation banner',
    additionalSources: [{ url: 'https://www.axis.bank.in/cards/credit-card/axis-bank-vistara-signature-credit-card', label: 'Axis Bank: Vistara Signature current notice' }, { url: 'https://www.axis.bank.in/cards/credit-card/axis-bank-vistara-infinite-credit-card', label: 'Axis Bank: Vistara Infinite current notice' }],
    audience: 'Existing Axis Bank Vistara, Vistara Signature and Vistara Infinite cardholders.',
    facts: ['All three current official product pages say the Axis Bank Vistara Credit Card will be discontinued for spends post 15 December 2026, following Vistara’s merger with Air India.', 'The bank directs holders to apply for another Axis card. The banner does not promise an automatic replacement, a particular replacement product or its approval.'],
    actions: ['Read the latest bank communication for your exact card. Before relying on the old card beyond the stated date, ask Axis to confirm your transition instructions.', 'Review recurring payments linked to the card and arrange an alternative payment method before spending stops.', 'Keep statements and reward/voucher records. Ask Axis separately how your outstanding balance, EMI, pending rewards and vouchers will be handled; continue following your statement payment instructions.'],
    limits: 'Upcoming at the check date. The issuer wording is “post 15 December 2026”; no cutoff hour or transaction-posting treatment is specified. Announcement/revision date was not established, so this is a 27 October verification snapshot, not a newly announced extension. The banner does not establish voucher expiry, points cancellation, fee refunds, debt cancellation or a common account-closure date. This guide covers these three Axis variants, not IDFC FIRST or other Vistara cards. Current ranking inputs remain unchanged.',
  },
  {
    slug: 'suri-friends-union-bank-directions-january-2027',
    title: 'Suri Friends’ Union Bank: existing directions extended to 22 January 2027',
    summary: 'RBI extends the existing directions for three months. Customers should not assume restrictions ended on 22 October.',
    category: 'Bank deposits', checkedAt: '2026-10-27', announcementDate: '2026-10-22', eventDate: '2027-01-22', dateLabel: 'Extended period ends · close of business', statusLabel: 'Directions extended',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63845', sourceLabel: 'RBI: Press Release 2026-2027/1367', sourceLocation: '22 October 2026; paragraphs 1–4',
    additionalSources: [{ url: 'https://dicgc.org.in/banks-under-aid', label: 'DICGC: Banks Under AID, list dated 14 October 2026' }],
    audience: 'Customers and depositors of The Suri Friends’ Union Co-operative Bank Ltd., Suri, West Bengal.',
    facts: ['RBI extends the existing directions from close of business on 22 October 2026 to close of business on 22 January 2027, subject to review.', 'Other terms and conditions remain unchanged. RBI says the extension does not itself imply satisfaction with the bank’s financial position.'],
    actions: ['Before planning a withdrawal or another account transaction, ask the bank to confirm the current conditions for your transaction.', 'Check later RBI notices before relying on the January end date; the extension remains subject to review.'],
    limits: 'This is an extension of existing directions, not a new withdrawal cap. Announcement and extension start: 22 October; checked/published: 27 October. The underlying transaction limits have not been reconciled here. DICGC’s older AID listing confirms identification only; it establishes no new insurance-payment deadline or claim entitlement. No refund, payout process or assurance of unrestricted access on 23 January is inferred.',
  },
  {
    slug: 'eternal-sbi-early-access-closed-october-2026',
    title: 'Eternal SBI Card: early access is closed; check your invitation separately',
    summary: 'The current Eternal page says early access is closed. This does not establish the status of an existing invitation or a future application window.',
    category: 'Credit cards', checkedAt: '2026-10-27', eventDate: '2026-10-27', dateLabel: 'Availability checked', statusLabel: 'Availability checked',
    source: 'https://www.eternal.com/credit-card/', sourceLabel: 'Eternal: current card availability and FAQs', sourceLocation: 'Early access closed banner; invitation, savings, fees and exclusions FAQs',
    additionalSources: [{ url: 'https://www.sbicard.com/en/personal/credit-cards/eternal-sbi-card.html', label: 'SBI Card: official Eternal product and linked terms' }],
    audience: 'People following Eternal SBI Card launch instructions or comparing the advertised monthly savings.',
    facts: ['Eternal currently displays “Early access closed”. Its FAQs describe batch invitations and make approval subject to SBI Card eligibility and underwriting; early-access registration never guarantees approval.', 'The advertised ₹3,500 monthly ceiling combines up to ₹2,000 instant discounts across Eternal brands, ₹1,000 partner cashback and ₹500 other-spend cashback. It is not ₹3,500 of guaranteed cashback.', 'The page lists ₹499 plus GST joining and renewal fees, with renewal waiver on annual spends over ₹2 lakh. Exclusions include EMI, gift cards, wallets, fuel and specified bill payments; check the full terms.'],
    actions: ['Do not assume older early-access registration instructions are still open. If already invited or applying, verify your own status through the official app or issuer.', 'Compare eligible spending against each separate cap and the ownership fee; do not treat the maximum as an expected saving.'],
    limits: '27 October is the check date, not a verified closure date. No reopening date or universal application status was established. The closure banner does not mean every pending invitation or application is cancelled. This is an availability and comparison guide, not a full reward model; no ranking entry is added.',
  },
  {
    slug: 'hsbc-live-plus-myntra-offer-october-2026',
    title: 'HSBC Live+ Myntra: temporary 10% cashback ends on 31 October',
    summary: 'The Myntra promotion shares the ₹1,200 billing-cycle cap with other accelerated categories. Standard 1.5% resumes after the offer period.',
    category: 'Credit cards', checkedAt: '2026-10-27', eventDate: '2026-10-31', dateLabel: 'Offer ends · inclusive', statusLabel: 'Limited-time offer', cardIds: ['hsbc-live-plus'],
    source: 'https://www.hsbc.bank.in/content/dam/hsbc/in/documents/offers/myntra-launch-offer-liveplus-tncs.pdf', sourceLabel: 'HSBC: Myntra launch-offer terms', sourceLocation: 'PDF page 2 (printed page 1), clauses 2–9',
    additionalSources: [{ url: 'https://www.hsbc.bank.in/credit-cards/products/live-plus/', label: 'HSBC Live+: current product page and Myntra offer link' }],
    audience: 'HSBC Live+ holders planning an eligible Myntra website or app purchase before month-end.',
    facts: ['The offer runs from 31 July through 31 October 2026, inclusive, for eligible Myntra shopping paid with HSBC Live+.', 'Myntra earns 10% during the offer, sharing a ₹1,200 per-billing-cycle ceiling with dining, food delivery, grocery, utility and other eligible shopping cashback. This is not a separate ₹1,200 Myntra allowance.', 'Eligible transactions must complete within the offer period. Cashback is due within 45 days of the statement date. Add-on holders have no separate offer eligibility; cancelled, reversed, disputed or refunded purchases do not qualify.', 'After the offer period, the PDF specifies 1.5% unlimited Myntra cashback under the applicable terms.'],
    actions: ['Before an already-planned purchase, check remaining shared cap and transaction completion. Avoid extra purchases just to use an offer.', 'Retain the eligible transaction and statement record; compare the credit against the stated timeline.'],
    limits: 'Announcement date was not established. This corrects an omitted temporary exception to our standard Myntra note; it does not turn every shopping purchase into 10% cashback. HSBC may amend or withdraw the offer with applicable intimation. Permanent ranking formulas and annualized values are unchanged.',
  },
  {
    slug: 'axis-complimentary-membership-renewal-consent-november-2026',
    title: 'Axis Bank: consent required for complimentary membership renewal on nine card variants',
    summary: 'From 15 November 2026, the listed complimentary memberships renew only after explicit consent. The membership-to-card pairings differ.',
    category: 'Credit cards', checkedAt: '2026-11-19', publishedAt: '2026-10-26', eventDate: '2026-11-15', dateLabel: 'Consent-based renewal rule effective',
    updateNote: '19 November: expanded the guide to the full membership/card matrix in Axis Bank’s official one-page terms. The bank has not yet published the detailed consent journey or individual renewal deadlines in this document.',
    source: 'https://campaign.axis.bank.in/generic/opt-in-termsandconditions-24June.pdf', sourceLabel: 'Axis Bank: Terms and Conditions of the Opt-In Journey', sourceLocation: 'Effective-date statement and full membership/card matrix, page 1.',
    audience: 'Holders of the listed Axis Burgundy Private, Reserve, Olympus, Select, Samsung Infinite, Miles & More and Magnus cards with the associated complimentary memberships.',
    facts: [
      'Effective 15 November 2026, complimentary memberships associated with eligible Axis Bank credit cards renew only after the cardholder gives explicit consent.',
      'Accor+ Explorer is listed for Burgundy Private – The One and Reserve. Club Marriott is listed for Burgundy Private – The One. Taj Epicure is listed for Burgundy Private – The One and Olympus.',
      'Club ITC and Club Marriott Asia Pacific are listed for Reserve.',
      'Priority Pass is listed for Select, Axis Bank Samsung Infinite, Miles & More World, Miles & More World Select, Magnus, Magnus Burgundy, Burgundy Private – The One, Reserve and Olympus.',
      'Axis says detailed terms for the consent process, renewal journey and related communications will be made available closer to each membership renewal date. The bank asks cardholders to keep their registered mobile number and email address current.',
    ],
    actions: [
      'Check the exact membership and card pairing in the issuer’s table; not every card receives every listed hotel membership.',
      'Keep the mobile number and email address registered with Axis Bank current so renewal communications can reach you.',
      'When the membership renewal date approaches, read the bank’s specific consent instructions and deadline; this document does not provide the complete journey.',
      'Do not assume an automatic renewal or a blanket loss of all complimentary benefits.',
    ],
    limits: 'Checked 19 November 2026. The official one-page terms state 15 November as the effective date but do not state a separate announcement date, individual renewal dates, consent method or deadline. Only the listed membership/card pairings are covered. Detailed renewal instructions are promised closer to the renewal date. No universal membership entitlement, automatic cancellation or blanket card devaluation is inferred.',
  },
  {
    slug: 'gold-fof-subscription-restrictions-hdfc-baroda-october-2026',
    title: 'Three gold FoFs: fresh investment restrictions do not stop existing SIPs',
    summary: 'HDFC and Baroda BNP Paribas notices distinguish fresh subscriptions from existing systematic transactions and redemptions. Check your exact scheme.',
    category: 'Mutual funds', checkedAt: '2026-10-26', announcementDate: '2026-10-15', eventDate: '2026-10-15', dateLabel: 'Restrictions effective · AMC-specific cutoff below', statusLabel: 'Subscription restrictions',
    source: 'https://files.hdfcfund.com/s3fs-public/2026-10/1374-%20Addendum-%20Temporary%20restrictions%20on%20subscriptions%20in%20select%20schemes_1.pdf', sourceLabel: 'HDFC Mutual Fund: subscription-restriction addendum', sourceLocation: 'One-page addendum dated 15 October 2026; restrictions and existing-transaction exception',
    additionalSources: [{ url: 'https://www.barodabnpparibasmf.in/assets/download_documents/Addendum_no_95_2026-Suspension_of_Transactions-Gold_ETF_FoF_20568.pdf', label: 'Baroda BNP Paribas: Addendum 95/2026, transactions, systematic plans and exits' }, { url: 'https://www.hdfcfund.com/statutory-disclosure/form-disclosures/addenda-notices', label: 'HDFC: current addenda and notices' }, { url: 'https://www.barodabnpparibasmf.in/downloads/notice-cum-addenda', label: 'Baroda BNP Paribas: current notices' }],
    audience: 'Investors in HDFC Gold ETF Fund of Fund, HDFC Gold Silver Passive FOF or Baroda BNP Paribas Gold ETF Fund of Fund.',
    facts: ['HDFC restricts fresh subscriptions, switch-ins and fresh systematic registrations received after the 3 pm cutoff on 15 October 2026, until further notice. Existing systematic transactions registered/received prior to its effective date continue; redemptions are unrestricted by this addendum.', 'Baroda BNP Paribas suspends lump-sum/additional purchases, switch-ins and new SIP/STP registrations from close of business on 15 October, until further notice. Existing SIPs, STPs and SWPs continue under their terms, subject to funds and regulatory requirements; redemptions and switch-outs remain available under SID/KIM rules.'],
    actions: ['Match your scheme name and transaction type before submitting a fresh purchase or new systematic registration. Ask the AMC or platform about processing if an order is pending.', 'Do not cancel an existing SIP or redeem solely because fresh subscriptions are restricted. Check existing-plan status and the latest AMC notice before taking action.'],
    limits: 'Both notices are dated 15 October; this guide was checked/published on 26 October. No reopening date was established. This covers only the three named FoFs, not all gold funds or the underlying ETFs. It does not infer a rejection-refund process, guaranteed returns or a recommendation to buy or sell.',
  },
  {
    slug: 'indian-bank-special-fd-rates-october-2026',
    title: 'Indian Bank special FDs: compare the revised 555-day and 777-day rates',
    summary: 'Rates rose by 0.15 percentage points from 23 October. Check your depositor category and the cost of closing an existing deposit.',
    category: 'Bank deposits', checkedAt: '2026-10-26', eventDate: '2026-10-23', dateLabel: 'Revised rates effective',
    source: 'https://indianbank.bank.in/en/deposit-rates', sourceLabel: 'Indian Bank: current deposit-rate schedule', sourceLocation: 'Domestic retail table; IND GROW and IND Prosper category tables; Important notes and Foreclosure charges',
    audience: 'Resident customers comparing eligible Indian Bank special deposits from ₹1,000 to below ₹3 crore.',
    facts: ['IND GROW (555 days): general rate 6.65% → 6.80% p.a.; current senior rate 7.30%, super-senior rate 7.55%.', 'IND Prosper (777 days): general rate 6.60% → 6.75% p.a.; current senior rate 7.25%, super-senior rate 7.50%. Super seniors are aged 80 or above.', 'Revised rates apply to fresh deposits and renewals of maturing deposits. Existing deposits do not automatically reset. Both schemes offer callable FD/MMD options.'],
    actions: ['Match the tenure to when you need the money and confirm category eligibility and the booking rate.', 'Before breaking an existing FD, ask for the actual closure proceeds. Premature closure can reprice interest to the period actually held and may incur a penalty; compare the net outcome.'],
    limits: 'Announcement date was not established; effective date is 23 October, checked 26 October. The maximum quoted rate requires super-senior eligibility. NRE applicability is outside this guide. The bank may extend or withdraw the schemes; this is not a best-FD ranking.',
  },
  {
    slug: 'pnb-credit-card-redemption-utility-fees-november-2026',
    title: 'PNB November fees: reward redemption and high utility payments',
    summary: 'Since 1 November 2026, eligible PNB Visa/RuPay cardholders pay ₹99 per reward-redemption request; a threshold-based utility fee also applies, before GST.',
    category: 'Credit cards', checkedAt: '2026-11-19', publishedAt: '2026-10-26', announcementDate: '2026-10-03', eventDate: '2026-11-01', dateLabel: 'Revised charges effective',
    updateNote: '19 November: rechecked the revised-charge PDF and PNB public-notice index. The index gives 3 October as the publication date; the PDF gives 1 November as the effective date. The reward-redemption and utility-fee sections are expressly scoped to Visa/RuPay variants.',
    source: 'https://creditcard.pnb.bank.in/Documents/revised-charges.pdf', sourceLabel: 'PNB: revised credit-card service charges', sourceLocation: 'Effective-date heading on page 1; sections 5–6 on PDF page 5.',
    additionalSources: [{ url: 'https://creditcard.pnb.bank.in/', label: 'PNB credit-card portal' }, { url: 'https://www.pnb.bank.in/Public-Notices.aspx', label: 'PNB public-notice index: revised credit-card charges, published 3 October 2026' }],
    audience: 'PNB Visa/RuPay credit-card holders redeeming rewards or making large utility payments.',
    facts: [
      'From 1 November 2026, reward-redemption requests on Visa/RuPay credit-card variants carry a fee of ₹99 per request, plus applicable GST.',
      'For Visa/RuPay variants, a utility fee of 1% of the total utility-payment amount applies if the billing-cycle total exceeds ₹50,000, capped at ₹2,000 per transaction. Applicable GST is extra. The notice refers to the total amount, not only the portion above ₹50,000.',
      'Sections 5 and 6 of the revised-charge PDF expressly say “For VISA/RuPay Credit Card Variants”. Other PNB card products, corporate cards and fixed-deposit-backed/Luxura treatment have separate terms elsewhere in the document.',
      'PNB’s public-notice index lists the revised credit-card service-charge notice as published on 3 October 2026. The PDF itself states the 1 November 2026 effective date.',
    ],
    actions: [
      'Before redeeming rewards, confirm your card network and variant and account for ₹99 plus GST per redemption request.',
      'If your total utility payments in a billing cycle may exceed ₹50,000, check the fee against the exact Visa/RuPay card terms and the posted statement.',
      'Do not assume these two charges apply identically to every PNB card, corporate product or card issued against a fixed deposit.',
    ],
    limits: 'Checked 19 November 2026. Announcement/publication date from PNB’s index: 3 October 2026. Effective date in the PDF: 1 November 2026. The two revised charges discussed here are expressly scoped to Visa/RuPay variants. Other card types and FD-backed/Luxura conditions differ. No retroactive charge, refund entitlement or treatment of earlier transactions is inferred; confirm the applicable card-specific MITC.',
  },

  {
    slug: 'sebi-whatsapp-stock-tips-verification-checklist',
    title: 'SEBI warns of fake intermediaries in private trading groups: verify apps and bank/UPI IDs',
    summary: 'SEBI’s 23 November follow-up lists fake institutional and international-market pitches, unauthorised apps, third-party bank accounts and impersonated credentials. Use SEBI’s own registration, app and bank/UPI checks.',
    category: 'Markets', checkedAt: '2026-11-24', publishedAt: '2026-10-25', announcementDate: '2026-11-23', eventDate: '2026-11-23', dateLabel: 'Follow-up investor advisory issued', statusLabel: 'Investor advisory',
    updateNote: '24 November 2026: expanded the original 22 October guide with SEBI Press Release 76/2026, dated 23 November. The follow-up adds specific red flags for purported institutional/foreign-market opportunities, fake trading apps, third-party bank accounts, impersonated SEBI credentials and official verification tools. The October warning remains separately dated; this is an advisory, not a new trading rule.',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795442195371.pdf',
    sourceLabel: 'SEBI Press Release 76/2026',
    sourceLocation: 'Pages 1–3: impersonation pattern, red flags and investor precautions; page 4: Mumbai, 23 November 2026.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2026/caution-to-investors-regarding-impersonation-of-sebi-registered-intermediaries-on-closed-user-groups-of-social-media-platforms_105944.html', label: 'SEBI press-release page for PR 76/2026 and its 23 November publication date' },
      { url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/oct-2026/caution-to-investors-against-stock-tips-offered-through-invitation-only-whatsapp-groups_105389.html', label: 'SEBI’s earlier 22 October 2026 warning on invitation-only WhatsApp stock-tip groups' },
      { url: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes', label: 'SEBI: Recognised Intermediaries directory' },
      { url: 'https://investor.sebi.gov.in/Investor-support.html', label: 'SEBI Investor Support: authorised mobile trading apps and intermediary checks' },
      { url: 'https://siportal.sebi.gov.in/intermediary/sebi-check', label: 'SEBI Check: verify bank account details and UPI IDs' },
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792675550417.pdf', label: 'Original SEBI Press Release 65/2026, dated 22 October 2026' },
    ],
    audience: 'Retail investors receiving stock tips or purported institutional-trading invitations through private WhatsApp, Telegram or other social-media groups, especially where the group directs them to an unfamiliar trading app or a bank account/UPI ID.',
    facts: [
      'SEBI Press Release 76/2026, dated 23 November 2026, warns that closed social-media groups are impersonating SEBI-registered intermediaries and inducing investors to open accounts on unauthorised trading platforms. The described pattern directs funds to bank accounts held in the names of unregistered entities.',
      'SEBI lists unknown invitation links, group-admin numbers with international codes such as +44 or +65 (and also Indian +91 numbers), and claims about recovering Indian portfolio losses through foreign markets, off-market negotiated block trades, institutional trades or steady-growth opportunities as red flags. A phone-number prefix alone does not establish fraud.',
      'Other red flags in the notice include fake institutional trading accounts, stock recommendations presented as free, third-party bank accounts, fraudulent apps that display supposedly invested funds and portfolios, screenshots misusing SEBI registration details, fake SEBI letterheads or stamps, false claims of a connection with SEBI employees, and fresh invitations after a group is suspended.',
      'SEBI directs investors to verify intermediary registration through its Recognised Intermediaries directory, check authorised mobile trading applications through Investor Support, and verify bank-account details or UPI IDs through SEBI Check. It also advises checking the Play Store verified badge when downloading trading apps; the official authorised-app directory remains the stronger independent cross-check.',
      'PR 76/2026 expressly refers to SEBI’s earlier 22 October 2026 Press Release 65/2026 on invitation-only WhatsApp stock tips. This guide updates that existing coverage rather than treating the two warnings as unrelated rules.',
    ],
    actions: [
      'Before opening an account or transferring money, independently search the exact intermediary in SEBI’s Recognised Intermediaries directory. Do not rely on a group screenshot, a forwarded registration certificate or an admin’s claim that the entity is registered.',
      'Check the exact trading app against the authorised mobile trading-app information linked from SEBI Investor Support. Do not install an app from an invitation link or treat a group-shared download as verified.',
      'Before sending money by bank transfer or UPI, use SEBI Check to verify the bank-account details or UPI ID shown to you. If the details do not match the intermediary you independently verified, do not proceed.',
      'Avoid unknown invitation-only groups and replacement-group links sent after an earlier group is suspended. Treat promises to recover losses through foreign markets, off-market block trades, institutional accounts or assured steady growth as reasons to stop and verify.',
      'Open SEBI’s official directories yourself rather than following links supplied by the group. A real firm’s name or registration number can be impersonated; confirm the exact entity, app and payment destination independently.',
    ],
    limits: 'Original article published 25 October 2026; follow-up announcement date: 23 November 2026; checked: 24 November 2026. The notice states no separate effective date. This is an investor advisory, not a new trading prohibition, a finding against every private group, or a guarantee that a registration/app/bank-account lookup will detect every impersonation attempt. A +44, +65 or +91 number is a listed warning sign in the described pattern, not proof by itself. The SEBI registration directory showed data updated 20 November 2026 when checked. No refund eligibility, recovery process, compensation entitlement or guaranteed investment outcome is inferred.',
  },
  {
    slug: 'swiggy-hdfc-migration-autopay-checklist',
    title: 'Swiggy HDFC migration: re-register autopay and check your replacement',
    summary: 'The legacy card is being phased out. Your migration notice sets the timeline; mandates and card controls need setting up again.',
    category: 'Credit cards', checkedAt: '2026-10-25', eventDate: '2026-09-30', dateLabel: 'Migration FAQ published', statusLabel: 'Phased migration',
    source: 'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/swiggy-hdfc-bank-credit-card/pdf/faq-swiggy-card-upgrade-final.pdf', sourceLabel: 'HDFC Bank: Swiggy card upgrade FAQ', sourceLocation: 'Published 30 September 2026; questions 17–26, pages 4–7',
    cardIds: ['swiggy-hdfc'],
    additionalSources: [{ url: 'https://www.hdfc.bank.in/credit-cards/swiggy-ornge-hdfc-bank-credit-card', label: 'Swiggy Ornge: official product and terms' }, { url: 'https://www.hdfc.bank.in/credit-cards/swiggy-blck-hdfc-bank-credit-card', label: 'Swiggy BLCK: official product and terms' }],
    audience: 'Existing legacy Swiggy HDFC cardholders.',
    facts: ['Migration is phased. Communications continue through March 2027, with remaining holders contacted later; this is not a universal closure deadline.', 'Holders who do not choose within their notice timeline migrate to Ornge, with at least 30 days’ advance notice.', 'The old card stops at the earliest of a first transaction on the new card, 60 days after new-card issuance, or old-card expiry. Issuance, not activation, is the upgrade date.'],
    actions: ['Read your bank notice and compare the replacement’s fees, caps and exclusions.', 'Re-register autopay, e-mandates and standing instructions using new card details. Set transaction limits and usage controls again.', 'Raise old-card cashback queries within one month of new-card issuance.'],
    limits: 'No common migration date or automatic mandate transfer. Legacy estimates apply only while old terms remain applicable, not to Ornge or BLCK. This guide does not recommend a replacement or normalize its rewards.',
  },
  {
    slug: 'sebi-early-pay-in-margin-waiver-february-2027',
    title: 'SEBI early pay-in: additional cash-market margin relief from February 2027',
    summary: 'Accepted securities early pay-in can support eligible subsequent cash-segment positions; broker margin checks still apply.',
    category: 'Markets', checkedAt: '2026-10-25', announcementDate: '2026-10-22', eventDate: '2027-02-22', dateLabel: 'Framework effective',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792668596460.pdf', sourceLabel: 'SEBI circular HO/(320)2026-MRD-POD2/I/24141/2026', sourceLocation: '22 October 2026; paragraphs 2–5 and 7, pages 1–2',
    additionalSources: [{ url: 'https://www.sebi.gov.in/legal/circulars/oct-2026/margin-waiver-on-subsequent-buy-sell-transactions-post-early-pay-in-epi-in-cash-segment_105364.html', label: 'SEBI circular landing page and issue date' }],
    audience: 'Equity investors placing subsequent cash-segment trades on the same trade date after selling securities and completing accepted Early Pay-In (EPI).',
    facts: ['Existing guidelines already recognise EPI-related margin benefits. The new framework requires real-time clearing-corporation margin relief to trading/clearing members for eligible subsequent client buy/sell positions after accepted EPI and a net sell obligation.', 'Available EPI value is the lower of the value of EPI completed and securities sold. For example, EPI of ₹60,000 against securities sold for ₹50,000 gives ₹50,000 available EPI value; this is not a promise of ₹50,000 additional buying power.', 'Squaring off the original sale removes the EPI value and can create a margin shortfall. The circular makes a separate exception to that removal condition for trade-for-trade securities, which settle gross.', 'The circular takes effect four months after its 22 October 2026 issue date: 22 February 2027. No commencement hour is specified.'],
    actions: ['Near implementation, ask your broker how accepted EPI and available margin appear in its trading system.', 'Before reversing the original sale or adding a position, check available margin. Broker risk management must allow these actions only when requisite client margins are available.'],
    limits: 'Upcoming at the check date. This is a clearing-corporation framework for eligible transactions, not universal margin-free trading, a withdrawal rule or a guaranteed broker credit limit. Broker implementation and risk controls matter. No trading or portfolio recommendation is made.',
  },
  {
    slug: 'idfc-international-rewards-revised-september-notice',
    title: "IDFC FIRST international rewards: zero forex confirmed; Wealth 10X terms remain inconsistent",
    summary: "The 13 September bank notice confirms zero forex markup across card variants and says international rewards continue as per each card. Current Select and Millennia pages list 10X on Dining, Travel and International purchases and birthday spends. Wealth’s headline and detailed 10X terms conflict on ordinary international spends, so that reward rate remains on HOLD; its current fee section now shows zero forex.",
    category: 'Credit cards', checkedAt: "2026-12-24", publishedAt: '2026-10-25', announcementDate: '2026-09-13', eventDate: '2026-09-13', dateLabel: 'Revised communication dated', statusLabel: 'Clarification checked',
    updateNote: "24 December 2026: current issuer pages and the 13 September notice rechecked. Wealth’s 1.5% + GST line is no longer present on the current page and its fee section now says zero forex, consistent with the bank-wide notice. However, the Wealth reward headline says 10X on International purchases from the first eligible transaction while the detailed 10X terms say the multiplier applies to international spends done on the cardholder’s birthday; non-birthday international 10X remains HOLD. Select’s stale ₹20,000 image label remains, but the dated cardholder PDF resolves the detailed rule. No ranking formula changed. 1 December 2026 recheck: re-opened the 13 September bank communication and current Select, Millennia, Wealth and IndiGo pages. The current Wealth page lists 10X on Dining, Travel and International purchases from the first eligible transaction and repeats international 10X in its FAQ, resolving the earlier reward-rate headline/detail conflict recorded on 25 November. However, the same Wealth page still contains a later FAQ/feature line stating 1.5% + GST forex markup, despite its zero-markup headline and fee section and the 13 September bank communication; Wealth forex treatment therefore remains HOLD. Select still has one stale image label mentioning ₹20,000 monthly spend, but the 18 June cardholder PDF says the unlock was removed for eligible Dining, Travel and International transactions. Millennia lists 10X on International purchases and zero forex. IndiGo remains a separate BluChip program: 1 BluChip per ₹100 international spend, with a credit-limit-per-billing-cycle cap and variable flight redemption value. No cross-card or blanket devaluation is inferred. Earlier checks on 25 and 19 November remain in the publication history.",
    source: 'https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/credit-card/Credit-Card-Communication-13-Sep-26.pdf', sourceLabel: 'IDFC FIRST Bank: revised 13 September 2026 communication', sourceLocation: "One-page 13 September 2026 bank notice; current Select, Millennia, Wealth and IndiGo pages rechecked 24 December 2026; Select cardholder communication dated 18 June 2026. Wealth’s current fee section says zero forex and the earlier 1.5% + GST line is no longer present, but its 10X headline and detailed birthday-only terms conflict for non-birthday international spends.",
    additionalSources: [
      { url: 'https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/credit-card/Credit-Card-Communication1-Sep-26.pdf', label: 'Earlier September communication, retained for comparison' },
      { url: 'https://www.idfcfirst.bank.in/credit-card/select', label: 'FIRST Select: current international reward terms and exclusions' },
      { url: 'https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/credit-card/FIRST-Select-Credit-Card-Communication-May-26.pdf', label: 'FIRST Select: 18 June 2026 cardholder update removing the ₹20,000 unlock for 10X Dining, Travel and International spends' },
      { url: 'https://www.idfcfirst.bank.in/credit-card/millennia', label: 'FIRST Millennia: current international reward terms and exclusions' },
      { url: 'https://www.idfcfirst.bank.in/credit-card/wealth', label: 'FIRST Wealth: 10X international rewards are listed in the current reward section and FAQ; conflicting zero-markup and 1.5% + GST forex wording remains HOLD' },
      { url: 'https://www.idfcfirst.bank.in/credit-card/indigo-credit-card', label: 'IndiGo FIRST Dual: current BluChip earning table, FAQ and per-₹100 rate footnote' },
    ],
    audience: 'Holders of IDFC FIRST Select, Millennia or Wealth cards, and IndiGo FIRST Dual cardholders comparing international reward terms.',
    facts: [
    "IDFC FIRST Bank’s 13 September 2026 communication says zero forex markup applies across all credit-card variants and that reward points will continue on international transactions as applicable for the respective card.",
    "The current FIRST Select page lists 10X reward points on Dining, Travel and international purchases, as well as birthday spends. It separately lists 3X on eligible spends and 1X on utility bills, insurance premiums, railway spends and FASTag recharges. The page states 1 Reward Point per ₹200 and ₹0.25 per Reward Point, 24-month validity and a cap at spends up to the credit limit per billing cycle. One image label still mentions a ₹20,000 monthly-spend unlock; the 18 June cardholder communication says that unlock was removed for eligible Dining, Travel and International transactions.",
    "The current FIRST Millennia page lists 10X on Dining, Travel, international purchases and birthday spends, with separate 3X/1X categories, 24-month validity and a credit-limit-per-billing-cycle cap.",
    "The current FIRST Wealth page’s fee section says zero forex markup, and the earlier 1.5% + GST line is no longer present on the page checked 24 December. The 13 September bank communication also states zero forex across variants. However, the Wealth reward headline says 10X from the first eligible transaction on Dining, Travel and International purchases, while the detailed 10X terms say the multiplier applies to Dining, Travel and international spends done on the cardholder’s birthday. The non-birthday international reward rate is therefore held pending issuer clarification.",
    "The separate IndiGo FIRST Dual page lists 1 BluChip on international spends and clarifies that displayed category rates are per ₹100 spent. BluChips are a separate reward currency; redemption value varies by flight source, destination and booking date."
],
    actions: [
    "Check the exact IDFC FIRST card variant and its current reward table before estimating international rewards; do not extrapolate one card’s multiplier or exclusions to another.",
    "For FIRST Select, use the 18 June 2026 cardholder communication for the removed ₹20,000 unlock; the live page still has one stale image label.",
    "For FIRST Wealth, the current fee section and 13 September notice support zero forex markup, but keep the non-birthday international 10X reward rate on HOLD until the issuer resolves the conflict between the headline and detailed birthday-only terms.",
    "For IndiGo FIRST Dual, use the issuer’s 1 BluChip per ₹100 international-spend rate only with the credit-limit-per-billing-cycle cap and payment conditions; do not assign a fixed rupee value to a BluChip.",
    "Do not change card rankings or point valuations from this clarification alone."
],
    limits: "Checked 24 December 2026. The 13 September bank notice says zero forex markup applies across variants and international rewards continue as applicable for each card. Current Select and Millennia pages list 10X on Dining, Travel and International purchases and birthday spends, subject to card-specific categories, validity and credit-limit caps. Wealth’s current fee section says zero forex and no longer displays the earlier 1.5% + GST line, but its 10X headline conflicts with detailed terms that restrict the international multiplier to birthday spends; non-birthday Wealth international 10X remains HOLD. Select retains one stale ₹20,000 image label, resolved by the dated cardholder communication. No fixed BluChip rupee value, blanket devaluation or ranking formula change is claimed.",
  },
  {
    slug: 'idfc-indigo-international-rewards-october-2026',
    title: 'IndiGo IDFC FIRST: 1 BluChip per ₹100 on international spends',
    summary: "IDFC FIRST’s current IndiGo page confirms 1 BluChip per ₹100 on international spends. Earnings stop at the credit limit per billing cycle; statement BluChips are credited after the due date only if at least the Minimum Amount Due is realised on time, and cash/EMI transactions are excluded.",
    category: 'Credit cards', checkedAt: "2027-01-02", publishedAt: '2026-10-24', eventDate: '2026-10-26', dateLabel: 'Reward rule effective', statusLabel: 'Clarification checked',
    updateNote: "2 January 2027: re-opened the current issuer IndiGo Dual page. It still lists 1 BluChip per ₹100 on international spends, the credit-limit-per-billing-cycle cap, credit one day after the due date only when the Minimum Amount Due is realised by the due date, forfeiture if it is not, and cash/EMI exclusions. The page still states 0% forex markup; no new reward change or fixed BluChip rupee value is inferred. 24 December 2026: the current issuer page rechecked. It confirms 1 BluChip per ₹100 on international spends, the credit-limit-per-billing-cycle cap, credit one day after the due date only when the Minimum Amount Due is realised by the due date, and forfeiture if that minimum is not realised. Cash and EMI transactions are excluded. No fixed BluChip rupee value or ranking change is inferred. 19 November: re-read the current IDFC FIRST IndiGo product page. The FAQ bullet lists 1 BluChip on international spends, while the same page’s earning table and general per-₹100 footnote clarify the unit. The earlier HOLD on the denominator is resolved by the issuer’s own table.",
    source: 'https://www.idfcfirst.bank.in/credit-card/indigo-credit-card', sourceLabel: 'IDFC FIRST Bank: IndiGo Dual card FAQ', sourceLocation: "Current IDFC FIRST IndiGo Dual product page: international-spend row and per-₹100 footnote; FAQ lines on earning, billing-cycle cap, credit one day after payment due date, minimum-amount-due condition, cash/EMI exclusions and shared dual-card limit; rechecked 24 December 2026.",
    additionalSources: [{"url":"https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/credit-card/Credit-Card-Communication-13-Sep-26.pdf","label":"IDFC FIRST Bank: 13 September 2026 notice confirming zero forex markup and continued international rewards"}],
    audience: 'IndiGo IDFC FIRST Dual cardholders checking international-spend rewards and forex charges.',
    facts: [
    "The current issuer page’s earning table lists 1 IndiGo BluChip on international spends and states that displayed category rates are per ₹100 spent, so the international rate is 1 BluChip per ₹100.",
    "BluChips are a separate reward currency, not cash. The issuer says redemption is for IndiGo flights and the value can vary by flight, source, destination and date; no fixed rupee value is stated.",
    "BluChips are earned only up to the card’s credit limit per billing cycle. Additional spends beyond that limit are not eligible, including spends enabled through repayments and subsequent re-use within the same billing cycle.",
    "BluChips are credited one day after the payment due date only if at least the Minimum Amount Due is realised on or before that date. If the minimum is not realised, the BluChips earned for that statement are forfeited.",
    "Cash transactions and transactions converted to EMI do not earn BluChips. The product page also states zero forex markup for international transactions."
],
    actions: [
    "Use the issuer’s current table rate of 1 BluChip per ₹100 for international spends, subject to the credit-limit-per-billing-cycle cap.",
    "Check the payment due date and the Minimum Amount Due condition; the issuer says statement BluChips are forfeited if the minimum is not realised by the due date.",
    "Exclude cash and EMI transactions when estimating BluChips.",
    "Do not compare a BluChip count with cashback at a fixed rupee value; check the actual IndiGo redemption for the intended flight."
],
    limits: "Checked 24 December 2026. The current official product page’s earning table and per-₹100 footnote support 1 BluChip per ₹100 on international spends. Earnings are capped at the credit limit per billing cycle; credit is one day after the payment due date only if the Minimum Amount Due is realised on time, otherwise statement BluChips are forfeited. Cash and EMI transactions are excluded. The page says redemption value varies by flight, source, destination and booking date. No fixed BluChip rupee value or card-ranking formula is inferred.",
  },
  {
    slug: 'hdfc-fund-covered-call-exit-window-november-2026',
    title: 'Two HDFC schemes: optional exit window closed; scheme change effective 9 November',
    summary: 'The optional exit window ended at 3 pm IST on 6 November. HDFC Notice 1370 says the fundamental-attribute change took effect on 9 November.',
    category: 'Mutual funds', checkedAt: "2027-01-02", publishedAt: '2026-10-24', announcementDate: '2026-10-01', eventDate: '2026-11-09', dateLabel: 'Fundamental-attribute change effective',
    updateNote: "2 January 2027: re-opened the direct Notice 1370 PDF and the 9 November Balanced Advantage KIM. Notice 1370 still states the optional exit window ran from 8 October through 3 pm on 6 November 2026 and the covered-call change took effect on 9 November; no extension or superseding notice was found. Pledge/encumbrance, freeze and Children’s Fund lock-in exceptions remain. 24 December 2026: the direct Notice 1370 PDF and the 9 November Balanced Advantage KIM were rechecked. The 6 November 3 pm exit deadline and 9 November effective date remain; no extension or superseding notice was located. Pledge/encumbrance, freeze and Children’s Fund lock-in exceptions remain. 25 November: rechecked Notice 1370 and the 9 November HDFC Balanced Advantage KIM; the 6 November 3 pm exit deadline and 9 November effective date remain unchanged. Pledge/encumbrance, freeze and Children’s Fund lock-in exceptions remain. 19 November: refreshed the effective status, added the notice’s no-action/deemed-consent wording and linked the 9 November HDFC Balanced Advantage KIM. The optional exit window remains closed; no extension was found.",
    source: 'https://files.hdfcfund.com/s3fs-public/2026-10/1370%20-%20Notice%20cum%20Addendum%20-%20Change%20in%20Fundamental%20attributes%20of%20Schemes%20-%20w.e.f.%20-%20November%2009,%202026.pdf', sourceLabel: 'HDFC Mutual Fund: Notice 1370', sourceLocation: 'Notice dated 1 October 2026, pages 1–3; exit window, deemed consent and exceptions on page 3.',
    additionalSources: [{ url: 'https://files.hdfcfund.com/s3fs-public/KIM/2026-11/KIM%20-%20HDFC%20Balanced%20Advantage%20Fund%20dated%20November%2009%2C%202026.pdf?VersionId=Yz8lz0_R_QJ4Ym_DtoHQd6bRlvc34wXb', label: 'HDFC Balanced Advantage Fund KIM dated 9 November 2026' }],
    audience: 'Eligible existing unitholders of HDFC Balanced Advantage Fund and HDFC Children’s Fund.',
    facts: [
      'HDFC Notice 1370 dated 1 October 2026 says the fundamental-attribute changes for HDFC Balanced Advantage Fund and HDFC Children’s Fund take effect on 9 November 2026.',
      'Eligible unitholders whose valid applications were received by 3 pm on 1 October could use the optional exit window from 8 October through 3 pm on 6 November, both days inclusive. That window is now closed.',
      'The notice says the exit offer was optional. If a unitholder had no objection to the proposed change, no action was required and consent was deemed.',
      'The notice says pledged or encumbered units could not be exited unless released before the request. For HDFC Children’s Fund, the exit option was subject to the applicable scheme lock-in; frozen or locked units had additional conditions.',
      'Redemption or switch requests received after 3 pm on 6 November are subject to the scheme’s applicable exit load. Redemption or switch-out may also have tax consequences under the scheme documents.',
      'The HDFC Balanced Advantage Fund KIM is dated 9 November 2026 and lists covered-call derivatives among permitted instruments. The KIM is scheme-specific; Notice 1370 applies to both schemes.',
    ],
    actions: [
      'The special no-exit-load window has closed. Before any later switch or redemption, check the current SID, applicable exit load and cut-off time.',
      'If you had no objection to the change, Notice 1370 says no action was required; this is not a recommendation to stay invested or redeem.',
      'For HDFC Children’s Fund, check the scheme lock-in. For pledged, encumbered or frozen units, read the notice’s additional conditions.',
      'For an individual tax outcome, consult the scheme documents and a qualified tax adviser; no tax result is inferred here.',
    ],
    limits: 'Checked: 25 November 2026. Notice date: 1 October 2026. Effective date: 9 November 2026. Optional exit deadline: 6 November 2026 at 3 pm IST. Checked: 19 November 2026. The exit option applied only to eligible existing unitholders whose valid applications were received by 3 pm on 1 October. HDFC Children’s Fund lock-in, pledge/encumbrance, freeze and scheme cut-off conditions remain. The 9 November KIM is for HDFC Balanced Advantage Fund only. No individual exit eligibility, tax result or investment recommendation is inferred.',
  },
  {
    slug: 'tata-neu-hdfc-manual-neucoins-claims-november-2026',
    title: 'Tata Neu HDFC: claim NeuCoins manually from 25 November',
    summary: "Manual claiming remains required for spend-earned NeuCoins on statements generated on or after 25 November. Earlier statements retain automatic transfer. Tata Neu’s current page confirms the 12-month claim window and up-to-seven-working-day credit timing; detailed HDFC PDF limits could not be re-fetched in this check.",
    category: 'Credit cards', checkedAt: "2027-01-02", publishedAt: '2026-10-24', eventDate: '2026-11-25', dateLabel: 'Claim process effective',
    updateNote: "2 January 2027: rechecked the Tata Neu official card page; it returns a JavaScript-only shell in this retrieval, and the HDFC claim PDF could not be fetched. The last accessible official page check on 24 December still confirmed manual claims from 25 November, a 12-month claim window and up to seven working days after a successful claim. The HDFC PDF’s minimum-claim and daily-request limits remain on HOLD; no new claim or refund process is inferred. 24 December 2026: Tata Neu’s current official credit-card page still confirms manual claims for statements generated on or after 25 November, automatic transfer for earlier statements, a 12-month claim window and credit within seven working days after a successful claim. The HDFC claim PDF updated 21 October could not be retrieved in this check; its previously recorded minimum-claim and daily-request limits are therefore qualified below and should be checked against the live app display. No new claim or refund process is inferred. 25 November: the issuer’s stated manual-claim start date has arrived. Statements generated before 25 November retain automatic transfer within seven working days; the minimum remains 100 NeuCoins and the daily limit remains up to three successful requests. Blocked/closed-card, unblocking and reissue/variant-change timing rules remain. 19 November: re-read the current HDFC claim PDF and added its blocked/closed-card restriction, NeuCard verification steps and balance-transfer timing for reissued or variant-changed cards. The 25 November start, claim minimum and daily request limit are unchanged.",
    source: 'https://www.hdfc.bank.in/kannada/content/dam/hdfcbankpws/in/en/pdfs/TataNeuCC_neucoins_Claim.pdf', sourceLabel: 'HDFC Bank: Tata NeuCoins claim and redemption process', sourceLocation: 'Document updated 21 October 2026; rechecked 25 November 2026. Page 1: claim process and expiry; page 2: claimable-balance timing; pages 3–4: blocked/closed cards, verification, reissue and variant-change transfer timing.',
    additionalSources: [{ url: 'https://www.hdfc.bank.in/credit-cards/tata-neu-plus-hdfc-bank-credit-card', label: 'HDFC Bank: Plus card, NeuCoins Validity and Redemption' }, {"url":"https://www.tataneu.com/creditcard/","label":"Tata Neu official card page: current manual-claim, statement-date and NeuCoin validity terms, rechecked 24 December 2026"}],
    cardIds: ['tata-neu-infinity-hdfc', 'tata-neu-plus-hdfc'],
    audience: 'Primary holders of Tata Neu Plus and Infinity HDFC Bank credit cards.',
    facts: [
      'Statements before 25 November retain the existing automatic-transfer process. From that date, primary holders must claim spend-earned NeuCoins through the Tata Neu app.',
      'Claimable rewards update within seven working days of the statement. The app balance accounts for claims already processed and any rewards reversed or deducted since that statement. Credit after claiming can take another seven working days.',
      "The HDFC claim PDF updated 21 October previously stated a 100-NeuCoin minimum and up to three successful claims per day. That PDF could not be retrieved on 24 December 2026, so these limits are not independently reconfirmed in this check; follow the current app-displayed limit.",
      'If HDFC unblocks your card at your request, it can take up to three working days before you can initiate a claim.',
      'If the card is closed or blocked, HDFC says NeuCoins cannot be claimed from the card or credited to the Tata Neu Membership account while that status applies; the PDF directs customers to HDFC for further details.',
      'If a lost or stolen card is reissued, the existing unclaimed NeuCoins balance transfers from the old card to the new card within 7 working days. After transfer, the eligible balance becomes available to claim in the Tata Neu app within 7 working days of the next statement generation. HDFC states the same transfer and claim timing for a card-variant change.',
      'After a bank-registered mobile-number change, a new card issue, a variant change or reissue, card details or statement NeuCoins may not appear immediately. HDFC directs the primary holder to NeuCard > Already have a NeuCard / Verify your NeuCard and complete verification.',
    ],
    actions: [
      'Use your bank-registered mobile number, open NeuCard and choose Claim NeuCoins. If the app and statement differ, check for recent claims or reversals and ask HDFC about any remaining difference.',
      'Check expiry warnings on each statement. The usual claim window is 12 months from the statement. A billing-cycle change can move the deadline.',
      'If the card is blocked or closed, HDFC says claims and credit are not allowed while that status applies. Contact HDFC for account-specific details; the PDF does not state an alternative claim or payout route. If the bank unblocks a card at your request, allow up to 3 working days before trying to claim.',
      'If a card is reissued or its Tata Neu variant changes, allow up to 7 working days for the unclaimed-balance transfer and then up to 7 working days after the next statement for the eligible balance to appear. If the card or rewards are not visible after a registered-mobile-number or card change, use the app’s verification flow.',
    "Check the minimum and daily request limit displayed in the current Tata Neu app; the 100-NeuCoin and three-successful-claims-per-day figures in the 21 October HDFC PDF were not re-fetched on 24 December."],
    limits: "Checked 24 December 2026. Tata Neu’s current official page confirms that statements generated on or after 25 November require manual claiming; statements generated earlier retain automatic transfer. Claimable NeuCoins are available within seven working days of the statement date, may be claimed within 12 months, and are credited within seven working days after a successful claim. The HDFC claim PDF dated 21 October could not be retrieved in this check; its previously recorded 100-NeuCoin minimum, three-claims-per-day limit and blocked/closed-card/reissue details are not independently reconfirmed here. Follow the live app display and current issuer instructions. No refund or alternative payout process is inferred.",
  },
  {
    slug: 'sbm-zet-late-fee-october-2026',
    title: "SBM ZET: current KFS and consolidated MITC show 5%; legacy fee applicability remains held",
    summary: "The current official ZET KFS and a newer consolidated SBM secured-card MITC both list a late fee of 5% of Total Outstanding Due (₹50 minimum, ₹1,000 maximum). The KFS dates this and the ₹499 + GST cancellation fee within two years of activation to 23 October 2026. An older notice-board PDF still lists ₹299; historical applicability and any retrospective or account-specific charge remain on HOLD.",
    category: 'Credit cards',
    publishedAt: '2026-10-24',
    checkedAt: "2027-01-02",
    eventDate: "2026-10-23",
    dateLabel: "KFS fee changes effective",
    statusLabel: "Clarification checked",
    updateNote: "2 January 2027: the current official consolidated SBM secured-card MITC (smart_banking/pdf/kredit-pe-mitc.pdf) still lists 5% of Total Outstanding Due for SBM ZET, minimum ₹50 and maximum ₹1,000. The older notice-board PDF still lists ₹299, while the current KFS last successfully checked on 24 December dates 5% and the ₹499 + GST cancellation fee to 23 October 2026. The KFS direct PDF was inaccessible in this check and no issuer version/supersession notice reconciles the older copy. Current KFS and newer MITC support the published current 5% schedule; historical applicability and any retrospective/account-specific charge remain on HOLD. 24 December 2026: the current official SBM ZET KFS PDF on sbm.bank.in explicitly dates the 5% late-payment fee (minimum ₹50, maximum ₹1,000) and the ₹499 + GST cancellation fee for cancellation within two years of activation to 23 October 2026. The KFS says future fee/benefit changes are to be notified at least 30 days before implementation. The separate legacy MITC path remains a different document with a conflicting older fee; no issuer version/replacement notice was located to reconcile that legacy copy. Do not infer retrospective charges, a charge on a particular statement, or any refund. 25 November, 12:19 IST source recheck: the official secured-credit-card page’s SBM ZET “MITC & CMA” link and the exact legacy notice-board URL both resolved to the same 52-page consolidated terms-and-conditions PDF. Table 08 lists 5% of Total Outstanding Due, minimum ₹50 and maximum ₹1,000, plus GST. This differs from the 11:22 IST direct-fetch result recorded earlier today, which returned a distinct older PDF listing ₹299 for SBM ZET. The two retrieval results are not reconciled by an issuer version/effective-date notice. The consolidated 5% row has no stated effective date; do not infer which fee applied to a particular account or statement.",
    source: "https://www.sbm.bank.in/pdf/kfs/SBM-Bank-ZET-Credit-Card-KFS.pdf",
    sourceLabel: "SBM Bank: ZET Credit Card Key Fact Statement (KFS)",
    sourceLocation: "Current official SBM ZET KFS, page 1: late-payment fee 5% of Total Outstanding Due (minimum ₹50, maximum ₹1,000), marked effective 23 October 2026; card cancellation ₹499 + GST if cancelled within two years of activation, also marked effective 23 October 2026. The KFS says future fee/benefit changes will be notified at least 30 days before implementation. A separate legacy MITC path remains discrepant.",
    additionalSources: [
      { url: 'https://www.sbm.bank.in/smart_banking/pdf/kredit-pe-mitc.pdf', label: 'SBM current consolidated secured-card MITC; Table 08 lists SBM ZET at 5% of Total Outstanding Due, ₹50 minimum and ₹1,000 maximum' },
      {
        url: 'https://www.sbm.bank.in/personal-banking/cards/secured-credit-card',
        label: 'SBM official secured-credit-card page; ZET-specific MITC & CMA link followed 25 November 2026 at 12:19 IST to the consolidated 52-page PDF',
      },
      {
        url: 'https://www.sbm.bank.in/pdf/notice-board/SBM-ZET-Credit-Card-MITC.pdf',
        label: 'Exact legacy notice-board URL; rechecked 25 November 2026 at 12:19 IST and redirected to the same consolidated PDF. Earlier 11:22 IST direct fetch returned a distinct older PDF listing INR 299; retrieval behaviour differed between checks',
      },
    {"url":"https://www.sbm.bank.in/pdf/kfs/SBM-Bank-ZET-Credit-Card-KFS.pdf","label":"Current official SBM ZET KFS showing both 23 October 2026 effective dates"}],
    audience: 'SBM ZET secured credit-card holders checking late-payment charges. Other SBM co-branded card variants have separate product-specific rows; this source-path discrepancy does not establish a fee for any individual account.',
    facts: [
    "The current official SBM ZET Credit Card KFS lists a late-payment fee of 5% of Total Outstanding Due, subject to a ₹50 minimum and ₹1,000 maximum, explicitly marked “With effect from 23rd Oct 2026”.",
    "The same KFS lists a card-cancellation fee of ₹499 + GST if the card is cancelled within two years of activation, also explicitly marked effective 23 October 2026.",
    "The KFS states that the schedule of fees and charges may change at the bank’s discretion and that notice/intimation will be provided at least 30 days before implementation of a change.",
    "The previously inspected legacy MITC path remains a separate document with a conflicting older fee amount. No issuer version or replacement notice was located in this check to reconcile that legacy copy with the current KFS."
],
    actions: [
    "For a current ZET fee reference, read the official KFS and note the 23 October 2026 effective date for the late-payment and early-cancellation fees.",
    "If a statement shows a different fee, ask SBM to identify the exact KFS/MITC version and effective date applicable to that card and statement; do not assume a refund or retrospective adjustment.",
    "Check the current KFS again before relying on any fee schedule, because the document says future changes may be notified at least 30 days before implementation."
],
    limits: "Checked 24 December 2026. The current official ZET KFS explicitly dates only the listed 5% late-payment fee and ₹499 + GST cancellation fee (within two years of activation) to 23 October 2026. The KFS does not provide an issue date in the retrieved text. A separate legacy MITC path remains discrepant and no issuer replacement/version notice was found to reconcile it; this update does not establish which amount applied to an individual account or an earlier statement. It does not infer a refund, cancellation entitlement, retroactive charge or any change to other SBM card variants.",
  },
  {
    slug: 'south-indian-bank-mclr-revision-20-november-2026',
    title: 'South Indian Bank raises every MCLR tenor by 5 bps from 20 November',
    summary: 'The bank’s revised schedule increases all five MCLR tenors by 5 basis points. It applies to new MCLR-linked lending and specified renewals or resets—not automatically to all floating-rate retail loans.',
    category: 'Banking', checkedAt: '2026-11-21', publishedAt: '2026-11-21', announcementDate: '2026-11-18', eventDate: '2026-11-20', dateLabel: 'Revised MCLR schedule effective',
    source: 'https://www.southindianbank.bank.in/userfiles/upload/mclr_20_11_2026.pdf',
    sourceLabel: 'South Indian Bank: MCLR schedule effective 20 November 2026',
    sourceLocation: 'Page 1: tenor-wise MCLR table and applicability clauses; the bank’s current interest-rate page separately labels the schedule effective 20 November; the NSE filing dated 18 November reports the revision.',
    additionalSources: [
      { url: 'https://nsearchives.nseindia.com/corporate/SOUTHBANK_18112026163013_SD_STT_MCLRCHANGE_18NOV2026.pdf', label: 'South Indian Bank: NSE filing dated 18 November 2026' },
      { url: 'https://www.southindianbank.bank.in/quick-links/interest-rates/investors-desk', label: 'South Indian Bank: current interest rates and product-linked benchmarks' },
      { url: 'https://www.southindianbank.bank.in/userfiles/upload/mclr_20_10_2026.pdf', label: 'South Indian Bank: previous MCLR schedule effective 20 October 2026' },
    ],
    audience: 'Existing and prospective South Indian Bank borrowers whose facility is explicitly linked to MCLR, particularly borrowers whose loan is being sanctioned, first disbursed, renewed, reviewed or reset around the effective date. This is not a blanket update for all retail floating-rate borrowers.',
    facts: [
      'South Indian Bank’s exchange filing is dated 18 November 2026 and states that revised MCLR rates take effect on 20 November 2026. The bank’s current interest-rate page now labels its MCLR schedule as effective from 20 November; the bank-hosted one-page schedule carries the same effective date.',
      'The revised schedule lists Overnight MCLR at 8.25%, One-month at 8.60%, Three-month at 9.30%, Six-month at 9.35% and One-year at 9.55%.',
      'Compared with the bank’s previous schedule effective 20 October 2026, each of the five published tenors is 5 basis points higher (0.05 percentage point). This is a comparison of benchmark rates, not a claim that every borrower’s loan rate or EMI rises by the same amount.',
      'The bank’s 20 November schedule says the revised rates apply only to new loans or advances linked to MCLR sanctioned or first disbursed on or after 20 November 2026, and to credit facilities renewed, reviewed or reset on or after that date where switching to an MCLR-linked interest rate is permitted at the borrower’s option. The MCLR remains effective until the next review.',
      'The same schedule states that floating-rate loans to retail, micro and small segments disbursed from 1 October 2019 are linked to the external benchmark (EBLR); floating-rate loans to medium enterprises from 1 April 2020 are also linked to EBLR. The bank’s current rate page separately lists repo-linked EBLR products and MCLR-linked schemes.',
      'MCLR is a benchmark, not the complete customer loan rate. The applicable spread, product terms, contractual reset frequency and benchmark tenor determine the rate that applies to a particular facility.',
    ],
    actions: [
      'Check the loan sanction letter, Key Facts Statement and latest statement for the benchmark (MCLR or EBLR/repo), applicable tenor, spread and next reset date. Do not assume the MCLR update applies just because the loan is with South Indian Bank.',
      'If the facility is MCLR-linked, compare the tenor shown in the loan documents with the new schedule and ask the bank for the revised rate and next reset date for that specific account.',
      'For a new MCLR-linked loan sanctioned or first disbursed on or after 20 November, ask the bank to confirm the applicable tenor and spread in writing before accepting the offer.',
      'For an existing facility being renewed, reviewed or reset, confirm whether a switch to MCLR is permitted at the borrower’s option under the facility terms; the schedule does not make every existing loan switch automatically.',
      'If the loan is EBLR/repo-linked, do not apply these MCLR figures to it. Check the applicable EBLR benchmark and product-specific terms separately.',
    ],
    limits: 'Checked 21 November 2026. Announcement / exchange-filing date: 18 November 2026. Effective date: 20 November 2026. The five MCLR tenors each rose 5 basis points versus the bank’s 20 October schedule. Applicability is limited to new MCLR-linked loans or advances sanctioned or first disbursed on or after 20 November and facilities renewed, reviewed or reset on or after that date where switching to MCLR is permitted at the borrower’s option. The bank states that floating retail, micro and small loans disbursed from 1 October 2019, and medium-enterprise floating loans from 1 April 2020, are EBLR-linked. The MCLR schedule does not establish an automatic rate or EMI change for every existing borrower; impact depends on the loan’s benchmark, spread, reset clause and tenor. No customer-specific EMI calculation, universal borrower impact or rate-switch entitlement is inferred.',
  },

  {
    slug: 'epfo-cbt-approves-proposed-withdrawal-changes-not-yet-effective-november-2026',
    title: 'EPFO board approves PF withdrawal changes, but new rules are not yet in force',
    summary: 'The 19 November CBT release records approval of a 10% minimum balance, a shorter final-withdrawal wait and voluntary retirement SWP. Formal implementation details and an effective date remain unconfirmed.',
    category: 'Pensions',
    checkedAt: '2026-11-25',
    publishedAt: '2026-11-25',
    announcementDate: '2026-11-19',
    eventDate: '2026-11-19',
    dateLabel: 'CBT approval announced',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338667&lang=1&reg=1',
    sourceLabel: 'Ministry of Labour & Employment: 240th CBT meeting release',
    sourceLocation: 'PIB release posted 19 November 2026 at 6:28 PM: paragraphs on the proposed EPF-member Systematic Withdrawal Plan and the Board-approved minimum-balance and final-withdrawal waiting-period provisions.',
    audience: 'EPF members considering partial or final withdrawal, employees approaching retirement, and families reviewing how retirement savings may eventually be paid out.',
    facts: [
      'The Ministry of Labour & Employment reported on 19 November 2026 that the 240th Central Board of Trustees (EPF) meeting approved several EPFO proposals. This article reports the Board decision as announced by PIB; it does not treat the announcement as an already-operative EPF Scheme amendment.',
      'For the minimum-balance and final-withdrawal provisions, the PIB release says the Board approved reducing the minimum balance to be maintained from 25% to 10% and reducing the waiting period for final PF withdrawal from 12 months to 2 months. The release does not state a commencement date or provide the final amended scheme text for these provisions.',
      'The Board also approved a proposal for a voluntary Systematic Withdrawal Plan (SWP) for retiring EPF members. The release describes possible monthly, quarterly or half-yearly instalments instead of taking the accumulated PF savings in one go.',
      'The PIB release says the SWP proposal would be voluntary and that the remaining corpus would continue to generate returns. It also describes a possible option for a nominee or dependent to withdraw the remaining balance or continue periodic payments if the member dies during the payout period; the detailed rules and eligibility are not supplied in the release.',
      'For the SWP, the same PIB release says the necessary EPF Scheme amendments will be notified after approval from the Ministry. It does not provide a launch date, application process, payout formula, final eligibility rules or tax treatment.',
      'The official announcement therefore confirms a Board-approved policy development, not a presently available new withdrawal facility. No automatic change to an existing member claim, balance or settlement date is inferred.'
    ],
    actions: [
      'If you need to submit an EPF claim now, follow the current EPFO member-portal instructions and rules shown for your claim type. Do not calculate an available withdrawal using the announced 10% or 2-month figures until the formal change is notified and effective.',
      'If you are planning retirement withdrawals, wait for the official EPF Scheme amendment and EPFO implementation guidance before relying on SWP frequency, payout amount, nominee treatment or tax details.',
      'Check the EPFO and Ministry of Labour & Employment official channels for the implementing notification. Keep the PIB announcement as evidence of the Board decision, not as proof that the new facility is live.'
    ],
    limits: 'Announcement date: 19 November 2026. Checked and published: 25 November 2026. The PIB release records the CBT decision but does not state an effective date for the 10% minimum-balance or 2-month final-withdrawal provisions. It describes the SWP as a proposal and says the necessary EPF Scheme amendments will be notified after Ministry approval. No implementing Gazette notification or EPFO launch instruction was identified in this check. Eligibility, application steps, payout calculations, tax treatment, treatment of pending claims and the exact commencement date remain unverified. Until formal implementation, members should use the rules and claim instructions currently in force; no new withdrawal entitlement or guaranteed payout is asserted.'
  },


{
    slug: 'sgb-2021-22-series-viii-premature-redemption-price-december-2026',
    title: 'SGB 2021–22 Series VIII: RBI sets ₹12,613 per unit for 7 December premature redemption',
    summary: 'RBI set ₹12,613 per unit for SGB 2021–22 Series VIII due on 7 December 2026. The 6–27 November request window has closed; the price notice does not reopen it.',
    category: 'Markets',
    checkedAt: '2026-12-05',
    publishedAt: '2026-12-05',
    announcementDate: '2026-12-04',
    eventDate: '2026-12-07',
    dateLabel: 'Premature-redemption date',
    updateNote: 'Checked 5 December: RBI’s 4 December price notice sets ₹12,613 per unit for this tranche’s 7 December premature-redemption date. The calendar request window closed on 27 November; the price notice does not reopen it.',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64127',
    sourceLabel: 'RBI Press Release 2026-2027/1649: SGB 2021–22 Series VIII premature-redemption price notice',
    sourceLocation: 'RBI press release dated 4 December 2026, paragraphs 1–2: tranche and issue date, 7 December premature-redemption date, ₹12,613 per-unit price and the three-business-day IBJA 999-purity gold-price basis.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63416', label: 'RBI SGB premature-redemption calendar for October 2026–March 2027, row 30: 7 December due date and 6–27 November investor request window' },
      { url: 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/SGBN21102021.pdf', label: 'Government of India SGB 2021–22 Series VIII issue notification dated 21 October 2021' }
    ],
    audience: 'Holders of SGB 2021–22 Series VIII, issued on 7 December 2021, who submitted a premature-redemption request for 7 December 2026 through a receiving office, NSDL, CDSL or RBI Retail Direct.',
    facts: [
      'RBI’s press release dated 4 December 2026 sets the premature-redemption price for SGB 2021–22 Series VIII due on 7 December 2026 at ₹12,613 per unit.',
      'The announced price is based on the simple average of IBJA-published closing prices for 999-purity gold on the three preceding business days: 2, 3 and 4 December 2026. It applies to this tranche and redemption date only.',
      'RBI’s 21 August 2026 calendar identifies SGB 2021–22 Series VIII as issued on 7 December 2021, with premature redemption due on 7 December 2026 and an investor request window from 6 to 27 November 2026. That request window has closed.',
      'The price notice states that premature redemption may be permitted after the fifth year from issue on an interest-payment date. It does not announce a fresh request window or reopen the calendar window that closed on 27 November.',
      'The announced price does not confirm whether an individual request was accepted, the number of units accepted, the date funds will be credited or the tax treatment of a particular holding.'
    ],
    actions: [
      'If you submitted a request within 6–27 November, match the Series VIII tranche and 7 December 2021 issue date on your holding record, retain the request acknowledgement and check the accepted unit count and redemption entry with the receiving office, NSDL, CDSL or RBI Retail Direct through which you hold the bond.',
      'If no request was submitted by 27 November, do not treat the 4 December price announcement as reopening the request window.',
      'Do not use ₹12,613 as a current market quote or as the redemption price for another SGB tranche; RBI’s figure is specific to SGB 2021–22 Series VIII for the 7 December 2026 date.'
    ],
    limits: 'Checked 5 December 2026. Announcement date: 4 December 2026. Premature-redemption date: 7 December 2026. RBI’s calendar request window was 6–27 November 2026 and is closed. ₹12,613 per unit applies only to SGB 2021–22 Series VIII for this date and is based on the specified IBJA gold-price average. The price notice does not verify an individual request, accepted units, payment-credit date or tax outcome. It does not reopen the request window and is not a current secondary-market quote or a recommendation to redeem.'
  },

  {
    slug: 'rbi-loan-interest-rate-disclosure-draft-december-2026',
    title: 'RBI proposes a common way to compare loan interest rates: comments open until 29 December',
    summary: 'RBI’s 8 December draft package proposes clearer rate and APR disclosures for loans across nine categories of regulated lenders. The commercial-bank draft would require fixed-rate borrowers to see the applicable rate and floating-rate borrowers to see the benchmark, reset frequency and spread in the sanction letter and KFS/MITC; it also proposes standard online rate tables. These are proposals, not rules in force.',
    category: 'Banking',
    checkedAt: '2026-12-14',
    publishedAt: '2026-12-14',
    announcementDate: '2026-12-08',
    eventDate: '2026-12-29',
    dateLabel: 'Public feedback deadline for draft directions',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64150',
    sourceLabel: 'RBI Press Release 2026-2027/1672: Draft Amendment Directions for Disclosure of Interest Rates on Loans by Regulated Entities',
    sourceLocation: 'RBI press release dated 8 December 2026, paragraphs 1–3: objective, nine entity-specific draft directions and 29 December 2026 feedback deadline. The commercial-bank draft, paragraphs 3–4 and proposed Annex II(A1), specifies sanction-letter/KFS/MITC disclosures and a standard website/mobile-app table.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5245', label: 'RBI draft: Commercial Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5246', label: 'RBI draft: Small Finance Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5247', label: 'RBI draft: Local Area Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5248', label: 'RBI draft: Regional Rural Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5249', label: 'RBI draft: Urban Co-operative Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5250', label: 'RBI draft: Rural Co-operative Banks – Responsible Business Conduct Sixth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5251', label: 'RBI draft: NBFCs – Responsible Business Conduct Fourth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5252', label: 'RBI draft: All India Financial Institutions – Responsible Business Conduct Fourth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5253', label: 'RBI draft: Housing Finance Companies Fourth Amendment Directions, 2026' }
    ],
    audience: 'People comparing or applying for personal, housing, vehicle, education, gold-backed, microfinance or business loans from the regulated lender categories listed by RBI; existing borrowers checking what a lender may disclose in future. The nine drafts are entity-specific and do not make every lender or product subject to identical clauses.',
    facts: [
      'RBI announced the consultation package on 8 December 2026. It consists of nine separate draft amendment directions covering commercial banks, small finance banks, local area banks, regional rural banks, urban co-operative banks, rural co-operative banks, NBFCs, All India Financial Institutions and Housing Finance Companies.',
      'RBI says the review is intended to harmonise existing instructions on disclosure of interest rates on loans by regulated entities, including the instructions specifically addressing microfinance loans.',
      'In the commercial-bank draft, proposed paragraph 53(1A) would require a fixed-rate borrower’s applicable rate, or for a floating-rate loan the benchmark, reset frequency and spread, to be stated in the sanction/loan-approval letter and the KFS or MITC, as applicable.',
      'The commercial-bank draft also proposes that banks display information on individual and MSME loan rates on their website and mobile app, if available, using a standard table. The proposed table separates fixed, floating and hybrid products and includes current rates/APR alongside minimum, maximum and weighted-average rates charged in the previous quarter.',
      'The proposed table lists consumer-relevant categories such as housing, car and two-wheeler loans, education, personal loans, gold/silver-backed loans, loans against property or deposits, professional loans, microfinance and agricultural loans. It also lists business lending categories by borrower and facility type.',
      'The commercial-bank draft says the displayed information should be updated promptly when it changes and made suitably available on the bank’s digital lending apps operated by the bank or its lending service provider.',
      'The commercial-bank draft states an intended commencement date of 1 April 2027. That date belongs to the draft and is not an operative commencement date unless and until the final directions are issued. The other eight entity-specific drafts must be read on their own terms.',
      'The public feedback deadline stated by RBI is 29 December 2026. RBI provides the Connect 2 Regulate route and the email address mcsdorfeedback@rbi.org.in, with the full name of the relevant draft in the subject line.',
      'This is a disclosure proposal, not a rate cut, interest-rate cap, loan approval rule or promise that a borrower’s EMI will fall. A lender’s quoted rate still depends on the product, borrower profile, benchmark, spread and contract.'
    ],
    actions: [
      'When comparing a loan today, continue to rely on the lender’s current sanction letter, Key Facts Statement, MITC and applicable loan agreement; do not treat this consultation draft as an already-effective disclosure right.',
      'For a floating-rate offer, check the benchmark, spread and reset frequency stated in the current documents. For a fixed-rate offer, check the actual rate and whether the contract permits any later change.',
      'Compare APR and the complete fees/charges in the current KFS rather than comparing a headline interest rate alone. The draft does not replace existing KFS requirements while it remains under consultation.',
      'If you are an affected borrower, lender or other stakeholder, review the draft that matches the lender category and submit any feedback through RBI’s stated channel by 29 December 2026. Do not assume that one entity’s draft wording applies verbatim to every other category.',
      'Recheck the final RBI directions before relying on the proposed 1 April 2027 commencement date or expecting a lender website/app rate table.'
    ],
    limits: 'Announcement date: 8 December 2026. Independent check: 14 December 2026. Public feedback deadline: 29 December 2026. The RBI package contains nine separate consultation drafts; this summary describes the package and uses the commercial-bank draft as a clearly identified example. The commercial-bank draft proposes commencement from 1 April 2027, but the date and wording remain proposals until final directions are issued. The other eight documents are linked separately and may contain entity-specific wording, applicability and commencement clauses. No new customer entitlement, mandatory rate cap, automatic repricing, EMI reduction, loan approval guarantee or refund right is asserted. Existing applicable directions and each lender’s current KFS, sanction letter, MITC and agreement continue to govern until any final amendment becomes effective.'
  },


  {
    slug: 'sebi-sme-ipo-framework-board-approved-gazette-pending-december-2026',
    title: 'SEBI approves upcoming SME IPO reforms: ₹1 lakh minimum application is not live yet',
    summary: 'SEBI’s Board approved SME IPO changes on 22 December, including a proposed reduction in minimum application value from ₹2 lakh to ₹1 lakh (four ₹25,000 lots) and at least one minimum lot for each retail applicant, subject to availability. The Official Gazette notification is still pending; a 90-day transition begins only after notification.',
    category: 'Markets',
    checkedAt: '2026-12-24',
    publishedAt: '2026-12-24',
    announcementDate: '2026-12-22',
    eventDate: 'Not yet notified',
    dateLabel: 'Gazette notification and transition pending',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797943932566.pdf',
    sourceLabel: 'SEBI Press Release 85/2026: Key decisions taken in the Board Meeting dated 22 December 2026',
    sourceLocation: 'Pages 1–5: SME IPO framework, minimum application value, retail allotment, market-cap thresholds, one-share trading lot, market-making and 90-day transition. Pages 6–7: monitoring agency and issue-proceeds disclosure changes.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/dec-2026/key-decisions-taken-in-the-sebi-board-meeting-dated-22nd-december-2026_106422.html', label: 'SEBI official HTML press release, PR 85/2026, dated 22 December 2026' }
    ],
    audience: 'Retail investors reviewing SME IPO offer documents and holders of securities listed on SME platforms.',
    facts: [
      'At its 22 December 2026 Board meeting, SEBI approved amendments to the ICDR Regulations governing SME IPOs. The Board press release says the amendments will be notified in the Official Gazette; Board approval alone does not make the changes effective.',
      'The approved framework reduces the minimum SME IPO application value from ₹2 lakh to ₹1 lakh, comprising four lots of ₹25,000 each.',
      'The approved framework provides for at least one minimum lot to each Retail Individual Investor, subject to availability; any remaining shares are to be allotted on a proportionate basis. This is not a guarantee of allotment.',
      'The minimum number of allottees in an SME IPO is to increase from 200 to 500 under the approved framework.',
      'Issuer market-capitalisation thresholds are also revised: up to ₹1,000 crore requires the SME Platform; above ₹1,000 crore and up to ₹4,000 crore may use either platform subject to conditions; above ₹4,000 crore requires the Main Board.',
      'The minimum trading lot for SME-platform securities is to reduce to one share, and compulsory market making is to be discontinued. SEBI says both changes will apply to existing and new securities only from dates specified in separate circulars.',
      'SEBI also approved issue-proceeds monitoring changes: a monitoring agency for all issuances except an offer for sale by selling shareholders, direct submission of reports to stock exchanges, and a ₹50,000 fine per instance of issuer non-cooperation reported by the monitoring agency.',
      'The Board press release provides for a 90-day transition period from the date of Gazette notification. During that period, issuers may opt for the existing or revised framework subject to conditions; thereafter the revised framework will mandatorily apply to fresh filings. Separate applicability provisions govern issues at different stages and existing lock-ins.'
    ],
    actions: [
      'Treat the ₹1 lakh minimum application value and revised retail allotment provisions as upcoming. For any SME IPO open now, follow its current offer document and exchange notices until the Gazette notification and transition provisions are published.',
      'Do not assume the one-share trading lot or removal of compulsory market making is already in force; SEBI says separate circulars will specify those dates.',
      'Read the final notified regulations and the specific IPO’s offer document before relying on any application, allotment, lock-in or trading rule.',
      'A minimum lot for each retail applicant is subject to availability and does not guarantee allotment or investment returns.',
      'No IPO scoring, ranking or valuation formula is changed by this Board approval; wait for the notified rules and complete effective-date details.'
    ],
    limits: 'Announcement date: 22 December 2026. Independent check: 24 December 2026. No commencement date is stated in PR 85/2026; the press release says the amendments will be notified in the Official Gazette and a 90-day transition will run from that notification. The one-share trading lot and discontinuation of compulsory market making require separate circulars. The final notified regulations and issue-specific offer documents control. This is an upcoming regulatory change, not a current application instruction, allotment guarantee or investment recommendation. No CredoNomics IPO ranking formula is changed.',
  },
  {
    slug: 'rbi-internal-grievance-redress-draft-december-2026',
    title: 'RBI proposes a stronger complaint-handling framework for banks and NBFCs',
    summary: 'RBI’s 11 December consultation proposes a more consistent complaint lifecycle, from lodging and tracking through resolution and closure, with stronger governance, disclosures and support for vulnerable customers. Public feedback is open until 1 January 2027. These are draft amendments, not new operative complaint deadlines or compensation rights.',
    category: 'Banking',
    checkedAt: '2026-12-24',
    publishedAt: '2026-12-14',
    updateNote: 'Rechecked 24 December 2026: added clause-level examples from the entity-specific draft texts; the consultation remains open and no draft is in force.',
    announcementDate: '2026-12-11',
    eventDate: '2027-01-01',
    dateLabel: 'Public feedback deadline for draft directions',
    statusLabel: 'Implementation date unconfirmed',
    source: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64187',
    sourceLabel: 'RBI Press Release 2026-2027/1709: Draft Amendment Directions on Internal Grievance Redress Mechanism',
    sourceLocation: 'RBI press release dated 11 December 2026, paragraphs 1–4, plus the linked entity-specific draft texts. The commercial-bank draft (RBI draft page Id=5256) proposes a 30-day fallback only where no category-specific RBI/NPCI/card-network timeline exists; central complaint registration and tracking; prompt acknowledgement; accessible complaint channels; and monthly Grievance Redress Day. Its commencement date remains the placeholder [date]. Other entity categories have separate draft texts and must be checked independently.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5256', label: 'RBI draft: Commercial Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5257', label: 'RBI draft: Small Finance Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5258', label: 'RBI draft: Payments Banks – Responsible Business Conduct Fourth Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5259', label: 'RBI draft: Local Area Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5260', label: 'RBI draft: Regional Rural Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5261', label: 'RBI draft: Urban Co-operative Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5262', label: 'RBI draft: Rural Co-operative Banks – Responsible Business Conduct Seventh Amendment Directions, 2026' },
      { url: 'https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5263', label: 'RBI draft: NBFCs – Responsible Business Conduct Fifth Amendment Directions, 2026' }
    ],
    audience: 'Customers of the eight categories of regulated entities listed in RBI’s release, including commercial and small finance banks, payments banks, co-operative and regional rural banks, local area banks and NBFCs. The draft framework is entity-specific; the same clause should not be assumed to apply identically to every regulated entity.',
    facts: [
      'RBI announced the consultation on 11 December 2026 and says the proposed framework consolidates and strengthens instructions across the complaint lifecycle, from lodging to resolution and closure.',
      'RBI identifies governance and accountability, ease of lodging and tracking complaints, quality and timeliness of resolution, transparency through disclosures, preventive grievance redress and assistance to vulnerable customers as the proposed focus areas.',
      'The release lists eight separate draft amendment directions: Commercial Banks, Small Finance Banks, Payments Banks, Local Area Banks, Regional Rural Banks, Urban Co-operative Banks, Rural Co-operative Banks and NBFCs.',
      'The public feedback deadline is 1 January 2027. RBI provides the Connect 2 Regulate route and the email address prd1.cepd@rbi.org.in, with the full name of the relevant draft in the subject line.',
      'The commercial-bank draft defines an “applicable timeline” by first referring to any specific RBI, NPCI, card-network or other applicable regulatory timeline; only where no such specific timeline exists does it propose a 30-day period from the bank’s receipt of the complaint. This is draft wording for the commercial-bank category, not a new 30-day rule currently in force or a universal deadline for every regulated entity.',
      'The commercial-bank draft proposes a centralised complaint-management system, prompt registration and a unique reference number. It proposes immediate automated acknowledgement for digital complaints, acknowledgement at receipt for in-person and telephone complaints, and acknowledgement by the next working day for post, courier and other non-digital complaints.',
      'The same commercial-bank draft proposes that complaints should not be misclassified as enquiries, suggestions, feedback or service requests; customers should be able to track status using the unique reference number; and unresolved complaints beyond the applicable timeline should receive periodic updates at intervals not exceeding 15 days.',
      'The commercial-bank draft also proposes multiple accessible complaint channels, assisted lodging for vulnerable customers, complaint information in English, Hindi and the local language at physical contact points, a prominent “Complaints” section and “Lodge a Complaint” facility on the bank website, plus at least one fixed Grievance Redress Day each month at banks with physical branches.',
      'The commercial-bank draft leaves its commencement date as “[date]”. The RBI press release separately lists seven other entity-specific drafts; their exact clauses and any later finalisation must be checked against the matching document.',
      'The release does not establish a new operative customer complaint-resolution deadline, automatic escalation entitlement, compensation amount, refund guarantee or a change to the operative RBI Integrated Ombudsman Scheme. These drafts must not be described as already effective.'
    ],
    actions: [
      'If you have an unresolved complaint now, continue to use the regulated entity’s currently published grievance process and the applicable RBI Ombudsman framework; do not wait for these draft amendments.',
      'Keep the complaint reference, submission date, supporting documents and the entity’s written response so you can track the case under the current process.',
      'If you are reviewing the proposal, open the draft for the correct regulated-entity category. Do not assume that the commercial-bank wording or any other single draft applies verbatim to every entity.',
      'For the commercial-bank draft, note that the proposed 30-day fallback would apply only where no more specific RBI, NPCI, card-network or other regulatory timeline exists. Continue using the currently applicable timeline for your complaint today.',
      'If you submit feedback, identify the correct entity-specific draft and distinguish proposed wording from current rights. The commercial-bank draft’s proposed acknowledgement, tracking, accessibility and escalation features can be commented on separately; they are not yet enforceable customer entitlements.',
      'Affected stakeholders may submit feedback by 1 January 2027 using RBI’s Connect 2 Regulate route or the email channel and subject format specified in the official release.'
    ],
    limits: 'Announcement date: 11 December 2026. Independent recheck: 24 December 2026 (the article was first published on 14 December 2026). Public feedback deadline: 1 January 2027. This is a consultation package comprising eight entity-specific drafts. The summary reports RBI’s stated objectives and scope; detailed clauses and applicability must be checked in the draft matching the regulated entity. No commencement date is asserted. The release does not create new operative complaint deadlines, compensation rights, refund eligibility, automatic escalation or a guarantee of a particular complaint outcome. Existing applicable complaint procedures and RBI schemes remain relevant unless and until final amendments are issued and become effective.'
  },
{
    slug: 'sebi-fractional-real-estate-unregulated-platform-caution-december-2026',
    title: 'SEBI cautions against unregulated fractional real-estate platforms: verify the exact vehicle',
    summary: 'SEBI’s 21 December public notice warns that certain platforms offering fractional property exposure through shares, units or digital tokens are not SEBI-regulated and do not provide access to SEBI’s grievance mechanism. Registered REITs and SM-REITs are a distinct regulated category; check the exact trust and offering.',
    category: 'Markets',
    checkedAt: '2026-12-24',
    publishedAt: '2026-12-24',
    announcementDate: '2026-12-21',
    eventDate: '2026-12-21',
    dateLabel: 'SEBI public caution issued',
    statusLabel: 'Investor advisory',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797848868907.pdf',
    sourceLabel: 'SEBI Press Release 84/2026: Cautionary Notice to Public regarding unregulated platforms offering fractional ownerships in real estate',
    sourceLocation: 'SEBI public notice dated 21 December 2026: certain platforms offer fractional real-estate exposure through shares, units or digital tokens; SEBI says these platforms are not regulated by it, their activities do not fall under the SEBI REIT Regulations, 2014, and disputes do not have access to SEBI grievance-redress mechanisms. The notice distinguishes SEBI-registered REITs and SM-REITs and lists their stated safeguards.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/media-and-notifications/press-releases/dec-2026/cautionary-notice-to-public-regarding-unregulated-platforms-offering-fractional-ownerships-in-real-estate_106391.html', label: 'SEBI official notice page, 21 December 2026' },
      { url: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=42', label: 'SEBI official register: Real Estate Investment Trusts' },
      { url: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=48', label: 'SEBI official register: Registered SM REITs' }
    ],
    audience: 'Consumers considering fractional real-estate exposure through an app or platform that issues shares, units or digital tokens, and people comparing such offers with SEBI-registered REITs or SM-REITs.',
    facts: [
      'SEBI Press Release 84/2026, dated 21 December 2026, says it has come to its notice that certain technology platforms and entities offer fractional ownership in real-estate properties to the public through shares, units or digital tokens while promising capital appreciation and regular income.',
      'SEBI cautions that the platforms described in the notice are not regulated by SEBI and that their activities do not come under the SEBI (Real Estate Investment Trusts) Regulations, 2014. SEBI says investors in these unregulated arrangements do not have recourse to its grievance-redress mechanisms if a problem or dispute arises.',
      'The notice distinguishes those platforms from REITs and SM-REITs registered with SEBI under the REIT Regulations. It lists safeguards for the registered vehicles: qualified managers, an independent trustee holding the property for investors, regular independent valuation, periodic investor information, and units listed and traded on a stock exchange.',
      'The notice also says registered REITs and SM-REITs cannot invest in vacant land, agricultural land or mortgages, except mortgage-backed securities.',
      'SEBI publishes separate official registers for REITs and SM-REITs. On 24 December 2026, the REIT register page displayed a date note of 23 December 2026, while the SM-REIT register page displayed an “as on date Apr 01, 2025” note despite showing a trust entry with validity beginning 12 October 2026. The SM-REIT page’s date header is therefore inconsistent with one of its displayed entries; treat the register as a directory and cross-check the exact trust, registration number and current status against SEBI’s latest records and the offer document. The presence of an app or platform on a marketplace is not evidence that the underlying investment vehicle is SEBI-registered.',
      'The notice is a public caution, not a blanket prohibition on every fractional real-estate arrangement. It does not say that every platform, property co-ownership structure or real-estate investment is unlawful.'
    ],
    actions: [
      'Before considering an offer, identify the exact legal issuer, trust or investment vehicle and the instrument being issued (for example, shares, units or digital tokens). Do not rely only on the app or platform brand name.',
      'Check the exact trust or vehicle against SEBI’s official REIT and SM-REIT registers, then cross-check the registration number and current status against the latest SEBI records and the offer document. The SM-REIT register page currently carries an older date header despite displaying a 2026 registration entry, so do not rely on that date header alone.',
      'Read the applicable offer document and understand property title, valuation, fees, rental assumptions, liquidity and exit terms. A promise of regular income or capital appreciation is not a guarantee.',
      'If the offer is through an unregulated platform of the kind described in SEBI’s notice, understand that SEBI’s investor grievance-redress mechanisms are not available for disputes arising from that arrangement.',
      'Do not assume this notice creates an automatic refund, compensation, exit or recovery process for an existing investment.'
    ],
    limits: 'SEBI announcement date: 21 December 2026 (Press Release 84/2026). Independent check: 24 December 2026. No separate commencement date is stated; this is a public cautionary notice, not a new product-effective-date rule. The notice addresses certain platforms offering fractional real-estate exposure through shares, units or digital tokens and states that those described arrangements are not regulated by SEBI and do not fall under the SEBI REIT Regulations. It must not be generalised into a blanket ban or a claim that every real-estate co-ownership arrangement is unlawful. Registered REITs and SM-REITs are distinct regulated vehicles; verify the exact trust and offer, not just the platform name. As checked on 24 December 2026, SEBI’s REIT register page showed a 23 December 2026 date note, but the SM-REIT register page showed an “as on date Apr 01, 2025” header while listing an entry with validity from 12 October 2026; the SM-REIT register’s snapshot date is inconsistent and is not treated here as a definitive current list. Confirm current registration directly against SEBI’s latest records and the offer document. The notice does not promise refund, compensation, liquidity, exit or a particular investment outcome. No ranking formula or product score is changed.'
  },

{
  "slug": "canara-bank-sms-alert-thresholds-january-2027",
  "title": "Canara Bank sets different SMS-alert thresholds for credits and debits from 1 January",
  "summary": "From 1 January 2027, Canara Bank says instant SMS alerts for electronic banking transactions will be sent only for credits above ₹500 and debits above ₹200. Email notifications for all digital transactions continue where an email ID is registered and updated.",
  "category": "Banking",
  "checkedAt": "2026-12-15",
  "announcementDate": "2026-12-01",
  "eventDate": "2027-01-01",
  "dateLabel": "Issuer-notified SMS-alert thresholds take effect",
  "source": "https://www.canarabank.bank.in/what-s-new",
  "sourceLabel": "Canara Bank official What's New notice, updated 1 December 2026",
  "sourceLocation": "Canara Bank's official What's New page: customer notice immediately above the latest press-release links; specifies effective 01.01.2027, credit transactions above ₹500, debit transactions above ₹200, and continued email notifications for all digital transactions where an email ID is registered and updated.",
  "audience": "Canara Bank customers who use SMS alerts to monitor electronic banking credits and debits.",
  "facts": [
    "Canara Bank's official notice, marked updated on 1 December 2026, says the revised alert policy takes effect on 1 January 2027.",
    "From that date, instant SMS alerts will be sent only for credit transactions strictly above ₹500 and debit transactions strictly above ₹200. The two thresholds are different; the wording does not include transactions equal to the stated amounts.",
    "Email notifications continue for all digital transactions where an email ID is registered and updated with the bank.",
    "The notice concerns transaction-alert delivery. It does not say that the underlying transactions, payment channels, OTPs or every other bank communication are being discontinued."
  ],
  "actions": [
    "Before 1 January 2027, check that your email ID is registered and updated with Canara Bank if you rely on electronic transaction notifications.",
    "From the effective date, do not assume an SMS will arrive for a credit of ₹500 or less or a debit of ₹200 or less; use the bank's email notifications and account records as appropriate.",
    "Keep the different credit and debit thresholds separate when reviewing alerts."
  ],
  "limits": "Independent check: 15 December 2026. The issuer page labels the notice updated 1 December 2026; it does not separately state the original announcement date. Effective date: 1 January 2027. Threshold wording is 'above', not 'at or above'. Email notifications are conditional on an email ID being registered and updated. The notice does not establish that OTPs, authentication messages or all other SMS categories stop, nor does it promise an alternative real-time channel for transactions below the thresholds."
},
{
  "slug": "airtel-payments-bank-sms-alerts-january-2027",
  "title": "Airtel Payments Bank to stop SMS alerts for transactions of ₹500 and below from 1 January",
  "summary": "Airtel Payments Bank's current Savings Account and Wallet terms both state that from 1 January 2027 instant SMS alerts will be sent only for transactions above ₹500. For transactions of ₹500 or below, the bank may use in-app, push or other channels under its internal policies; email alerts apply where a verified email address is registered.",
  "category": "Banking",
  "checkedAt": "2026-12-15",
  "eventDate": "2027-01-01",
  "dateLabel": "Issuer terms' SMS-alert change takes effect",
  "source": "https://www.airtelpayments.bank.in/static/terms-conditions/savings-account",
  "sourceLabel": "Airtel Payments Bank Savings Account terms, clause 2.30; read with Wallet terms",
  "sourceLocation": "Savings Account terms, clause 2.30 (transaction alerts), lines 500–503 in the current published document; Wallet terms, detailed clause 5, lines 369–370. Both specify the same 1 January 2027 effective date and ₹500 threshold. Savings Account terms state email alerts for verified registered addresses.",
  "additionalSources": [
    {
      "url": "https://www.airtelpayments.bank.in/static/terms-conditions/wallet",
      "label": "Airtel Payments Bank Wallet terms, detailed clause 5: same SMS threshold and email condition"
    }
  ],
  "audience": "Airtel Payments Bank Savings Account and Wallet customers who rely on SMS transaction alerts.",
  "facts": [
    "The current Savings Account terms, clause 2.30, and the Wallet terms, detailed clause 5, both state that the change takes effect on 1 January 2027.",
    "From that date, the bank says it will send instant SMS alerts for transactions exceeding ₹500; SMS alerts will not be sent for transactions of ₹500 or below.",
    "For transactions at or below ₹500, the bank may provide alerts through in-app notifications, push notifications or other available channels, in accordance with its internal policies. The wording is discretionary and does not guarantee a push or in-app alert for every such transaction.",
    "Email alerts are stated for customers with a verified email address registered with the bank.",
    "The savings-account and wallet documents independently contain the same threshold. This summary is limited to those two product terms and does not extend the claim to other Airtel Payments Bank products."
  ],
  "actions": [
    "Before 1 January 2027, check that the email address registered with Airtel Payments Bank is verified and accessible if you want to continue receiving email transaction alerts.",
    "From the effective date, do not rely on SMS alerts for transactions of ₹500 or below in the covered Savings Account or Wallet products.",
    "Check the app and account or wallet transaction history as well; alternative low-value alerts depend on the bank's internal policies."
  ],
  "limits": "Independent check: 15 December 2026. The current terms state the effective date as 1 January 2027 but do not separately identify the announcement/publication date of the amendment. The threshold is strictly 'exceeding ₹500'; transactions of exactly ₹500 are included in the no-SMS group. Alternative channels are discretionary, not guaranteed. Email alerts require a verified registered email address. The change is confined here to Savings Account and Wallet terms; it does not establish the status of OTPs, authentication messages or other products/communications, and it does not create any refund or compensation entitlement."
},
{
  "slug": "rbi-rural-cooperative-housing-loan-tenor-april-2027",
  "title": "RBI revises rural co-operative bank housing-loan tenor and moratorium rules from April 2027",
  "summary": "RBI's 10 December amendment, effective 1 April 2027, sets a maximum 20-year housing-loan tenor including moratorium for rural co-operative banks with deposits up to ₹1,000 crore. Larger RCBs may set tenors under Board-approved policies. Moratorium is limited to under-construction homes; completed-home purchases are excluded.",
  "category": "Banking",
  "checkedAt": "2026-12-15",
  "announcementDate": "2026-12-10",
  "eventDate": "2027-04-01",
  "dateLabel": "RBI amendment directions take effect",
  "source": "https://www.rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx?Id=13784",
  "sourceLabel": "RBI/2026-27/329: Rural Co-operative Banks – Credit Facilities Amendment Directions, 2026",
  "sourceLocation": "RBI Circular dated 10 December 2026, paragraphs 3(1)(i)–(vii) and 4: revised housing-loan tenor and moratorium rules, new permission for repairs/additions/alterations finance, and commencement on 1 April 2027.",
  "additionalSources": [
    {
      "url": "https://www.rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx?Id=13785",
      "label": "RBI/2026-27/330: Rural Co-operative Banks – Concentration Risk Management Repeal Directions, 2026; related framework repeal takes effect 1 April 2027"
    },
    {
      "url": "https://www.rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx",
      "label": "RBI official December 2026 circular index"
    }
  ],
  "audience": "People applying for housing finance from rural co-operative banks, especially borrowers buying under-construction homes, and existing RCB housing-loan customers checking whether a future sanction or policy change applies to them.",
  "facts": [
    "RBI issued the amendment on 10 December 2026. Paragraph 4 says the amendments come into force on 1 April 2027; they are not yet effective on the 15 December 2026 check date.",
    "For a rural co-operative bank whose deposits were up to ₹1,000 crore as at 31 March of the preceding financial year, housing-loan tenor must not exceed 20 years, including any moratorium period.",
    "For those RCBs, a moratorium on an under-construction home loan may run up to completion of construction, but cannot exceed 24 months from the first disbursement.",
    "Other RCBs may determine housing-loan tenors, including moratorium periods, under their Board-approved policies; the 20-year cap described for the up-to-₹1,000-crore category should not be applied to all RCBs.",
    "A moratorium may be allowed only for housing loans for under-construction houses. RBI expressly says it shall not be allowed for loans to acquire completed houses.",
    "The amendment also permits RCBs to extend additional finance for repairs, additions or alterations to a house/flat already financed by them, and need-based secured or otherwise appropriately secured finance for repairs or alterations to homes whether owner-occupied or tenant-occupied. The bank must assess the work and security under the amended directions.",
    "The circular cross-refers to the 2026 Rural Co-operative Banks – Concentration Risk Management Directions for exposure limits. This summary does not reproduce or infer those separate limits."
  ],
  "actions": [
    "If you plan to take an RCB housing loan on or after 1 April 2027, ask the bank which deposit-size category it falls into and request the applicable Board-approved policy and sanction terms.",
    "For an under-construction property, confirm the permitted moratorium period and how it is counted from first disbursement; do not assume it can exceed 24 months for an RCB in the up-to-₹1,000-crore category.",
    "For a completed home purchase, do not assume an EMI moratorium will be available under these amended RCB directions.",
    "If you already have an RCB housing loan, ask the lender whether and how the amended provisions apply to your existing sanction; the circular does not state that existing loan tenors or EMIs automatically change.",
    "If you need repair or alteration finance, ask the RCB about the security and exposure requirements under paragraph 68A and its applicable policy."
  ],
  "limits": "Announcement/circular date: 10 December 2026. Independent check: 15 December 2026. Effective date: 1 April 2027. The 20-year maximum applies to RCBs with deposits up to ₹1,000 crore as at 31 March of the preceding financial year and includes any moratorium. Other RCBs use Board-approved policies. Moratorium is limited to under-construction housing loans and, for the up-to-₹1,000-crore category, cannot exceed 24 months from first disbursement; completed-home acquisition loans are excluded. The circular does not specify retroactive treatment of already-sanctioned loans, so no automatic change to existing EMIs, tenors or contracts is claimed. Repair/alteration lending remains subject to security, valuation, exposure and bank-policy conditions; the separate concentration-risk limits are not restated here."
}
  ,{
    slug: 'rbi-business-correspondent-customer-protections-april-2027',
    title: 'RBI sets clearer customer safeguards for bank Business Correspondent outlets from April 2027',
    summary: 'RBI’s 15 December 2026 Commercial Banks Branch Authorisation amendment takes effect on 1 April 2027. It formalises two Business Correspondent service structures and requires bank identification, fee and grievance disclosures, transaction acknowledgements and customer-protection controls. The bank remains responsible for services delivered through its BCs.',
    category: 'Banking',
    checkedAt: '2026-12-19',
    publishedAt: '2026-12-19',
    announcementDate: '2026-12-15',
    eventDate: '2027-04-01',
    dateLabel: 'Commercial-bank Business Correspondent amendments take effect',
    source: 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13787&Mode=0',
    sourceLabel: 'RBI/2026-27/332: Reserve Bank of India (Commercial Banks - Branch Authorisation) Amendment Directions, 2026',
    sourceLocation: 'RBI notification dated 15 December 2026, paragraphs 4, 87A–87ZB, especially 87J–87N, 87T–87U and 87Y–87ZA.',
    additionalSources: [
      { url: 'https://www.rbi.org.in/scriptS/BS_PressReleaseDisplay.aspx?prid=64201', label: 'RBI press release 2026-2027/1723: final Branch Authorisation amendments issued on 15 December 2026' }
    ],
    audience: 'Customers using banking services through Business Correspondent (BC) outlets or touchpoints of commercial banks, including small-value cash, account, KYC, pension and grievance services. The detailed customer protections summarised here are from the Commercial Banks direction; RBI issued separate amendments for other bank categories.',
    facts: [
      'RBI announced the final amendment directions on 15 December 2026. The Commercial Banks amendment states that it takes effect on 1 April 2027; it is not yet operative on the 19 December 2026 check date.',
      'The amendment distinguishes a fixed-point Business Correspondent Banking Outlet (BC-BO) from a Business Correspondent Banking Touchpoint (BC-BT). A BC-BO must provide bank-authorised services for at least four hours a day on at least five days a week, subject to the stated exceptional-circumstance and holiday provisions. BC-BT services are narrower and must be initiated, authenticated, processed and recorded through an end-to-end digital process.',
      'The bank must ensure that a BC service location displays the bank’s name and that the BC is an authorised service-delivery arrangement. BC-BT disclosures must also identify the BC/sub-agent, the bank’s base-branch contacts, RBI Ombudsman contacts, applicable fees, grievance process and working hours.',
      'The bank remains responsible for the conduct of activities undertaken through its BCs and sub-agents. Transactions must be integrated with the bank’s systems, accounted for in real time, and customers must receive immediate transaction notification or verification through a visual, audio, slip or other permitted means.',
      'The bank must ensure receipts are issued for cash and any fee collected on its behalf. A bank may collect reasonable service charges transparently and account for them in its books; the BC or sub-agent is not permitted to collect its own service charges from customers.',
      'Banks must maintain a grievance-redress mechanism for BC-related services and publish the process and response timeframe. A customer may approach the RBI Ombudsman if the bank rejects the complaint wholly or partly and the customer is dissatisfied, or if no reply is received within 30 days after the bank receives the complaint.',
      'The amendment also requires customer-protection and continuity arrangements, including public introduction of BCs before operations, bank-approved products/processes, separation of customer data where an entity serves multiple banks, and alternative service arrangements if a BC-BO stops operating.'
    ],
    actions: [
      'From 1 April 2027, check that a BC service point clearly identifies the bank it represents and displays the relevant services, fees and grievance contacts. For a BC-BT, also check the individual BC/sub-agent and base-branch contact details.',
      'Before handing over cash or paying a disclosed bank service charge, ask for a receipt issued on behalf of the bank and verify the transaction in the bank’s account records or notification.',
      'Do not pay an additional fee claimed as the BC’s own charge. The direction permits transparent service charges collected by the bank, not independent BC/sub-agent service charges.',
      'For a BC-related problem, lodge the complaint with the bank using its published grievance channel and keep the complaint reference and date. The RBI Ombudsman route described in the direction is available after an unsatisfactory wholly/partly rejected reply or no reply within 30 days.'
    ],
    limits: 'Announcement date: 15 December 2026. Independent check: 19 December 2026. Effective date: 1 April 2027. This summary covers the Commercial Banks amendment (RBI/2026-27/332), not the separately issued directions for Small Finance Banks, Payments Banks, Local Area Banks, Regional Rural Banks, Urban Co-operative Banks or Rural Co-operative Banks. The rules do not guarantee that a bank will open a new BC point in a particular locality, make every service available at every touchpoint, or eliminate bank-approved service charges. BC-BO and BC-BT have different permitted service scopes. Existing arrangements must be aligned by commencement; this does not mean every current BC point closes or changes location. The customer’s bank remains the responsible regulated entity.'
  }
  ,{
    slug: 'sebi-common-advertisement-code-april-2027',
    title: 'SEBI standardises investment-ad warnings and celebrity disclosures from 8 April 2027',
    summary: 'SEBI’s 18 December 2026 Common Advertisement Code applies to specified regulated entities including stock brokers, depositories, investment advisers, research analysts, online bond platforms, portfolio managers and mutual funds/AMCs. From 8 April 2027, it sets common risk and registration disclaimers, minimum prominence rules, post-issue reporting for non-celebrity ads and prior approval for celebrity ads.',
    category: 'Markets',
    checkedAt: '2026-12-19',
    publishedAt: '2026-12-19',
    announcementDate: '2026-12-18',
    eventDate: '2027-04-08',
    dateLabel: 'Common Advertisement Code takes effect',
    source: 'https://www.sebi.gov.in/legal/circulars/dec-2026/common-advertisement-code-for-specified-sebi-regulated-entities_106360.html',
    sourceLabel: 'SEBI Circular HO/38/14/(8)2026-MIRSD-POD/I/28230/2026: Common Advertisement Code for Specified SEBI Regulated Entities',
    sourceLocation: 'SEBI circular dated 18 December 2026, paragraphs 1–17; official five-page circular PDF, especially paragraphs 2–8 and 15.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797592530615.pdf', label: 'SEBI official five-page circular PDF: Common Advertisement Code' }
    ],
    audience: 'Retail investors and consumers who encounter advertisements issued by SEBI-specified regulated entities: stock brokers, depository participants, investment advisers, research analysts, online bond platform providers, portfolio managers and mutual funds/asset management companies.',
    facts: [
      'SEBI issued the circular on 18 December 2026. It says the Common Advertisement Code (CAC) was notified in the Official Gazette as Chapter IIID under the SEBI (Intermediaries) Regulations, 2008 and comes into force on 8 April 2027.',
      'The specified entities include stock brokers, depository participants, investment advisers, research analysts, online bond platform providers, portfolio managers and mutual funds/asset management companies. Supervisory bodies differ by entity: stock exchanges for stock brokers and OBPPs, depositories for DPs, IAASB for investment advisers, RAASB for research analysts, AMFI for mutual funds/AMCs and APMI for portfolio managers.',
      'All advertisements must carry the standard market-risk warning in legible, reasonably prominent text. Where SEBI has not prescribed a more specific warning for an entity, the circular gives the standard wording: “Investment in securities market are subject to market risks. Read all relevant documents carefully before investing.”',
      'All advertisements must also carry the disclaimer that SEBI registration, membership/admission/enlistment/registration/association with a supervisory body and NISM certification do not guarantee the regulated entity’s performance or assure returns to investors. The circular says the prescribed standard warnings/disclaimers cannot have words added or deleted.',
      'Warnings and disclaimers must be reasonably prominent and proportionate to the remaining advertisement, with a minimum font size of 10. For audio-visual advertisements, the warning must be audible and understandable; the circular gives the 17-word standard warning running for at least six seconds as an example.',
      'Advertisements featuring celebrities require prior approval from the relevant supervisory body before issue. The celebrity disclaimer must clarify that the appearance is for brand promotion only and is not investment advice, a recommendation or an endorsement of a specific product, service or investment outcome.',
      'Other advertisements must be reported by the regulated entity to its supervisory body within three working days after issue. The supervisory body is to review and provide comments, observations or directions, if any, within four working days after reporting.'
    ],
    actions: [
      'From 8 April 2027, when you see an investment-related advertisement from a covered entity, read the risk warning and registration/performance disclaimer rather than treating registration or certification as a promise of returns.',
      'Treat a celebrity appearance as brand promotion only; the circular expressly says it is not investment advice or an endorsement of a specific product, service or outcome.',
      'Before acting on an advertised investment, independently read the relevant scheme, product and risk documents and verify the entity’s current registration through the appropriate official regulator or supervisory-body source.',
      'No immediate account change or customer application is required by this circular; it primarily changes advertising and supervisory compliance requirements from the effective date.'
    ],
    limits: 'Announcement date: 18 December 2026. Independent check: 19 December 2026. Effective date: 8 April 2027. The code applies to the specified SEBI-regulated entities and advertisements within the circular’s scope; it should not be generalised to every influencer post, every financial product or every non-SEBI-regulated advertiser. A specific warning prescribed by SEBI for an entity takes precedence over the generic wording where applicable. The circular changes advertising disclosures and oversight; it does not guarantee investment performance, validate an advertised product, create a refund right, or replace the need to read offer documents and assess risk.'
  }
  ,{
    slug: 'quant-mutual-fund-exit-load-revisions-effective-18-december-2026',
    title: 'quant Mutual Fund revises exit loads for Small Cap, Mid Cap and Infrastructure Funds',
    summary: 'quant Mutual Fund’s 15 December notice changes exit loads prospectively from 18 December 2026 for three schemes. Small Cap: 1% within 3 months instead of 1 year; Mid Cap: 1% within 3 months instead of 0.5%; Infrastructure: 1% within 15 days instead of 0.5% within 3 months. The notice says the revised loads apply to prospective investments made on or after the effective date.',
    category: 'Mutual funds',
    checkedAt: '2026-12-20',
    publishedAt: '2026-12-20',
    announcementDate: '2026-12-15',
    eventDate: '2026-12-18',
    dateLabel: 'Revised exit loads effective for prospective investments',
    source: 'https://www.quantmutual.com/Admin/Addendum/33-2026-Notice_cum_Addendum_Change_in_Exit_Load.pdf',
    sourceLabel: 'quant Mutual Fund Notice-cum-Addendum No. 33/2026: Change in Exit Load of the Scheme',
    sourceLocation: 'Official one-page AMC addendum dated 15 December 2026; table on page 1 compares existing and revised loads and paragraph immediately below states prospective application to investments made on or after 18 December 2026.',
    audience: 'Existing and prospective investors in quant Small Cap Fund, quant Mid Cap Fund and quant Infrastructure Fund, including investors using SIP or STP who may make fresh allotments on or after 18 December 2026.',
    facts: [
      'quant Mutual Fund dated Notice-cum-Addendum No. 33/2026 on 15 December 2026. It states that the revised exit loads take effect on 18 December 2026. This independent recheck was completed on 20 December 2026.',
      'quant Small Cap Fund: the 1% exit load previously applied to redemptions or switch-outs within one year of allotment. The revised 1% load applies within three months of allotment. The notice says the load applies irrespective of investment amount.',
      'quant Mid Cap Fund: the exit load for redemptions or switch-outs within three months rises from 0.5% to 1%, irrespective of investment amount.',
      'quant Infrastructure Fund: the 0.5% load that previously applied within three months is replaced by a 1% load within 15 days of allotment, irrespective of investment amount.',
      'The addendum expressly includes redemptions and switch-outs, including SIP and STP, and says the revisions apply to prospective investments made on or after 18 December 2026.',
      'The addendum says all other scheme provisions, terms and conditions remain unchanged. It does not announce a change to NAV, portfolio holdings, benchmark, investment objective or scheme risk classification.'
    ],
    actions: [
      'If you are considering a fresh investment in one of these three schemes on or after 18 December 2026, read the revised exit-load paragraph in the current SID/KIM before placing the order.',
      'For SIP or STP investors, check the allotment date of each instalment and confirm with the AMC/RTA how the prospective-investment wording is applied to the specific units you plan to redeem or switch.',
      'Before redeeming or switching, review the allotment date and the applicable scheme document for each lot; do not assume every unit in an account has the same exit-load window.',
      'Do not treat this notice as a reason by itself to buy, sell or switch a fund. Compare the scheme documents and your own circumstances independently.'
    ],
    limits: 'Announcement/addendum date: 15 December 2026. Independent check: 20 December 2026. Effective date: 18 December 2026. The AMC expressly limits the revised exit loads to prospective investments made on or after the effective date. The notice does not spell out every platform/RTA lot-display or switch-processing scenario; investors should verify the allotment date and treatment of each lot with the AMC/RTA and current SID/KIM. The 1% loads are conditional on redemption/switch-out within the stated period and are not an annual fee. No blanket devaluation, change to existing units, NAV impact, tax treatment, or investment recommendation is inferred. Other scheme terms remain unchanged.'
  }

  ,{
    slug: 'axis-magnus-credit-card-reward-pooling-and-fee-changes-2027',
    title: 'Axis Bank MAGNUS: revised rewards from January and new fee-waiver rules from July 2027',
    summary: 'Axis Bank’s current MAGNUS-only notice schedules three changes: from 1 January 2027, 24 EDGE REWARD Points per ₹200 on eligible monthly spend above ₹1.5 lakh, subject to a 20,000-point cap and a credit-limit-linked spend ceiling; from 1 April, MAGNUS points cannot be pooled with points from other Axis cards/products; from 1 July, the annual fee becomes ₹15,000 plus tax, with specified ₹30 lakh Total Relationship Value or Burgundy Salary Program waiver conditions.',
    category: 'Credit cards',
    checkedAt: '2026-12-20',
    publishedAt: '2026-12-20',
    eventDate: '2027-01-01',
    dateLabel: 'First change effective; further changes on 1 April and 1 July 2027',
    source: 'https://cugrendrer.axisbank.com/docs/default-source/default-document-library/terms-and-conditions-for-revision-of-magnus-credit-card.pdf',
    sourceLabel: 'Axis Bank: Important updates to your MAGNUS Credit Card',
    sourceLocation: 'Official Axis Bank-hosted notice: January 2027 accelerated-reward terms and Travel EDGE cap on page 1; April 2027 point-pooling restriction and July 2027 fee/waiver conditions on page 2.',
    audience: 'Holders and prospective applicants of the Axis Bank MAGNUS Credit Card. This notice is for MAGNUS only; do not apply it to MAGNUS for Burgundy or other Axis cards.',
    facts: [
      'The current Axis Bank-hosted MAGNUS notice was independently checked on 20 December 2026. The document does not separately state its original announcement/publication date; the three effective dates are stated separately below.',
      'From 1 January 2027, eligible MAGNUS spend up to ₹1.5 lakh per calendar month earns 12 EDGE REWARD Points per ₹200. Eligible spend above ₹1.5 lakh earns 24 points per ₹200, subject to a monthly accelerated-reward cap of 20,000 points or eligible spend up to the assigned credit limit plus an additional ₹1.5 lakh, whichever is lower. Spend beyond that applicable ceiling earns 12 points per ₹200.',
      'Travel EDGE bookings continue to earn 5X (60 EDGE REWARD Points per ₹200) up to ₹50,000 cumulatively in a calendar month; thereafter the rate is 12 points per ₹200.',
      'From 1 April 2027, EDGE REWARD Points earned on the MAGNUS card cannot be clubbed with points earned on any other Axis Bank card or product for redemption or miles transfer. Each card/product balance must use its respective conversion ratio.',
      'From 1 July 2027, the MAGNUS annual fee becomes ₹15,000 plus applicable taxes. The notice describes a waiver for customers maintaining at least ₹30 lakh Total Relationship Value with Axis Bank for at least 9 of the 12 months preceding the card-membership-year fee levy.',
      'For customers issued MAGNUS under the Axis Bank Salary Program, the notice describes a separate waiver route through an eligible Burgundy Salary Account and regular salary credits for at least 9 of the preceding 12 months, subject to the program eligibility criteria.',
      'The notice says TRV is aggregated at individual Customer ID level and includes specified liability and investment relationships; demat holdings are excluded, and investments must be through Axis Bank. The notice does not extend these changes to MAGNUS for Burgundy.'
    ],
    actions: [
      'If you hold MAGNUS, review eligible calendar-month spend and the assigned credit-limit-linked ceiling before relying on the 24-points rate from 1 January 2027; the 20,000 accelerated-point cap is not an uncapped rate.',
      'If you combine points across multiple Axis cards today, plan for separate MAGNUS and other-card point balances from 1 April 2027 and check the applicable redemption or miles-transfer ratio for each balance.',
      'Before a fee-renewal date on or after 1 July 2027, check whether your individual Customer ID-level TRV meets the ₹30 lakh/9-of-12-month condition or whether the separate Burgundy Salary Program route applies to you.',
      'Check the issuer’s latest MAGNUS terms before making a card decision; do not assume these conditions apply to MAGNUS for Burgundy or other Axis variants.'
    ],
    limits: 'Independent check: 20 December 2026. The issuer-hosted notice does not separately state its original announcement date. Effective dates: 1 January 2027 for accelerated rewards and Travel EDGE cap; 1 April 2027 for non-clubbing of MAGNUS points; 1 July 2027 for the ₹15,000 plus tax annual fee and stated waiver conditions. The notice is explicitly for MAGNUS, not MAGNUS for Burgundy. The 20,000-point accelerated cap and credit-limit-linked spend ceiling both matter; do not describe 24 points per ₹200 as applying to all spend. TRV components and salary-program eligibility are subject to the issuer’s stated conditions. Axis reserves rights under its existing rewards/miles terms to change partners, conversion ratios, group limits and classifications. No complete partner valuation or all-card comparison is established here, so no card ranking formula is changed.'
  },
  {
    slug: 'rbi-commercial-bank-mis-selling-dark-patterns-january-2027',
    title: "RBI’s new bank sales safeguards: consent, bundling and dark patterns from January",
    summary: "From 1 January 2027, covered commercial banks must use explicit product-specific consent, a default ‘No / I do not agree’ in digital flows, clearer disclosures and controls against mis-selling and dark patterns. The rules do not apply identically to excluded bank categories.",
    category: 'Banking',
    checkedAt: '2026-12-21',
    publishedAt: '2026-12-21',
    announcementDate: '2026-06-15',
    eventDate: '2027-01-01',
    dateLabel: 'Directions take effect',
    source: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13485',
    sourceLabel: 'RBI/2026-27/115 — Commercial Banks (Responsible Business Conduct) Second Amendment Directions, 2026',
    sourceLocation: 'Paragraphs 85A–85ZA and Annex IIA: policy, DSA/DMA engagement, consent, disclosures, marketing, suitability, mis-selling, feedback, complaints and conditional compensation.',
    audience: 'Customers of commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks, especially customers offered loans, deposits, insurance, investments or other financial products through a bank, its sales agents, website or app.',
    facts: [
      'RBI issued these directions on 15 June 2026; they take effect on 1 January 2027. Independent source check: 21 December 2026.',
      'A bank must obtain explicit, recorded consent before offering or selling its own or a third-party financial product/service. Where one form covers multiple products, each must be listed separately and the customer must be able to select only the desired product(s). Consent records must be preserved until one year after the related contractual agreement ends.',
      'Before consent, the bank must prominently disclose key features such as fees/charges, interest rate, risks, financial commitment, lock-in and exit terms/penalties. Prescribed formats such as a Key Facts Statement or Most Important Terms and Conditions must be used where applicable.',
      'A digital consent flow must take the customer through applicable terms and conditions; the default consent choice must be “No” / “I do not agree”.',
      'Banks must clarify when a product is supplied by a third party rather than market it as their own. Terms must be prominent at physical and digital points of sale. Promotional messages about financial products require explicit opt-in consent, and unsubscribing must be easy.',
      'Banks using Direct Selling Agents/Direct Marketing Agents must publish an up-to-date list showing agent details, engagement period and products handled, and update it within seven calendar days after a change. Agents and third-party representatives on bank premises must be distinguishable from bank employees.',
      'Compulsory bundling of a third-party product with a bank product is prohibited. A risk-mitigation product may still be required if the customer can choose any provider. Voluntary packages and genuinely complimentary products with no additional direct or indirect customer cost are not treated as compulsory bundling.',
      'Banks and their DSAs/DMAs must not deploy dark patterns in user interfaces. RBI’s illustrative list includes false urgency, basket sneaking, confirm shaming, forced action, subscription traps, interface interference, bait-and-switch, drip pricing, disguised advertisements, nagging and trick wording.',
      'For products not designated suitable for all customers under the bank’s policy, the bank must assess suitability and appropriateness against product features, risks, time horizon, complexity and fees, and the customer’s age, income, financial literacy and risk tolerance.',
      'Banks must send an acknowledgement after receiving a product application and provide the customer a copy of the signed terms/agreement after sale. Product documents for the bank’s own products must also be available in the regional language or a language the customer understands.',
      'The bank must seek customer feedback within 30 days of sale. A complaint about mis-selling must be lodged within the timeline specified by the relevant financial-sector regulator; where none is specified, RBI’s direction states 30 days from receipt of the signed terms/agreement.',
      'Only where mis-selling is established does the direction require refund of the entire amount paid for the product/service and cancellation intimation wherever applicable; compensation for loss is under the bank’s approved policy.'
    ],
    actions: [
      'When a bank offers an add-on with a loan, deposit or other service, ask whether it is optional and whether the main product can be taken separately. Do not assume every package is prohibited: the direction expressly preserves risk-mitigation, voluntary-package and genuinely complimentary exceptions.',
      'Before signing or tapping consent, check each product separately and review its fees, interest, risks, financial commitment, lock-in and exit penalties.',
      'For a digital application from 1 January 2027, check that the consent default is “No / I do not agree” and actively select only the products you want.',
      'If a sales agent approaches you, check the bank’s published DSA/DMA list and ask the representative to identify themselves. Retain the product terms, consent record and application acknowledgement.',
      'If you believe a sale was mis-sold, use the bank’s current grievance channel and preserve the agreement and communications. The direction does not make every disputed sale automatically refundable; the remedy depends on mis-selling being established and the applicable regulatory complaint timeline.'
    ],
    limits: 'Announcement date: 15 June 2026. Independent check: 21 December 2026. Effective date: 1 January 2027. Scope is limited to commercial banks other than Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks; do not apply this direction verbatim to those excluded categories. The bundling prohibition has stated risk-mitigation, voluntary-package and no-additional-cost exceptions. A refund is conditional on mis-selling being established; this guide does not decide individual eligibility, prescribe a guaranteed outcome or infer an automatic refund process. The complaint window is product-regulator-specific, with the stated 30-day fallback only where the relevant regulator has not specified a timeline.',
  },
  {
    slug: 'sebi-ipo-grey-market-premium-investor-caution-december-2026',
    title: 'SEBI cautions IPO investors against relying on grey-market premium and GMP-linked transactions',
    summary: 'SEBI says unofficial IPO grey-market premium is unverified and can create misleading listing-price expectations. Investors should not treat GMP as an indicator of listing price or expected returns; disputes over GMP-linked transactions fall outside SEBI and exchange investor-protection and grievance channels.',
    category: 'Markets',
    checkedAt: '2026-12-23',
    publishedAt: '2026-12-23',
    announcementDate: '2026-11-23',
    eventDate: '2026-11-23',
    dateLabel: 'SEBI investor caution issued',
    statusLabel: 'Investor advisory',
    source: 'https://www.sebi.gov.in/sebi_data/attachdocs/nov-2026/1795441481174.pdf',
    sourceLabel: 'SEBI Press Release No. 75/2026: caution on unofficial pre-listing premium / IPO grey-market premium',
    sourceLocation: 'Two-page SEBI press release dated 23 November 2026: investor caution, GMP-linked transaction risks, and unavailable investor-protection / grievance mechanisms.',
    additionalSources: [
      { url: 'https://www.sebi.gov.in/sebi_data/attachdocs/dec-2026/1797420314167.pdf', label: 'SEBI Advisory HO/49/14/17(50)2026-CFD-POD1/I/28018/2026 dated 16 December 2026: restrictions advised for MIIs, SEBI-registered intermediaries and other SEBI-regulated entities' },
      { url: 'https://www.sebi.gov.in/legal/advisory-guidance/dec-2026/advisory-on-publication-and-dissemination-of-information-relating-to-grey-market-premium_106308.html', label: 'SEBI official listing for the 16 December 2026 GMP advisory' }
    ],
    audience: 'Retail investors reviewing IPO information, especially people encountering unofficial GMP figures, listing-gain claims or invitations to trade in pre-listing shares outside recognised exchange mechanisms.',
    facts: [
      'SEBI Press Release No. 75/2026, dated 23 November 2026, cautions investors that IPO grey-market premium is unofficial and unregulated. GMP figures may be unverified or unauthenticated and can create misleading expectations about a likely listing price or potential returns.',
      'SEBI advises investors not to treat GMP as an indicator of listing price or expected returns, and to refrain from GMP-linked transactions because they fall outside the regulatory framework.',
      'For disputes arising from or relating to GMP transactions, SEBI says investor-protection benefits under SEBI or stock-exchange jurisdiction and the exchange/depository Online Dispute Resolution mechanism are not available. This statement concerns GMP-linked transactions; it does not remove ordinary protections for transactions conducted through regulated IPO channels.',
      'SEBI’s separate 16 December 2026 advisory is addressed to Market Infrastructure Institutions, SEBI-registered intermediaries and regulated entities. It advises those entities and persons acting on their behalf not to publish or disseminate GMP, not to associate with third-party GMP publishers through links, feeds, widgets or content-sharing, and to maintain internal controls.',
      'The 16 December advisory is directed to the specified regulated entities and associated persons. It should not be described as a blanket statutory ban on every independent website or as a new consumer refund or compensation rule.'
    ],
    actions: [
      'Do not use an unofficial GMP figure as a forecast of an IPO’s listing price, listing gain or investment return.',
      'Avoid GMP-linked pre-listing transactions. SEBI says these fall outside its regulatory framework and the stated investor grievance and ODR protections are unavailable for disputes about them.',
      'For an IPO application or securities transaction, use the issuer’s offer documents and recognised exchange information, and transact through SEBI-registered intermediaries and authorised platforms.',
      'Treat claims of guaranteed listing gains or assured returns with caution; the SEBI notice identifies such claims as a source of misleading expectations.'
    ],
    limits: 'Announcement date: 23 November 2026 (SEBI Press Release No. 75/2026). Follow-up advisory date: 16 December 2026. Independent check: 23 December 2026. The investor caution concerns unofficial IPO grey-market premium and GMP-linked transactions. SEBI’s 16 December advisory is addressed to Market Infrastructure Institutions, SEBI-registered intermediaries, other SEBI-regulated entities and their associated agents, distributors, employees, representatives and service providers; it is not accurately described as a blanket ban on every independent website. The absence of SEBI/exchange investor-protection and grievance mechanisms stated in the 23 November release applies to disputes arising from or relating to GMP transactions, not to ordinary IPO applications through recognised regulated channels. The notices do not establish a new refund entitlement, compensation amount or listing-price prediction. CredoNomics’ IPO methodology already excludes GMP from its fundamental Data Score and does not generate listing-price or return forecasts; this guide adds the regulator’s consumer caution without changing that methodology.'
  },
  {
    slug: 'rbi-ombudsman-annual-report-complaints-2025-26',
    title: 'RBI Ombudsman report: complaints rose 24% in FY 2025-26; loans and credit cards led',
    summary: 'RBI’s annual report records 3,67,855 complaints at its Ombudsman offices in FY 2025-26, up 24.14% year on year. Loans and advances accounted for 32.09%, credit cards 17.95% and deposit-account complaints 16.13%. The figures relate to the previous Ombudsman Scheme; the 2026 Scheme now governs new complaints received from 1 July 2026.',
    category: 'Banking',
    checkedAt: '2026-12-28',
    publishedAt: '2026-12-28',
    announcementDate: '2026-12-02',
    eventDate: '2026-12-02',
    dateLabel: 'RBI annual report published; FY 2025-26 complaint data',
    source: 'https://rbi.org.in/SCRIPTs/PublicationsView.aspx?id=24129',
    sourceLabel: 'RBI: Annual Report of Ombudsman Scheme, 2025-26',
    sourceLocation: 'Executive Summary, paragraphs 2–8: complaint receipts and year-on-year change; digital receipt channels; complaint categories; regulated-entity groups; disposal rate and maintainability; contact-centre volumes. Box 3.1 summarises RB-IOS 2026.',
    additionalSources: [
      { url: 'https://rbi.org.in/Scripts/FAQDisplay.aspx?Id=153', label: 'RBI FAQ: Reserve Bank – Integrated Ombudsman Scheme, 2026, updated 1 July 2026' },
      { url: 'https://cms.rbi.org.in/', label: 'RBI Complaint Management System (CMS)' }
    ],
    audience: 'Retail banking, credit-card, deposit and covered NBFC customers who may need to escalate an unresolved service complaint, and consumers comparing where RBI Ombudsman complaints arise most often. Scheme coverage is entity-specific; not every financial service provider is covered.',
    facts: [
      'RBI published its Annual Report of Ombudsman Scheme, 2025-26 on 2 December 2026. Independent check: 28 December 2026. The complaint statistics in the report are for 1 April 2025 to 31 March 2026 and are reported under the Reserve Bank – Integrated Ombudsman Scheme, 2021; they are not statistics for the current 2026 Scheme.',
      'RBI Ombudsman offices (ORBIOs) received 3,67,855 complaints in FY 2025-26, up 24.14% from 2,96,321 in FY 2024-25. Individuals accounted for 86.44% of complaints. Digital channels accounted for 93.45%: 71.25% through the CMS portal and 22.20% by email.',
      'Loans and advances were the largest complaint category at 32.09%, followed by credit cards at 17.95% and opening/operation of deposit accounts at 16.13%. These are shares of complaints received, not complaint success rates or estimates of the probability that an individual complaint will be upheld.',
      'Banks accounted for 79.17% of complaints received, NBFCs 17.12%, non-bank payment-system participants 2.00% and Credit Information Companies 1.50%. RBI reported the highest year-on-year increase among these groups for NBFCs, at 43.54%.',
      'ORBIOs disposed of 3,77,001 complaints during the year, including 21,637 pending from the previous year; RBI reports a 96.36% disposal rate. Of disposed complaints, 57.24% were classified as maintainable and 42.76% as non-maintainable. Among maintainable complaints, 48.23% were resolved through mutual settlement, conciliation or mediation. The disposal rate therefore should not be read as a 96.36% customer-success or compensation rate.',
      'For complaints received from 1 July 2026, the current Reserve Bank – Integrated Ombudsman Scheme, 2026 replaces the 2021 Scheme. The RBI FAQ says a customer must first complain to the regulated entity. If no reply is received within 30 days, or within a longer timeline specified by RBI, NPCI or a card network where applicable, the customer may approach the RBI Ombudsman; a customer dissatisfied with the entity’s reply may also approach the Ombudsman. The Scheme sets a 90-day filing window from the relevant expiry date or last communication, whichever is later.',
      'The 2026 Scheme is cost-free for customers of covered entities. RBI’s FAQ identifies covered categories including specified banks, certain NBFCs, non-bank prepaid-payment-instrument issuers and Credit Information Companies; coverage thresholds and exclusions apply. The 14448 contact centre can guide customers and provide status assistance but does not itself accept complaints.',
      'Under the 2026 Scheme, the maximum compensation limit is ₹30 lakh for consequential loss and ₹3 lakh for time, expenses, harassment and mental anguish. These are ceilings under the Scheme, not automatic payments or guaranteed awards; maintainability, evidence and the Ombudsman’s decision remain relevant.'
    ],
    actions: [
      'If a bank, card issuer or other covered regulated entity has not resolved a service complaint, first lodge it with that entity through its official grievance channel. Keep the dated complaint, acknowledgement/reference number, supporting statements or documents and every written response.',
      'If the entity rejects or partly resolves the complaint and you are dissatisfied, review the RBI Scheme FAQ and eligibility conditions. If there is no reply, wait for 30 days or any longer RBI/NPCI/card-network timeline that applies to the complaint before escalating.',
      'If eligible, file through the RBI CMS portal and retain the complaint number. The 2026 Scheme FAQ states that the complaint must generally be filed within 90 days of the applicable timeline expiring or the entity’s last communication, whichever is later.',
      'Check that the regulated entity is covered by RB-IOS 2026 before filing. Some NBFC categories and smaller or otherwise excluded entities are outside the Scheme; other RBI grievance arrangements may apply.',
      'Do not pay an agent or third party to file an RBI Ombudsman complaint. The Scheme is cost-free. RBI’s 14448 contact centre provides procedural guidance and status assistance; it is not the complaint-filing channel.'
    ],
    limits: 'RBI report publication date: 2 December 2026. Independent check: 28 December 2026. Reported period: FY 2025-26 (1 April 2025–31 March 2026), under RB-IOS 2021. RB-IOS 2026 applies to complaints received from 1 July 2026; its coverage, exclusions and filing conditions must be checked separately. The 96.36% disposal rate includes 21,637 complaints pending from the prior year and is not a customer-success rate. Complaint-category shares do not indicate individual outcomes. The 2026 Scheme compensation figures are maximum limits, not guaranteed awards. This guide does not determine whether a particular entity, product or complaint is maintainable, or promise a refund, compensation or resolution.'
  },
  {
    slug: 'rbi-cross-border-authorised-person-disclosures-january-2027',
    title: 'RBI sets 15 January deadline for forex providers to publish service charges, documents and grievance routes',
    summary: 'RBI’s 29 December circular extends standardised cross-border service disclosures to all Authorised Persons under FEMA. By 15 January 2027, covered providers must publish documents, approval process, charges, processing timelines and grievance escalation details; they must not charge customers for delays in following FEMA regulatory guidelines.',
    category: 'Banking',
    checkedAt: '2027-01-02',
    publishedAt: '2026-12-30',
    announcementDate: '2026-12-29',
    eventDate: '2027-01-15',
    dateLabel: 'Website disclosures due from Authorised Persons',
    source: 'https://rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx?Id=13809',
    sourceLabel: 'RBI/2026-27/350, A.P. (DIR Series) Circular No. 32: Customer Service by Authorised Persons – Cross-border Transactions',
    sourceLocation: 'Paragraphs 2–6: extension of disclosures to all Authorised Persons by 15 January 2027; required policy contents; no customer charges for delay in adhering to FEMA regulatory guidelines; forex helpdesks and audit compliance.',
    audience: 'Individuals and businesses using foreign-exchange or cross-border services through RBI-authorised persons, including authorised dealer banks and other FEMA-authorised providers. The disclosure must be checked for the exact service and provider; bank charges, documents and processing steps may differ.',
    facts: [
      'RBI issued A.P. (DIR Series) Circular No. 32, RBI/2026-27/350, on 29 December 2026. Independent verification date: 2 January 2027. The circular directs all Authorised Persons (APs) to publish the required customer-service information on their websites by 15 January 2027. As of 2 January, the deadline remains upcoming; no revised date or superseding circular was found.',
      'This expands the 3 December 2026 transparency step. RBI had earlier advised all Authorised Dealer Category-I banks to publish service details on their websites. The 29 December circular now directs all APs to ensure similar disclosures, not only AD Category-I banks.',
      'For each type of cross-border transaction, APs must put in place policies covering documentation requirements, the approval process and approving authority, charges, processing timelines, and an escalation matrix or grievance-redressal mechanism.',
      'RBI expressly says APs must not levy charges on customers for delays in adherence to regulatory guidelines prescribed under FEMA, 1999. This is limited to charges for delays in complying with those regulatory guidelines; it should not be described as a blanket waiver of every bank, correspondent, intermediary, service or customer-requested delay charge.',
      'APs must train customer-service staff and establish helpdesks at each branch dealing with forex and cross-border services, as well as at foreign-exchange centralised processing centres. The helpdesks must be available on all working days and their availability must be widely publicised.',
      'APs must use internal or concurrent audit mechanisms to check compliance with documentation, timelines, charges and related service requirements.',
      'The circular is issued under FEMA, 1999. It does not create a common forex fee cap, guarantee a particular exchange rate, make every transaction eligible for approval, or set one universal processing time for all providers and transaction types.'
    ],
    actions: [
      'Before submitting a cross-border payment, remittance, export/import or other forex request, check the provider’s official website for the exact service row and save the current disclosure showing required documents, approval authority, charges, processing timeline and grievance escalation contact.',
      'If the provider’s disclosure is missing or unclear after 15 January 2027, ask the provider in writing for the applicable policy and the relevant forex helpdesk contact. Keep the application reference and dated correspondence.',
      'When a transaction is delayed, ask the provider to identify the reason and any charge separately. The circular prohibits charges for delays in adhering to FEMA regulatory guidelines; do not assume this removes unrelated or separately disclosed charges.',
      'Use the stated escalation matrix for a rejection or delay and retain the service request, document-submission proof, fee schedule and responses. Check the applicable RBI complaint route separately if the issue remains unresolved.'
    ],
    limits: 'Circular date/announcement: 29 December 2026. Independent check: 30 December 2026. Website disclosure deadline: 15 January 2027. The circular applies to all Authorised Persons under FEMA, 1999; it is not a general direction to every fintech or unregulated provider. Required disclosures are service-specific and may differ by provider. The no-charge provision concerns customer charges for delays in adherence to regulatory guidelines prescribed under FEMA; it is not a blanket ban on all transaction, intermediary, correspondent-bank, exchange-rate or other disclosed charges, and does not establish automatic compensation for delay. The circular does not prescribe uniform fees, exchange rates, approvals or service timelines.'
  },

]

export function watchStatus(item: WatchItem): 'Upcoming at check' | 'Effective at check' | 'Clarification checked' | 'Phased migration' | 'Investor advisory' | 'Subscription restrictions' | 'Availability checked' | 'Limited-time offer' | 'Directions extended' | 'Campaign underway' | 'Deadline passed' | 'Implementation date unconfirmed' {
  if (item.statusLabel) return item.statusLabel
  return item.eventDate > item.checkedAt ? 'Upcoming at check' : 'Effective at check'
}
