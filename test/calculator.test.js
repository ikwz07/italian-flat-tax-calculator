import test from "node:test";
import assert from "node:assert/strict";
import {
  ATECO_PROFITABILITY_OPTIONS,
  calculateTax,
  getAtecoCoefficient,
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
});

test("flags revenue above the common threshold without hiding the estimate", () => {
  const result = calculateTax({ ...baseInput, revenue: 85_001 });

  assert.equal(result.valid, true);
  assert.equal(result.exceedsRegimeRevenueLimit, true);
});

test("provides reference coefficients for listed ATECO groups and leaves unlisted codes manual", () => {
  assert.equal(getAtecoCoefficient("45-47"), 40);
  assert.equal(getAtecoCoefficient("41-43"), 86);
  assert.equal(getAtecoCoefficient("69-75"), 78);
  assert.equal(getAtecoCoefficient("manual"), null);
  assert.equal(getAtecoCoefficient("unknown"), null);
  assert.ok(ATECO_PROFITABILITY_OPTIONS.every((option) =>
    option.coefficientPercent === null
      || (option.coefficientPercent >= 0 && option.coefficientPercent <= 100)
  ));
});
