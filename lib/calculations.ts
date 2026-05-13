import { bins } from '@/data/bins';
import { processors } from '@/data/processors';
import type { BINRecord, Processor, ProductLine, Scheme, WhatIfResult } from '@/types';

const interchangeRates: Record<ProductLine, number | Partial<Record<Scheme, number>>> = {
  Travel: 0.02,
  Payroll: 0.0075,
  'B2B Spend': 0.02,
  'Expense Management': { Mastercard: 0.0165, Visa: 0.0075 },
  'Agentic/AI Spend': 0.02,
};

export const getInterchangeRate = (bin: BINRecord) => {
  const rate = interchangeRates[bin.productLine];
  return typeof rate === 'number' ? rate : rate[bin.scheme] ?? 0;
};

export const getProcessorAllocatedCost = (processor: Processor, portfolio: BINRecord[] = bins) => {
  const profile = processors.find((item) => item.processor === processor);
  const binCount = portfolio.filter((bin) => bin.processor === processor).length;
  return profile && binCount > 0 ? profile.monthlyCostUsd / binCount : 0;
};

export const getMonthlyInterchangeRevenue = (bin: BINRecord) => bin.monthlyVolumeEur * getInterchangeRate(bin);

export const getNetMonthlyRevenue = (bin: BINRecord, portfolio: BINRecord[] = bins) =>
  getMonthlyInterchangeRevenue(bin) - bin.monthlySchemeFeesEur - getProcessorAllocatedCost(bin.processor, portfolio);

export const getPortfolioSummary = (portfolio: BINRecord[]) => {
  const totalVolume = portfolio.reduce((sum, bin) => sum + bin.monthlyVolumeEur, 0);
  const totalSchemeFees = portfolio.reduce((sum, bin) => sum + bin.monthlySchemeFeesEur, 0);
  const totalInterchange = portfolio.reduce((sum, bin) => sum + getMonthlyInterchangeRevenue(bin), 0);
  const totalActiveCards = portfolio.reduce((sum, bin) => sum + bin.activeCards, 0);
  const weightedDeclineRate = totalVolume
    ? portfolio.reduce((sum, bin) => sum + bin.declineRatePct * bin.monthlyVolumeEur, 0) / totalVolume
    : 0;

  return {
    totalBins: portfolio.length,
    totalVolume,
    totalSchemeFees,
    totalInterchange,
    totalActiveCards,
    weightedDeclineRate,
  };
};

export const getWhatIfMigration = (bin: BINRecord, targetProcessor: Processor, portfolio: BINRecord[] = bins): WhatIfResult => {
  const currentMonthlyProcessorCostUsd = getProcessorAllocatedCost(bin.processor, portfolio);
  const targetPortfolio = portfolio.map((item) =>
    item.id === bin.id ? { ...item, processor: targetProcessor } : item,
  );
  const targetMonthlyProcessorCostUsd = getProcessorAllocatedCost(targetProcessor, targetPortfolio);
  const profile = processors.find((item) => item.processor === targetProcessor);
  const oneTimeSetupCostUsd = profile?.oneTimeSetupCostUsd ?? 0;
  const monthlySavingUsd = currentMonthlyProcessorCostUsd - targetMonthlyProcessorCostUsd;
  const annualImpactUsd = monthlySavingUsd * 12 - oneTimeSetupCostUsd;
  const breakEvenMonths = monthlySavingUsd > 0 ? oneTimeSetupCostUsd / monthlySavingUsd : null;

  return {
    currentProcessor: bin.processor,
    targetProcessor,
    currentMonthlyProcessorCostUsd,
    targetMonthlyProcessorCostUsd,
    oneTimeSetupCostUsd,
    monthlySavingUsd,
    annualImpactUsd,
    breakEvenMonths,
  };
};
