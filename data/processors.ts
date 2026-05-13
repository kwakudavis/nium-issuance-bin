import type { ProcessorProfile } from '@/types';

export const processors: ProcessorProfile[] = [
  {
    processor: 'Thredd',
    monthlyCostUsd: 70000,
    oneTimeSetupCostUsd: 4700,
    color: '#24BAD6',
    description: 'Lower fixed platform cost with strong virtual-card coverage.',
  },
  {
    processor: 'FIS',
    monthlyCostUsd: 120000,
    oneTimeSetupCostUsd: 8500,
    color: '#F59E0B',
    description: 'Higher fixed platform cost with broad regional reach.',
  },
];
