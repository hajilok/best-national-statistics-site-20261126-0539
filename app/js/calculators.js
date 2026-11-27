// Pure statistical calculators: historical purchasing power, custom household CPI, and housing affordability.

export function computePurchasingPower(amount, startYear, endYear, annualIndexRows) {
  const start = annualIndexRows.find((r) => r.year === Number(startYear));
  const end = annualIndexRows.find((r) => r.year === Number(endYear));
  if (!start || !end || !Number.isFinite(amount) || amount <= 0) return null;
  const ratio = end.index / start.index;
  const years = Math.max(1, Math.abs(end.year - start.year));
  return {
    amount,
    startYear: start.year,
    endYear: end.year,
    startIndex: start.index,
    endIndex: end.index,
    adjusted: amount * ratio,
    cumulativePct: (ratio - 1) * 100,
    annualizedPct: (Math.pow(ratio, 1 / years) - 1) * 100,
  };
}

export function computeHouseholdInflation(components, weightsById) {
  let totalWeight = 0, weightedSum = 0;
  for (const comp of components) {
    const weight = Math.max(0, Number(weightsById[comp.id] ?? comp.weight2025));
    totalWeight += weight;
    weightedSum += weight * comp.oct2026;
  }
  const personalRate = totalWeight > 0 ? weightedSum / totalWeight : 3.1;
  return { personalRate, officialRate: 3.1, diffPp: personalRate - 3.1, totalWeight };
}

export function computeAffordability(region) {
  const annualRent = region.rent2br2025 * 12;
  return {
    priceToIncome: region.homePrice / region.medianIncome2023,
    annualRent,
    rentToIncomePct: (annualRent / region.medianIncome2023) * 100,
  };
}
