import {
  ATECO_2025_CODES,
  ATECO_LOOKUP_SNAPSHOT,
  calculateTax,
  CONTRIBUTION_PRESETS,
  explainCalculation,
  lookupAtecoCode,
} from "./calculator.js";

const form = document.querySelector("#calculator-form");
const fields = {
  revenue: document.querySelector("#revenue"),
  ateco: document.querySelector("#ateco"),
  coefficient: document.querySelector("#coefficient"),
  taxRate: document.querySelector("#tax-rate"),
  scheme: document.querySelector("#scheme"),
  contributionRate: document.querySelector("#contribution-rate"),
  minimumBase: document.querySelector("#minimum-base"),
  maximumBase: document.querySelector("#maximum-base"),
  reduction: document.querySelector("#reduction"),
  deductiblePaid: document.querySelector("#deductible-paid"),
  schemeActive: document.querySelector("#scheme-active"),
};
const validationMessage = document.querySelector("#validation-message");
const lookupStatus = document.querySelector("#ateco-lookup-status");
let lastAutoCoefficient = null;
const formatEUR = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const formatPercent = (value) => `${new Intl.NumberFormat("en-IE", {
  maximumFractionDigits: 1,
}).format(value)}%`;

const codeList = document.querySelector("#ateco-codes");
const codeFragment = document.createDocumentFragment();
for (const entry of ATECO_2025_CODES) {
  const option = document.createElement("option");
  option.value = entry.code;
  option.label = entry.description;
  codeFragment.append(option);
}
codeList.append(codeFragment);

function readInput() {
  return {
    revenue: fields.revenue.value,
    coefficientPercent: fields.coefficient.value,
    taxRatePercent: fields.taxRate.value,
    contributionRatePercent: fields.contributionRate.value,
    minimumBase: fields.minimumBase.value,
    maximumBase: fields.maximumBase.value,
    reductionPercent: fields.reduction.value,
    deductibleContributionsPaid: fields.deductiblePaid.value,
    schemeActive: fields.schemeActive.checked,
  };
}

function renderErrors(errors) {
  const firstError = Object.values(errors)[0];
  validationMessage.textContent = firstError || "";
  validationMessage.classList.toggle("visible", Boolean(firstError));
  for (const [key, element] of Object.entries({
    revenue: fields.revenue,
    coefficientPercent: fields.coefficient,
    taxRatePercent: fields.taxRate,
    contributionRatePercent: fields.contributionRate,
    minimumBase: fields.minimumBase,
    maximumBase: fields.maximumBase,
    reductionPercent: fields.reduction,
    deductibleContributionsPaid: fields.deductiblePaid,
  })) {
    element.setAttribute("aria-invalid", String(Boolean(errors[key])));
  }
}

