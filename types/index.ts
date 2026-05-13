export type Processor = 'Thredd' | 'FIS';
export type Region = 'EEA' | 'UK' | 'APAC' | 'US' | 'Global';
export type Scheme = 'Visa' | 'Mastercard';
export type CardType = 'Prepaid' | 'Debit' | 'Credit';
export type ProductLine = 'Travel' | 'Payroll' | 'B2B Spend' | 'Expense Management' | 'Agentic/AI Spend';
export type Status = 'Live' | 'In Progress' | 'Terminated' | 'Decommissioning';

export interface BINRecord {
  id: string;
  range: string;
  productLine: ProductLine;
  processor: Processor;
  region: Region;
  scheme: Scheme;
  cardType: CardType;
  launchDate: string;
  activeCards: number;
  monthlyVolumeEur: number;
  monthlySchemeFeesEur: number;
  avgTransactionEur: number;
  declineRatePct: number;
  chargebackRateBps: number;
  fxEnabled: boolean;
  virtualOnly: boolean;
  notes: string;
  status: Status;
}

export interface ProcessorProfile {
  processor: Processor;
  monthlyCostUsd: number;
  oneTimeSetupCostUsd: number;
  color: string;
  description: string;
}

export interface FilterState {
  processors: Processor[];
  productLines: ProductLine[];
  regions: Region[];
  schemes: Scheme[];
  cardTypes: CardType[];
  fxEnabled: Array<'Yes' | 'No'>;
}

export interface WhatIfResult {
  currentProcessor: Processor;
  targetProcessor: Processor;
  currentMonthlyProcessorCostUsd: number;
  targetMonthlyProcessorCostUsd: number;
  oneTimeSetupCostUsd: number;
  monthlySavingUsd: number;
  annualImpactUsd: number;
  breakEvenMonths: number | null;
}
