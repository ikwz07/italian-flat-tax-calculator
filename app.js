import {
  calculateTax,
  CONTRIBUTION_PRESETS,
  getAtecoCoefficient,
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
const formatEUR = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
const formatPercent = (value) => `${new Intl.NumberFormat("en-IE", {
  maximumFractionDigits: 1,
}).format(value)}%`;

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
    return;
  }
  renderErrors({});

  document.querySelector("#take-home").textContent = formatEUR.format(result.takeHome);
  document.querySelector("#revenue-summary").textContent = formatEUR.format(result.revenue);
  document.querySelector("#take-home-percent").textContent = formatPercent(result.takeHomePercent);
  document.querySelector("#outflow-summary").textContent = `${formatEUR.format(result.totalOutflow)} taxes + contributions`;
  document.querySelector("#progress-fill").style.width = `${Math.max(0, Math.min(100, result.takeHomePercent))}%`;
  document.querySelector("#business-income").textContent = formatEUR.format(result.businessIncome);
  document.querySelector("#contributions").textContent = formatEUR.format(result.socialContributions);
  document.querySelector("#substitute-tax").textContent = formatEUR.format(result.substituteTax);
  document.querySelector("#tax-base").textContent = formatEUR.format(result.taxableBase);

  const schemeName = fields.scheme.selectedOptions[0].text.replace("INPS — ", "");
  const contributionNote = result.contributionBase > result.businessIncome
    ? `Base ${formatEUR.format(result.contributionBase)} (minimum applied)`
    : `Base ${formatEUR.format(result.contributionBase)} × ${formatPercent(Number(fields.contributionRate.value))}`;
  document.querySelector("#contribution-detail").textContent = fields.schemeActive.checked
    ? `${schemeName} · ${contributionNote}${Number(fields.reduction.value) ? ` · ${formatPercent(Number(fields.reduction.value))} reduction` : ""}`
    : "Not included (scheme inactive)";
  document.querySelector("#tax-detail").textContent = `${formatEUR.format(result.taxableBase)} × ${formatPercent(Number(fields.taxRate.value))}`;

  const warning = document.querySelector("#regime-warning");
  warning.hidden = !result.exceedsRegimeRevenueLimit;
  warning.textContent = result.exceedsRegimeRevenueLimit
    ? "Revenue exceeds the commonly cited €85,000 entry threshold. Confirm the applicable-year eligibility and exit rules; this estimate does not determine regime eligibility."
    : "";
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

form.addEventListener("input", () => render(calculateTax(readInput())));
form.addEventListener("change", () => render(calculateTax(readInput())));
fields.scheme.addEventListener("change", applyPreset);
fields.ateco.addEventListener("change", () => {
  const coefficient = getAtecoCoefficient(fields.ateco.value);
  if (coefficient !== null) fields.coefficient.value = coefficient;
  render(calculateTax(readInput()));
});

render(calculateTax(readInput()));
