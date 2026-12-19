# Forfettario — Italian tax, made clear

A standalone English-language calculator for estimating Italian forfettario business income, pension contributions, substitute tax and take-home income. All calculations update as inputs change. The app uses plain browser JavaScript and has no runtime dependencies.

## Run locally

```sh
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). Run the calculation tests with:

```sh
npm test
```

## Calculation model

1. **Business income** = gross revenue × profitability coefficient.
2. **Estimated contribution base** = business income, with the user-entered minimum and optional maximum applied when the selected scheme is active.
3. **Estimated social contributions** = contribution base × user-entered contribution rate × (1 − user-entered reduction).
4. **Substitute-tax base** = max(0, business income − eligible social-security contributions actually paid in the tax year).
5. **Estimated substitute tax** = substitute-tax base × selected substitute-tax rate.
6. **Estimated take-home** = gross revenue − estimated social contributions − estimated substitute tax.

The contribution base and substitute-tax base are shown separately. Contributions estimated for the year are not automatically treated as paid and deducted for tax purposes.

## Important legal and data limitations

**2026 rules and rates were not independently verified for this release.** Network access to official sources was unavailable during preparation. The prefilled contribution values are labeled 2025 reference examples only; every contribution rate, floor, cap and reduction is editable. Confirm the current INPS circular for your exact scheme before relying on an estimate.

The default 2025 examples are 26.07% for Gestione Separata without another mandatory pension scheme, 24% for Artigiani, 24.48% for Commercianti, and an €18,555 minimum income base for the latter two schemes. They do not model every status-specific rate, contribution ceiling, fixed amount, exemption, payment timing or eligibility condition. The user must verify and adjust them.

The ATECO selector offers a limited set of broad activity groups and fills a reference profitability coefficient for those groups. It is not a complete code-by-code ATECO lookup. **The 2025 ATECO classification crosswalk and 2026 applicability have not been independently verified**; confirm the exact current code and coefficient in the applicable official table before relying on the result. Unlisted activities can use the manual coefficient field. The initial 67% remains an illustrative value until a group is selected.

The 5% substitute-tax option is conditional on statutory requirements and must not be selected unless eligible. The calculator does not determine eligibility for the regime, apply all entry/exit thresholds, model advances or withholding, or replace a commercialista's advice.

## Official references

- [Law 190/2014, official Gazzetta Ufficiale publication](https://www.gazzettaufficiale.it/eli/id/2014/12/29/14G00203/sg) — Article 1, including paragraphs 64–65 and 77 on forfettario income, substitute tax and qualifying contribution reductions.
- [Agenzia delle Entrate — Forfettario regime](https://www.agenziaentrate.gov.it/portale/regime-forfetario) — official tax-agency information.
- [INPS circulars, messages and legislation](https://www.inps.it/it/it/inps-comunica/atti/circolari-messaggi-e-normativa.html) — consult the annual contribution circular for the applicable year and scheme.
- [ISTAT — ATECO activity classification](https://www.istat.it/classificazione/classificazione-delle-attivita-economiche-ateco/) — official activity classification; confirm any coefficient separately.

These source links are provided as starting points. Their current content and applicability to a user's circumstances have not been checked in this release.
