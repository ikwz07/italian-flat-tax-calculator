import {
  ATECO_2025_CODES,
  ATECO_LOOKUP_SNAPSHOT,
} from "./ateco-2025-data.js";

export const REGIME_REVENUE_LIMIT = 85_000;
export const REGIME_SAME_YEAR_EXIT_LIMIT = 100_000;
export { ATECO_2025_CODES, ATECO_LOOKUP_SNAPSHOT };

const atecoCodesByCode = new Map(
  ATECO_2025_CODES.map((entry) => [entry.code, entry]),
);

export function normalizeAtecoCode(value) {
  const digits = String(value ?? "").trim().replace(/[.\s]/g, "");
  if (!/^\d{6}$/.test(digits)) return null;
  return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4, 6)}`;
}

export function lookupAtecoCode(value) {
  const input = String(value ?? "").trim();
  if (!input) return { status: "empty" };

  const code = normalizeAtecoCode(input);
  if (!code) {
    const digits = input.replace(/[.\s]/g, "");
    return {
      status: /^\d{0,5}$/.test(digits) ? "incomplete" : "invalid",
      input,
    };
  }

  return atecoCodesByCode.get(code) ?? { status: "not-found", code };
}

export function searchAtecoCodes(value, limit = 30) {
  const query = String(value ?? "").trim().toLocaleLowerCase();
  const codeQuery = query.replace(/[.\s]/g, "");
  const matches = query
    ? ATECO_2025_CODES.filter((entry) =>
      /^\d+$/.test(codeQuery)
        ? entry.code.replace(/\./g, "").startsWith(codeQuery)
        : entry.descriptionEn.toLocaleLowerCase().includes(query)
          || entry.code.toLocaleLowerCase().includes(query)
    )
    : ATECO_2025_CODES;
  return matches.slice(0, limit);
}

export function lookupAtecoActivityName(value) {
  const title = String(value ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
  if (!title) return { status: "empty" };

  const matches = ATECO_2025_CODES.filter((entry) =>
    entry.descriptionEn.trim().replace(/\s+/g, " ").toLocaleLowerCase() === title
  );
  if (matches.length === 1) return { status: "matched", entry: matches[0] };
  if (matches.length > 1) return { status: "ambiguous", matches };
  return { status: "not-found" };
}

export function getAtecoCoefficient(value) {
  const lookup = lookupAtecoCode(value);
  return lookup.status === "mapped" ? lookup.coefficientPercent : null;
}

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

  if (String(input.revenue ?? "").trim() === "" || !isValidNonNegative(revenue)) {
    errors.revenue = "Enter annual revenue of zero or more.";
  }
  if (
    String(input.coefficientPercent ?? "").trim() === ""
    || !Number.isFinite(coefficientPercent)
    || coefficientPercent < 0
    || coefficientPercent > 100
  ) {
    errors.coefficientPercent = "Enter a coefficient between 0% and 100%.";
  }
  if (
    String(input.taxRatePercent ?? "").trim() === ""
    || !Number.isFinite(taxRatePercent)
    || taxRatePercent < 0
    || taxRatePercent > 100
  ) {
    errors.taxRatePercent = "Enter a tax rate between 0% and 100%.";
  }
  if (
    String(input.contributionRatePercent ?? "").trim() === ""
    || !Number.isFinite(contributionRatePercent)
    || contributionRatePercent < 0
    || contributionRatePercent > 100
  ) {
    errors.contributionRatePercent = "Enter a contribution rate between 0% and 100%.";
  }
  if (
    String(input.minimumBase ?? "").trim() === ""
    || !isValidNonNegative(minimumBase)
  ) errors.minimumBase = "Enter a minimum base of zero or more.";
  if (maximumBase !== null && !isValidNonNegative(maximumBase)) {
    errors.maximumBase = "Enter a maximum base of zero or more, or leave it blank.";
  }
  if (maximumBase !== null && isValidNonNegative(minimumBase) && maximumBase < minimumBase) {
    errors.maximumBase = "Maximum base cannot be lower than the minimum base.";
  }
  if (
    String(input.reductionPercent ?? "").trim() === ""
    || !Number.isFinite(reductionPercent)
    || reductionPercent < 0
    || reductionPercent > 100
  ) {
    errors.reductionPercent = "Enter a reduction between 0% and 100%.";
  }
  if (
    String(input.deductibleContributionsPaid ?? "").trim() === ""
    || !isValidNonNegative(deductibleContributionsPaid)
  ) {
    errors.deductibleContributionsPaid = "Enter deductible contributions of zero or more.";
  }

  if (Object.keys(errors).length) return { valid: false, errors };

  const businessIncome = revenue * coefficientPercent / 100;
  const isSchemeActive = Boolean(input.schemeActive);
  const contributionBaseWasFloored = isSchemeActive && businessIncome < minimumBase;
  const uncappedContributionBase = isSchemeActive
    ? Math.max(businessIncome, minimumBase)
    : 0;
  const contributionBaseWasCapped = isSchemeActive
    && maximumBase !== null
    && uncappedContributionBase > maximumBase;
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
    contributionBaseWasFloored,
    contributionBaseWasCapped,
    contributionRatePercent,
    reductionPercent,
    socialContributions,
    taxableBase,
    deductibleContributionsPaid,
    substituteTax,
    takeHome,
    takeHomePercent: revenue > 0 ? takeHome / revenue * 100 : 0,
    totalOutflow: socialContributions + substituteTax,
    exceedsRegimeRevenueLimit: revenue > REGIME_REVENUE_LIMIT,
    exceedsSameYearExitLimit: revenue > REGIME_SAME_YEAR_EXIT_LIMIT,
  };
}

export function explainCalculation(result, input) {
  if (!result.valid) return null;

  const coefficientPercent = Number(input.coefficientPercent);
  const taxRatePercent = Number(input.taxRatePercent);
  return {
    businessIncome: {
      revenue: result.revenue,
      coefficientPercent,
      amount: result.businessIncome,
      meaning: "Forfettario deemed business income; actual business expenses are not subtracted.",
    },
    contributions: {
      base: result.contributionBase,
      ratePercent: result.contributionRatePercent,
      reductionPercent: result.reductionPercent,
      amount: result.socialContributions,
      baseWasFloored: result.contributionBaseWasFloored,
      baseWasCapped: result.contributionBaseWasCapped,
      schemeActive: Boolean(input.schemeActive),
      meaning: "Estimated pension contributions using the selected scheme and the configured rate, floor, cap and reduction.",
    },
    taxableBase: {
      businessIncome: result.businessIncome,
      deductibleContributionsPaid: result.deductibleContributionsPaid,
      amount: result.taxableBase,
      meaning: "Business income less eligible contributions actually paid this tax year, with a zero minimum.",
    },
    substituteTax: {
      base: result.taxableBase,
      ratePercent: taxRatePercent,
      amount: result.substituteTax,
      meaning: "Estimated substitute tax on the separate taxable base.",
    },
    takeHome: {
      revenue: result.revenue,
      contributions: result.socialContributions,
      substituteTax: result.substituteTax,
      amount: result.takeHome,
      meaning: "Gross revenue less the estimated contributions and substitute tax shown here.",
    },
  };
}
