export const REGIME_REVENUE_LIMIT = 85_000;

export const CONTRIBUTION_PRESETS = Object.freeze({
  "gestione-separata": {
    ratePercent: 26.07,
    minimumBase: 0,
    maximumBase: null,
    rateYear: 2025,
    rateNote: "2025 reference: no other mandatory pension coverage",
    minimumNote: "2025 reference: no minimum base",
  },
  artigiani: {
    ratePercent: 24,
    minimumBase: 18_555,
    maximumBase: null,
    rateYear: 2025,
    rateNote: "2025 reference rate; confirm your position",
    minimumNote: "2025 reference minimum income base",
  },
  commercianti: {
    ratePercent: 24.48,
    minimumBase: 18_555,
    maximumBase: null,
    rateYear: 2025,
    rateNote: "2025 reference rate; confirm your position",
    minimumNote: "2025 reference minimum income base",
  },
  custom: {
    ratePercent: 0,
    minimumBase: 0,
    maximumBase: null,
    rateYear: null,
    rateNote: "Enter the rate confirmed for your scheme",
    minimumNote: "Enter a minimum base if one applies",
  },
});

const isValidNonNegative = (value) => Number.isFinite(value) && value >= 0;

export function calculateTax(input) {
  const errors = {};
  const revenue = Number(input.revenue);
  const coefficientPercent = Number(input.coefficientPercent);
  const taxRatePercent = Number(input.taxRatePercent);
  const contributionRatePercent = Number(input.contributionRatePercent);
  const minimumBase = Number(input.minimumBase);
  const maximumBase = input.maximumBase === "" || input.maximumBase == null
    ? null
    : Number(input.maximumBase);
  const reductionPercent = Number(input.reductionPercent);
  const deductibleContributionsPaid = Number(input.deductibleContributionsPaid);

  if (!isValidNonNegative(revenue)) errors.revenue = "Enter annual revenue of zero or more.";
  if (!Number.isFinite(coefficientPercent) || coefficientPercent < 0 || coefficientPercent > 100) {
    errors.coefficientPercent = "Enter a coefficient between 0% and 100%.";
  }
  if (!Number.isFinite(taxRatePercent) || taxRatePercent < 0 || taxRatePercent > 100) {
    errors.taxRatePercent = "Enter a tax rate between 0% and 100%.";
  }
  if (!Number.isFinite(contributionRatePercent) || contributionRatePercent < 0 || contributionRatePercent > 100) {
    errors.contributionRatePercent = "Enter a contribution rate between 0% and 100%.";
  }
  if (!isValidNonNegative(minimumBase)) errors.minimumBase = "Enter a minimum base of zero or more.";
  if (maximumBase !== null && !isValidNonNegative(maximumBase)) {
    errors.maximumBase = "Enter a maximum base of zero or more, or leave it blank.";
  }
  if (maximumBase !== null && isValidNonNegative(minimumBase) && maximumBase < minimumBase) {
    errors.maximumBase = "Maximum base cannot be lower than the minimum base.";
  }
  if (!Number.isFinite(reductionPercent) || reductionPercent < 0 || reductionPercent > 100) {
    errors.reductionPercent = "Enter a reduction between 0% and 100%.";
  }
  if (!isValidNonNegative(deductibleContributionsPaid)) {
    errors.deductibleContributionsPaid = "Enter deductible contributions of zero or more.";
  }

  if (Object.keys(errors).length) return { valid: false, errors };

  const businessIncome = revenue * coefficientPercent / 100;
  const isSchemeActive = Boolean(input.schemeActive);
  const uncappedContributionBase = isSchemeActive
    ? Math.max(businessIncome, minimumBase)
    : 0;
  const contributionBase = isSchemeActive && maximumBase !== null
    ? Math.min(uncappedContributionBase, maximumBase)
    : uncappedContributionBase;
  const contributionsBeforeReduction = contributionBase * contributionRatePercent / 100;
  const socialContributions = contributionsBeforeReduction * (1 - reductionPercent / 100);
  const taxableBase = Math.max(0, businessIncome - deductibleContributionsPaid);
  const substituteTax = taxableBase * taxRatePercent / 100;
  const takeHome = revenue - socialContributions - substituteTax;

  return {
    valid: true,
    revenue,
    businessIncome,
    contributionBase,
    socialContributions,
    taxableBase,
    deductibleContributionsPaid,
    substituteTax,
    takeHome,
    takeHomePercent: revenue > 0 ? takeHome / revenue * 100 : 0,
    totalOutflow: socialContributions + substituteTax,
    exceedsRegimeRevenueLimit: revenue > REGIME_REVENUE_LIMIT,
  };
}
