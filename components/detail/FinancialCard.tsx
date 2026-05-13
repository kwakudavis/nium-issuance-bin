import { getInterchangeRate, getMonthlyInterchangeRevenue, getNetMonthlyRevenue, getProcessorAllocatedCost } from '@/lib/calculations';
import { formatEur, formatPercent, formatUsd } from '@/lib/formatters';
import type { BINRecord } from '@/types';

export function FinancialCard({ bin }: { bin: BINRecord }) {
  const rows = [
    ['Monthly volume', formatEur(bin.monthlyVolumeEur, false)],
    ['Scheme fees', formatEur(bin.monthlySchemeFeesEur, false)],
    ['Interchange rate', formatPercent(getInterchangeRate(bin) * 100)],
    ['Monthly interchange', formatEur(getMonthlyInterchangeRevenue(bin), false)],
    ['Allocated processor cost', formatUsd(getProcessorAllocatedCost(bin.processor))],
    ['Net monthly revenue', formatEur(getNetMonthlyRevenue(bin), false)],
  ];

  return <InfoCard title="Financial breakdown" rows={rows} />;
}

export function InfoCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="rounded-3xl border border-nium-light-gray bg-white p-5">
      <h3 className="mb-3 font-black">{title}</h3>
      <div className="space-y-3">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-4 text-sm">
            <span className="text-nium-gray">{label}</span>
            <span className="text-right font-bold text-nium-black">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
