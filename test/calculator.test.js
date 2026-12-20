import test from "node:test";
import assert from "node:assert/strict";
import {
  ATECO_2025_CODES,
  calculateTax,
  explainCalculation,
  getAtecoCoefficient,
  lookupAtecoActivityName,
  lookupAtecoCode,
  normalizeAtecoCode,
  searchAtecoCodes,
} from "../calculator.js";

const baseInput = {
  revenue: 1_000,
  coefficientPercent: 67,
  taxRatePercent: 5,
  contributionRatePercent: 26.07,
  minimumBase: 0,
  maximumBase: "",
  reductionPercent: 0,
  deductibleContributionsPaid: 0,
  schemeActive: true,
};

test("keeps the contribution base distinct from the tax base", () => {
  const result = calculateTax({
    ...baseInput,
    deductibleContributionsPaid: 100,
  });

  assert.equal(result.businessIncome, 670);
  assert.equal(result.contributionBase, 670);
  assert.equal(result.taxableBase, 570);
  assert.equal(result.substituteTax, 28.5);
  assert.equal(result.socialContributions, 174.669);
});

test("applies minimum base, cap, and reduction to contribution estimate", () => {
  const result = calculateTax({
    ...baseInput,
    revenue: 10_000,
    coefficientPercent: 50,
    contributionRatePercent: 20,
    minimumBase: 18_555,
    maximumBase: 20_000,
    reductionPercent: 35,
  });

  assert.equal(result.contributionBase, 18_555);
  assert.equal(result.socialContributions, 2_412.15);
});

test("does not include contributions when the scheme is inactive", () => {
  const result = calculateTax({ ...baseInput, schemeActive: false });

  assert.equal(result.contributionBase, 0);
  assert.equal(result.socialContributions, 0);
  assert.equal(result.taxableBase, 670);
});

test("does not deduct estimated contributions from the tax base", () => {
  const withoutPaid = calculateTax(baseInput);
  const withPaid = calculateTax({ ...baseInput, deductibleContributionsPaid: 200 });

  assert.equal(withoutPaid.taxableBase, 670);
  assert.equal(withPaid.taxableBase, 470);
  assert.equal(withPaid.socialContributions, withoutPaid.socialContributions);
});

test("reports invalid values instead of calculating them", () => {
  const result = calculateTax({
    ...baseInput,
    coefficientPercent: 101,
    minimumBase: 200,
    maximumBase: 100,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.coefficientPercent);
  assert.ok(result.errors.maximumBase);
  assert.equal(calculateTax({ ...baseInput, coefficientPercent: "" }).valid, false);
});

test("flags revenue above the common threshold without hiding the estimate", () => {
  const result = calculateTax({ ...baseInput, revenue: 85_001 });

  assert.equal(result.valid, true);
  assert.equal(result.exceedsRegimeRevenueLimit, true);
});

test("flags revenue above the same-year exit threshold", () => {
  assert.equal(calculateTax({ ...baseInput, revenue: 100_000 }).exceedsSameYearExitLimit, false);
  assert.equal(calculateTax({ ...baseInput, revenue: 100_001 }).exceedsSameYearExitLimit, true);
});

test("normalizes exact ATECO 2025 codes with or without separators", () => {
  assert.equal(normalizeAtecoCode("411000"), "41.10.00");
  assert.equal(normalizeAtecoCode("41.00.00"), "41.00.00");
  assert.equal(normalizeAtecoCode(" 62 10 00 "), "62.10.00");
  assert.equal(normalizeAtecoCode("41.00"), null);
});

test("returns statutory coefficients only for unambiguous exact code mappings", () => {
  assert.equal(getAtecoCoefficient("41.00.00"), 86);
  assert.equal(getAtecoCoefficient("62.10.00"), 67);
  assert.equal(lookupAtecoCode("62.10.00").descriptionEn, "Computer programming activities");
  assert.equal(getAtecoCoefficient("47.11.01"), null);
  assert.equal(getAtecoCoefficient("99.99.99"), null);
  assert.equal(lookupAtecoCode("47.11.01").status, "needs-review");
  assert.equal(lookupAtecoCode("99.99.99").status, "not-found");
  assert.equal(lookupAtecoCode("62.10").status, "incomplete");
  assert.equal(lookupAtecoCode("").status, "empty");
});

test("searches activities by English title or code prefix", () => {
  const byEnglishName = searchAtecoCodes("computer programming");
  assert.ok(byEnglishName.some((entry) => entry.code === "62.10.00"));
  const byCode = searchAtecoCodes("41.00");
  assert.ok(byCode.some((entry) => entry.code === "41.00.00"));
  assert.equal(searchAtecoCodes("no matching activity").length, 0);
});

test("resolves a complete English activity title to its exact ATECO code", () => {
  const result = lookupAtecoActivityName("  COMPUTER   PROGRAMMING ACTIVITIES ");
  assert.equal(result.status, "matched");
  assert.equal(result.entry.code, "62.10.00");
  assert.equal(result.entry.coefficientPercent, 67);
  assert.equal(lookupAtecoActivityName("computer programming").status, "not-found");
  assert.equal(lookupAtecoActivityName("").status, "empty");
});

test("bundled codes have valid coefficient data only when mapping is complete", () => {
  assert.equal(ATECO_2025_CODES.length, 1290);
  const mapped = ATECO_2025_CODES.filter((entry) => entry.status === "mapped");
  const needsReview = ATECO_2025_CODES.filter((entry) => entry.status === "needs-review");
  assert.equal(mapped.length, 819);
  assert.equal(needsReview.length, 471);
  assert.ok(ATECO_2025_CODES.every((entry) => entry.descriptionEn?.trim()));
  assert.ok(mapped.every((entry) =>
    Number.isFinite(entry.coefficientPercent)
      && entry.coefficientPercent >= 0
      && entry.coefficientPercent <= 100
  ));
  assert.ok(needsReview.every((entry) => entry.coefficientPercent === undefined));
});

test("explains the distinct contribution and substitute-tax bases and every output", () => {
  const input = { ...baseInput, deductibleContributionsPaid: 100 };
  const result = calculateTax(input);
  const explanation = explainCalculation(result, input);

  assert.equal(explanation.businessIncome.amount, 670);
  assert.equal(explanation.contributions.base, 670);
  assert.equal(explanation.taxableBase.amount, 570);
  assert.equal(explanation.substituteTax.base, 570);
  assert.equal(explanation.takeHome.amount, result.takeHome);
  assert.ok(explanation.businessIncome.meaning);
  assert.ok(explanation.contributions.meaning);
  assert.ok(explanation.taxableBase.meaning);
  assert.ok(explanation.substituteTax.meaning);
  assert.ok(explanation.takeHome.meaning);
});
