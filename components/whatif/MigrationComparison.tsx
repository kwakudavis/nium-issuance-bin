import { getMonthlyInterchangeRevenue } from '@/lib/calculations';
import { formatEur, formatUsd } from '@/lib/formatters';
import type { BINRecord, WhatIfResult } from '@/types';

export function MigrationComparison({ bin, result }: { bin: BINRecord; result: WhatIfResult }) {
  const deltaClass = result.monthlySavingUsd >= 0 ? 'text-status-live' : 'text-status-terminated';
  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-3xl bg-nium-light-gray p-4 text-sm md:grid-cols-3">
        <Metric label="Current processor" value={result.currentProcessor} />
        <Metric label="Target processor" value={result.targetProcessor} />
        <Metric label="Annual impact" value={formatUsd(result.annualImpactUsd)} strong />
      </div>
      <div className="overflow-hidden rounded-3xl border border-nium-light-gray">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-nium-light-gray text-xs uppercase tracking-wide text-nium-gray"><tr><th className="px-4 py-3">Metric</th><th className="px-4 py-3">Before</th><th className="px-4 py-3">After</th><th className="px-4 py-3">Delta</th></tr></thead>
          <tbody className="divide-y divide-nium-light-gray">
            <tr><td className="px-4 py-3">Monthly processor cost</td><td className="px-4 py-3">{formatUsd(result.currentMonthlyProcessorCostUsd)}</td><td className="px-4 py-3">{formatUsd(result.targetMonthlyProcessorCostUsd)}</td><td className={`px-4 py-3 font-black ${deltaClass}`}>{formatUsd(result.monthlySavingUsd)} saved</td></tr>
            <tr><td className="px-4 py-3">One-time setup cost</td><td className="px-4 py-3">—</td><td className="px-4 py-3">{formatUsd(result.oneTimeSetupCostUsd)}</td><td className="px-4 py-3 text-status-terminated">-{formatUsd(result.oneTimeSetupCostUsd)}</td></tr>
            <tr><td className="px-4 py-3">Interchange revenue</td><td className="px-4 py-3">{formatEur(getMonthlyInterchangeRevenue(bin), false)}</td><td className="px-4 py-3">No change</td><td className="px-4 py-3">€0</td></tr>
            <tr><td className="px-4 py-3">Scheme fees</td><td className="px-4 py-3">{formatEur(bin.monthlySchemeFeesEur, false)}</td><td className="px-4 py-3">No change</td><td className="px-4 py-3">€0</td></tr>
            <tr><td className="px-4 py-3">Break-even</td><td className="px-4 py-3">—</td><td className="px-4 py-3">{result.breakEvenMonths ? `${result.breakEvenMonths.toFixed(1)} months` : 'No payback'}</td><td className="px-4 py-3">{result.breakEvenMonths && result.breakEvenMonths < 1 ? '🟢 < 1 month' : 'Review'}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Metric({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <div><p className="text-xs font-bold uppercase tracking-wide text-nium-gray">{label}</p><p className={`mt-1 ${strong ? 'text-2xl font-black text-nium-blue' : 'font-black'}`}>{value}</p></div>;
}