function render(result) {
  if (!result.valid) {
    renderErrors(result.errors);
    for (const selector of [
      "#take-home",
      "#revenue-summary",
      "#take-home-percent",
      "#outflow-summary",
      "#business-income",
      "#contributions",
      "#substitute-tax",
      "#tax-base",
      "#business-income-detail",
      "#contribution-detail",
      "#tax-detail",
      "#tax-base-detail",
    ]) {
      document.querySelector(selector).textContent = "—";
    }
    document.querySelector("#take-home-formula").textContent =
      "Complete the required fields to update this estimate.";
    document.querySelector("#progress-fill").style.width = "0%";
    document.querySelector("#regime-warning").hidden = true;
    return;
  }
  renderErrors({});
  const explanation = explainCalculation(result, readInput());

  document.querySelector("#take-home").textContent = formatEUR.format(result.takeHome);
  document.querySelector("#take-home-formula").textContent =
    `${formatEUR.format(result.revenue)} gross revenue − ${formatEUR.format(result.socialContributions)} contributions − ${formatEUR.format(result.substituteTax)} substitute tax.`;
  document.querySelector("#revenue-summary").textContent = formatEUR.format(result.revenue);
  document.querySelector("#take-home-percent").textContent = formatPercent(result.takeHomePercent);
  document.querySelector("#outflow-summary").textContent = `${formatEUR.format(result.totalOutflow)} taxes + contributions`;
  document.querySelector("#progress-fill").style.width = `${Math.max(0, Math.min(100, result.takeHomePercent))}%`;
  document.querySelector("#business-income").textContent = formatEUR.format(result.businessIncome);
  document.querySelector("#business-income-detail").textContent =
    `${formatEUR.format(explanation.businessIncome.revenue)} × ${formatPercent(explanation.businessIncome.coefficientPercent)} = ${formatEUR.format(explanation.businessIncome.amount)}.`;
  document.querySelector("#contributions").textContent = formatEUR.format(result.socialContributions);
  document.querySelector("#substitute-tax").textContent = formatEUR.format(result.substituteTax);
  document.querySelector("#tax-base").textContent = formatEUR.format(result.taxableBase);

  const schemeName = fields.scheme.selectedOptions[0].text.replace("INPS — ", "");
  const contributionParts = [];
  if (explanation.contributions.schemeActive) {
    contributionParts.push(`${formatEUR.format(explanation.contributions.base)} base × ${formatPercent(explanation.contributions.ratePercent)}`);
    if (explanation.contributions.baseWasFloored) contributionParts.push("minimum applied");
    if (explanation.contributions.baseWasCapped) contributionParts.push("maximum applied");
    if (explanation.contributions.reductionPercent) {
      contributionParts.push(`${formatPercent(explanation.contributions.reductionPercent)} reduction`);
    }
    document.querySelector("#contribution-meaning").textContent =
      `${schemeName} estimate. Preset rates are 2025 references; confirm the applicable year, floor, cap and eligibility.`;
  } else {
    contributionParts.push("scheme inactive");
    document.querySelector("#contribution-meaning").textContent =
      "No pension contributions are included in this estimate.";
  }
  document.querySelector("#contribution-detail").textContent = contributionParts.join(" · ");

  document.querySelector("#tax-detail").textContent =
    `${formatEUR.format(explanation.substituteTax.base)} × ${formatPercent(explanation.substituteTax.ratePercent)} = ${formatEUR.format(explanation.substituteTax.amount)}.`;
  document.querySelector("#tax-base-detail").textContent =
    `${formatEUR.format(explanation.taxableBase.businessIncome)} income − ${formatEUR.format(explanation.taxableBase.deductibleContributionsPaid)} eligible contributions paid.`;

  const warning = document.querySelector("#regime-warning");
  const warningMessages = [];
  if (result.exceedsRegimeRevenueLimit) {
    warningMessages.push("Revenue exceeds the commonly cited €85,000 access threshold.");
  }
  if (result.exceedsSameYearExitLimit) {
    warningMessages.push("Revenue also exceeds the €100,000 same-year exit threshold in the current text of Law 190/2014.");
  }
  warning.hidden = warningMessages.length === 0;
  warning.textContent = warningMessages.length
    ? `${warningMessages.join(" ")} Confirm how the rules apply to your tax year; this estimate does not determine eligibility.`
    : "";
}

function updateAtecoLookup() {
  const lookup = lookupAtecoCode(fields.ateco.value);
  if (lookup.status === "mapped") {
    fields.coefficient.value = lookup.coefficientPercent;
    lastAutoCoefficient = lookup.coefficientPercent;
    lookupStatus.textContent =
      `${lookup.code} · ${lookup.description}. ${lookup.category}: ${lookup.coefficientPercent}% from Law 190/2014 Annex 4. Current code mapped through ${ATECO_LOOKUP_SNAPSHOT.correspondenceRelease}.`;
  } else {
    if (
      lastAutoCoefficient !== null
      && fields.coefficient.value === String(lastAutoCoefficient)
    ) {
      fields.coefficient.value = "";
    }
    if (fields.ateco.value.trim()) fields.coefficient.value = "";
    lastAutoCoefficient = null;
    if (lookup.status === "empty") {
      lookupStatus.textContent = "Start typing a code for an instant lookup, or enter the coefficient manually.";
    } else if (lookup.status === "incomplete") {
      lookupStatus.textContent = "Enter all six digits to check for an exact code match. The coefficient is not estimated from a partial code.";
    } else if (lookup.status === "needs-review") {
      lookupStatus.textContent =
        `${lookup.code} · ${lookup.description}. ${lookup.reason} Verify the Annex 4 coefficient manually before using it.`;
    } else if (lookup.status === "not-found") {
      lookupStatus.textContent = `${lookup.code} is not in this ATECO 2025 snapshot. Confirm the code and enter its coefficient manually.`;
    } else {
      lookupStatus.textContent = "Enter a valid six-digit ATECO 2025 code, optionally with dots.";
    }
  }
  render(calculateTax(readInput()));
}

function applyPreset() {
  const preset = CONTRIBUTION_PRESETS[fields.scheme.value];
  fields.contributionRate.value = preset.ratePercent;
  fields.minimumBase.value = preset.minimumBase;
  fields.maximumBase.value = preset.maximumBase ?? "";
  document.querySelector("#contribution-rate-help").textContent = preset.rateNote;
  document.querySelector("#minimum-help").textContent = preset.minimumNote;
  render(calculateTax(readInput()));
}

form.addEventListener("input", (event) => {
  if (event.target === fields.ateco) {
    updateAtecoLookup();
    return;
  }
  render(calculateTax(readInput()));
});
form.addEventListener("change", (event) => {
  if (event.target === fields.scheme) {
    applyPreset();
  } else if (event.target === fields.ateco) {
    updateAtecoLookup();
  } else {
    render(calculateTax(readInput()));
  }
});

render(calculateTax(readInput()));
