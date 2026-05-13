'use client';

import { ArrowUpDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getMonthlyInterchangeRevenue, getNetMonthlyRevenue } from '@/lib/calculations';
import { formatEur, formatNumber, formatPercent } from '@/lib/formatters';
import type { BINRecord } from '@/types';

interface BINTableProps {
  bins: BINRecord[];
  onSelect: (bin: BINRecord) => void;
  onWhatIf: (bin: BINRecord) => void;
}

type SortKey = 'id' | 'monthlyVolumeEur' | 'activeCards' | 'declineRatePct' | 'netRevenue';

const badgeClass = (value: string) => {
  if (value === 'Visa') return 'bg-visa text-white';
  if (value === 'Mastercard') return 'bg-mc text-white';
  if (value === 'Thredd') return 'bg-thredd text-white';
  if (value === 'FIS') return 'bg-fis text-white';
  return 'bg-nium-light-gray text-nium-mid-gray';
};

export function BINTable({ bins, onSelect, onWhatIf }: BINTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('monthlyVolumeEur');
  const [ascending, setAscending] = useState(false);
  const sortedBins = useMemo(() => [...bins].sort((a, b) => {
    const getValue = (bin: BINRecord) => sortKey === 'netRevenue' ? getNetMonthlyRevenue(bin) : bin[sortKey];
    const left = getValue(a);
    const right = getValue(b);
    return (left > right ? 1 : -1) * (ascending ? 1 : -1);
  }), [ascending, bins, sortKey]);

  const requestSort = (key: SortKey) => {
    setAscending(key === sortKey ? !ascending : false);
    setSortKey(key);
  };

  return (
    <section className="overflow-hidden rounded-3xl bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-nium-light-gray px-6 py-5">
        <div>
          <h2 className="text-xl font-black">BIN portfolio</h2>
          <p className="text-sm text-nium-gray">Click any row for a full detail drawer.</p>
        </div>
        <span className="rounded-full bg-nium-blue/10 px-3 py-1 text-sm font-bold text-nium-blue">{bins.length} shown</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-nium-light-gray/70 text-xs uppercase tracking-wide text-nium-mid-gray">
            <tr>
              {[['BIN', 'id'], ['Volume', 'monthlyVolumeEur'], ['Cards', 'activeCards'], ['Declines', 'declineRatePct'], ['Net Rev.', 'netRevenue']].map(([label, key]) => (
                <th key={key} className="px-4 py-3"><button onClick={() => requestSort(key as SortKey)} className="flex items-center gap-1 font-black">{label}<ArrowUpDown size={13} /></button></th>
              ))}
              <th className="px-4 py-3">Product</th><th className="px-4 py-3">Processor</th><th className="px-4 py-3">Scheme</th><th className="px-4 py-3">Region</th><th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-nium-light-gray">
            {sortedBins.map((bin) => (
              <tr key={bin.id} onClick={() => onSelect(bin)} className="cursor-pointer hover:bg-nium-blue/5">
                <td className="px-4 py-4"><div className="font-black">{bin.id}</div><div className="text-nium-gray">{bin.range}</div></td>
                <td className="px-4 py-4 font-semibold">{formatEur(bin.monthlyVolumeEur)}</td>
                <td className="px-4 py-4">{formatNumber(bin.activeCards)}</td>
                <td className="px-4 py-4">{formatPercent(bin.declineRatePct)}</td>
                <td className="px-4 py-4 font-semibold">{formatEur(getNetMonthlyRevenue(bin))}<div className="text-xs text-nium-gray">IC {formatEur(getMonthlyInterchangeRevenue(bin))}</div></td>
                <td className="px-4 py-4">{bin.productLine}</td>
                <td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${badgeClass(bin.processor)}`}>{bin.processor}</span></td>
                <td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${badgeClass(bin.scheme)}`}>{bin.scheme}</span></td>
                <td className="px-4 py-4">{bin.region}</td>
                <td className="px-4 py-4"><button onClick={(event) => { event.stopPropagation(); onWhatIf(bin); }} className="rounded-full bg-nium-black px-3 py-1.5 text-xs font-bold text-white hover:bg-nium-blue">What-if</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
