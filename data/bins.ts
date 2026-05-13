import type { BINRecord } from '@/types';

export const bins: BINRecord[] = [
  {
    id: 'BIN-001',
    range: '453821',
    productLine: 'Travel',
    processor: 'Thredd',
    region: 'EEA',
    scheme: 'Visa',
    cardType: 'Prepaid',
    launchDate: '2019-03-15',
    activeCards: 142500,
    monthlyVolumeEur: 18420000,
    monthlySchemeFeesEur: 42180,
    avgTransactionEur: 87.5,
    declineRatePct: 4.2,
    chargebackRateBps: 18,
    fxEnabled: true,
    virtualOnly: true,
    notes: 'Original travel BIN; OTA partners',
    status: 'Live',
  },
  {
    id: 'BIN-002', range: '453822', productLine: 'Travel', processor: 'Thredd', region: 'UK', scheme: 'Visa', cardType: 'Prepaid', launchDate: '2020-06-01', activeCards: 89300, monthlyVolumeEur: 11250000, monthlySchemeFeesEur: 26800, avgTransactionEur: 92.3, declineRatePct: 5.1, chargebackRateBps: 24, fxEnabled: true, virtualOnly: true, notes: 'Post-Brexit UK split', status: 'Live',
  },
  {
    id: 'BIN-003', range: '471104', productLine: 'Travel', processor: 'FIS', region: 'APAC', scheme: 'Visa', cardType: 'Prepaid', launchDate: '2021-02-10', activeCards: 67800, monthlyVolumeEur: 8940000, monthlySchemeFeesEur: 23100, avgTransactionEur: 108.2, declineRatePct: 6.8, chargebackRateBps: 31, fxEnabled: true, virtualOnly: true, notes: 'Highest FX margin; aggregator-heavy', status: 'Live',
  },
  {
    id: 'BIN-004', range: '485592', productLine: 'Payroll', processor: 'Thredd', region: 'EEA', scheme: 'Visa', cardType: 'Debit', launchDate: '2022-09-20', activeCards: 38400, monthlyVolumeEur: 14600000, monthlySchemeFeesEur: 18920, avgTransactionEur: 154.8, declineRatePct: 2.1, chargebackRateBps: 8, fxEnabled: false, virtualOnly: false, notes: 'EOR partner program; physical + virtual', status: 'Live',
  },
  {
    id: 'BIN-005', range: '485593', productLine: 'Payroll', processor: 'Thredd', region: 'UK', scheme: 'Visa', cardType: 'Debit', launchDate: '2023-01-15', activeCards: 21900, monthlyVolumeEur: 7820000, monthlySchemeFeesEur: 9840, avgTransactionEur: 142.1, declineRatePct: 2.4, chargebackRateBps: 11, fxEnabled: false, virtualOnly: false, notes: 'Smaller but growing 18% MoM', status: 'Live',
  },
  {
    id: 'BIN-006', range: '492014', productLine: 'B2B Spend', processor: 'FIS', region: 'EEA', scheme: 'Visa', cardType: 'Credit', launchDate: '2022-04-05', activeCards: 12800, monthlyVolumeEur: 22300000, monthlySchemeFeesEur: 52400, avgTransactionEur: 1742, declineRatePct: 1.8, chargebackRateBps: 6, fxEnabled: true, virtualOnly: true, notes: 'Virtual cards for AP automation; highest avg ticket', status: 'Live',
  },
  {
    id: 'BIN-007', range: '492015', productLine: 'B2B Spend', processor: 'FIS', region: 'US', scheme: 'Visa', cardType: 'Credit', launchDate: '2023-08-12', activeCards: 8200, monthlyVolumeEur: 9870000, monthlySchemeFeesEur: 34200, avgTransactionEur: 1203, declineRatePct: 2, chargebackRateBps: 9, fxEnabled: true, virtualOnly: true, notes: 'Newest BIN; US expansion pilot', status: 'Live',
  },
  {
    id: 'BIN-008', range: '538277', productLine: 'Expense Management', processor: 'Thredd', region: 'EEA', scheme: 'Mastercard', cardType: 'Debit', launchDate: '2021-11-30', activeCards: 45600, monthlyVolumeEur: 16780000, monthlySchemeFeesEur: 21500, avgTransactionEur: 386.4, declineRatePct: 3.2, chargebackRateBps: 13, fxEnabled: true, virtualOnly: false, notes: 'Mastercard for partners requiring scheme diversity', status: 'Live',
  },
  {
    id: 'BIN-009', range: '538278', productLine: 'Expense Management', processor: 'Thredd', region: 'UK', scheme: 'Mastercard', cardType: 'Debit', launchDate: '2022-07-18', activeCards: 28100, monthlyVolumeEur: 9230000, monthlySchemeFeesEur: 12600, avgTransactionEur: 732, declineRatePct: 3.5, chargebackRateBps: 15, fxEnabled: true, virtualOnly: false, notes: 'Strong SMB traction', status: 'Live',
  },
  {
    id: 'BIN-010', range: '471105', productLine: 'Agentic/AI Spend', processor: 'FIS', region: 'Global', scheme: 'Visa', cardType: 'Credit', launchDate: '2024-11-04', activeCards: 4200, monthlyVolumeEur: 3120000, monthlySchemeFeesEur: 11800, avgTransactionEur: 742, declineRatePct: 1.2, chargebackRateBps: 4, fxEnabled: true, virtualOnly: true, notes: 'Pilot BIN for AI agent transactions; controlled rollout', status: 'In Progress',
  },
];
