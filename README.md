# Forfettario — Italian tax, made clear

A standalone English-language calculator for estimating Italian forfettario business income, pension contributions, substitute tax and take-home income. Calculations update immediately in the browser as fields change. No runtime dependencies or live government API are used.

[**Open the calculator →**](https://ikwz07.github.io/italian-flat-tax-calculator/)

## Run locally

```sh
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). Run the calculation and ATECO lookup tests with:

```sh
npm test
```

## Calculation model

1. **Business income** = gross revenue × profitability coefficient.
2. **Estimated contribution base** = business income, with the configured minimum and optional maximum applied when the selected scheme is active.
3. **Estimated social contributions** = contribution base × contribution rate × (1 − reduction).
4. **Substitute-tax base** = max(0, business income − eligible social-security contributions actually paid in the tax year).
5. **Estimated substitute tax** = substitute-tax base × selected substitute-tax rate.
6. **Estimated take-home** = gross revenue − estimated social contributions − estimated substitute tax.

The contribution base and substitute-tax base are distinct and shown separately. Contributions estimated for the year are not automatically treated as paid and deducted for tax purposes. The 5% tax rate is conditional on statutory startup requirements; otherwise the standard 15% rate generally applies.

## ATECO lookup and sources

The calculator includes 1,290 full ATECO 2025 codes and English activity titles from Istat's official Italian-English-German classification workbook. Search the code picker by the English title or enter the full code. Selecting or typing an exact code fills its profitability coefficient immediately, but only when the official correspondence chain is complete and unambiguous: current ATECO 2025 code → ATECO 2022 code → ATECO 2007 Annex 4 category under Law 190/2014. Istat's 2026 crosswalk update is dated 15 July 2026.

In the bundled snapshot, 819 codes have a complete mapping to one Annex 4 coefficient. The other 471 have partial or otherwise unresolved official correspondences; the app withholds an automatic coefficient for these and requires manual verification. Unknown, incomplete, and invalid codes also do not receive a guessed coefficient. The coefficient schedule itself is the statutory Annex 4 table; the Istat correspondence workbooks only bridge code classifications.

The picker uses Istat's English activity titles; the coefficient is a separate statutory mapping, not a translation or legal interpretation. This is a static local snapshot, not a live Istat or government lookup service. Confirm the code describes your actual activity and verify coefficients for mixed activities, reclassifications, or unresolved codes.

## Legal and rate limitations

The app's prominent notice correctly distinguishes the coefficient lookup from INPS contribution presets. **2026 INPS contribution rates have not been independently verified for this release.** Prefilled contribution rates and minimum-base examples are 2025 references, editable by the user, and not represented as verified 2026 values. Rates depend on scheme and personal circumstances; statutory floors, ceilings, reductions and eligibility may require additional treatment.

The calculator does not determine forfettario eligibility, tax advances, VAT, withholding, actual expenses, special contributions, late payments or individual legal circumstances. The current text of Law 190/2014 has an €85,000 access threshold and an €100,000 same-year exit rule; confirm application to the relevant tax year and situation. All outputs are estimates, not tax advice or a filing calculation.

## Official references

- [Normattiva — Law 190/2014, current text](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2014-12-23;190!vig=) — Article 1, including sections 54, 64–65 and 71.
- [Gazzetta Ufficiale — Law 190/2014, Annex 4](https://www.gazzettaufficiale.it/eli/id/2014/12/29/14G00203/sg) — statutory profitability-coefficient schedule expressed in ATECO 2007 categories.
- [Agenzia delle Entrate — Forfettario regime](https://www.agenziaentrate.gov.it/portale/regime-forfetario) — official tax-agency information.
- [Istat — ATECO 2025](https://www.istat.it/classificazione/ateco-2025/) — current activity classification.
- [Istat — ATECO 2025 multilingual structure](https://www.istat.it/wp-content/uploads/2025/02/StrutturaATECO-2025-IT-EN-DE.xlsx) — official Italian, English and German activity titles.
- [Istat — ATECO 2025 ↔ ATECO 2022 crosswalk, 2026 update](https://www.istat.it/wp-content/uploads/2026/07/Aggiornamento-2026-Tavola-raccordo-bidirezionale-ATECO-2025-ATECO-2022-italiano.xlsx) — code correspondence workbook updated 15 July 2026.
- [Istat — ATECO 2022 ↔ ATECO 2007 crosswalk](https://www.istat.it/wp-content/uploads/2022/03/Corrispondenza-2022-vs-2007.xlsx) — code correspondence workbook for the Annex 4 classification.
- [INPS circulars, messages and legislation](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa.html) — consult the annual contribution circular for the applicable year and scheme.
