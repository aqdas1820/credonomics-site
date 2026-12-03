# Research Watch correction record — Amex November source reconciliation

- Independent recheck: 4 December 2026
- Original issuer update effective date: 15 November 2026
- Audience: Amex India cardholders; late-fee change applies only to the four credit cards named by Amex, not charge cards.
- Primary source: https://www.americanexpress.com/en-in/support/digital/consumer-experience-updates/
- Membership Rewards T&Cs: https://www.americanexpress.com/content/dam/amex/in/benefits/Membership_Rewards_Terms_Others.pdf
- Current generic MITC: https://www.americanexpress.com/content/dam/amex/in/legal/mitc/Lending_MITC_English.pdf
- Credit-balance FAQ: https://www.americanexpress.com/in/customer-service/faq.payments-statements-and-balance.claim-a-refund-of-the-credit-balance.html

## Material correction
Amex's official experience-update page confirms a 14-to-30-day ATM cash-withdrawal limit period and INR display from 15 November, but does not publish the revised numeric limit. The generic MITC currently linked on 4 December says updated 31 March 2026 and still displays the prior USD 333 / 14-day limit and ₹500–₹1,000 late-fee table. The revised cash amount is therefore HOLD; the prior ₹35,000 figure has been removed.

The same Amex experience-update page states ₹500–₹1,250 late-fee bands based on Total Amount Due for four named credit cards only, excluding charge cards. It also confirms credit-card-only eligible refund/reversal adjustments but does not define qualifying credits. No blanket refund eligibility or processing timeline is inferred. Membership Rewards T&Cs confirm posting-date milestone assessment and separate Basic-card balances.

## Release context
- Pre-release main SHA: 50ce3f126ab4fb6458386dbc1169e998c33802a7
- Rollback branch: backup/pre-amex-november-source-reconciliation-20261204-0023
- Rollback SHA: 50ce3f126ab4fb6458386dbc1169e998c33802a7
- Feature branch: research-watch/amex-november-source-reconciliation-20261204-0023
- Dataset commit: 3953030189d719784095b62f454cb6ebf76fb171
- Existing Amex article updated in place; no duplicate article created.

## Safeguards
No ranking formulas, payment flows, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules changed. No external messages or comments sent. Build and deployment evidence pending.
