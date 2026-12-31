# Research Watch: Nippon India Mutual Fund December 2026 subscription and risk-o-meter notices

- Independent check: 8 December 2026 (IST)
- Subscription notice: Notice Cum Addendum No. 92 dated 3 December 2026
- Subscription effective point: close of business 11 December 2026
- Risk-o-meter notice: Notice Cum Addendum No. 94 dated 7 December 2026
- Risk-o-meter recheck: 8 December 2026
- Editorial decision: publish two distinct scheme-specific entries in the shared Research Watch dataset. Do not conflate the existing-plan suspension with the earlier fresh-subscription restrictions.

## Finding 1 — Existing-plan instalment suspension

### Exact primary source
https://mf.nipponindiaim.com/InvestorServices/Addenda/92-Temporary-Suspension-of-existing-subscription-in-certain-overseas-Schemes.pdf

Official AMC register:
https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/

### Verified facts
1. Notice Cum Addendum No. 92 is dated 3 December 2026.
2. From close of business on 11 December 2026, the AMC will temporarily suspend instalments under existing SIPs, STPs and IDCW Transfer Plans in:
   - Nippon India Japan Equity Fund
   - Nippon India Taiwan Equity Fund
   - Nippon India US Equity Opportunities Fund
3. The stated reason is that the AMC's available headroom under the mutual-fund-level overseas investment limit is approaching the permissible threshold.
4. The notice says existing registrations remain active in the system and will be reactivated when the temporary suspension is revoked. No resumption date is stated.
5. Nippon India ETF Hang Seng BeES appears only in the background discussion of earlier fresh-subscription suspensions. It is not in the three-scheme list for this new existing-plan instalment suspension.
6. Do not infer a redemption or switch-out suspension, refund, missed-instalment compensation, permanent closure or automatic alternate investment.

## Finding 2 — Risk-o-meter revisions

### Exact primary source
https://mf.nipponindiaim.com/InvestorServices/Addenda/94-Riskometer.pdf

Official AMC register:
https://mf.nipponindiaim.com/investor-service/quick-links/notice-addendum/

SEBI Master Circular:
https://www.sebi.gov.in/legal/master-circulars/mar-2026/master-circular-for-mutual-funds_100345.html

### Verified scheme-specific changes
| Scheme | Existing | Revised |
|---|---|---|
| Nippon India Credit Risk Fund (one existing segregated portfolio) | Moderately High | High |
| Nippon India Floating Interest Rates Fund | Low to Moderate | Moderate |
| Nippon India Medium Term Fund (one existing segregated portfolio) | Moderate | Moderately High |
| Nippon India Fixed Maturity Plan - XLIV - Series 1 | Low | Low to Moderate |
| Nippon India Income Plus Arbitrage Omni Fund of Fund | Moderate | Moderately High |

The addendum is dated 7 December 2026 and says it forms an integral part of the SID/KIM; all other terms and conditions remain unchanged. It does not establish a change to scheme objective, asset allocation, holdings or expected returns.

## Editorial and implementation safeguards

- Keep the 11 December effective point clearly upcoming as of the 8 December check.
- Do not describe the new suspension as a repeat of the earlier 28-scheme IDCW fresh-subscription restriction.
- Do not add ETF Hang Seng BeES to the three-scheme new existing-plan suspension list.
- Preserve the active-registration/re-activation wording and do not promise a restart date.
- Keep the five risk-o-meter changes scheme-specific and retain the segregated-portfolio qualifiers.
- Do not change card rankings, reward valuations, product records, payments, authentication, customer/financial records, infrastructure, secrets, paid resources or automation schedules.

## Repository preparation

- Repository: aqdas1820/credonomics-site
- Exact pre-change main SHA: 4b36b3a6300bc9ac619b3103a504b08559ac8aac
- Rollback branch: backup/pre-nippon-mutual-fund-december-20261208
- Feature branch: research-watch/nippon-mf-riskometer-subscription-dec20261208
- Shared data file: app/data/research-watch.ts
- Shared Research Watch, homepage, monthly bulletin, generated search index and sitemap use the existing data-driven pattern.
