export type SimParams = {
  months: number;
  initialCustomers: number;
  avgSpend: number;
  tokenBundlePremium: number;
  spendLiftWithTokens: number;
  tradGrowthPerMonth: number;
  tokenGrowthPerMonth: number;
  redemptionRate: number;
  loyaltyCostTraditional: number;
};

export type MonthlyRow = {
  month: number;
  traditionalCustomers: number;
  tokenizedCustomers: number;
  traditionalSales: number;
  tokenizedSales: number;
  traditionalCost: number;
  tokenizedEffectiveCost: number;
};

export function runSim(p: SimParams): MonthlyRow[] {
  let tradCust = p.initialCustomers;
  let tokCust = p.initialCustomers;
  const rows: MonthlyRow[] = [];
  for (let m = 1; m <= p.months; m++) {
    const tradSales = tradCust * p.avgSpend;
    const tokenUnitPrice = p.avgSpend * (1 + p.tokenBundlePremium);
    const tokenAvgSpend = tokenUnitPrice * (1 + p.spendLiftWithTokens);
    const tokSales = tokCust * tokenAvgSpend;
    const tradCostPct = p.loyaltyCostTraditional;
    const tokenCostPctBase = p.loyaltyCostTraditional;
    const tokenEffCostPct = tokenCostPctBase * p.redemptionRate;
    rows.push({
      month: m,
      traditionalCustomers: tradCust,
      tokenizedCustomers: tokCust,
      traditionalSales: tradSales,
      tokenizedSales: tokSales,
      traditionalCost: tradCostPct,
      tokenizedEffectiveCost: tokenEffCostPct
    });
    tradCust += p.tradGrowthPerMonth;
    tokCust += p.tokenGrowthPerMonth;
  }
  return rows;
}

export function toCurrency(n: number, currency = "ZAR"): string {
  return new Intl.NumberFormat("en-ZA", { style: "currency", currency }).format(n);
}