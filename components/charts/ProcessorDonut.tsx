'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatEur } from '@/lib/formatters';
import type { BINRecord } from '@/types';

const COLORS = { Thredd: '#24BAD6', FIS: '#F59E0B' } as const;

export function ProcessorDonut({ bins }: { bins: BINRecord[] }) {
  const data = ['Thredd', 'FIS'].map((processor) => ({
    name: processor,
    value: bins.filter((bin) => bin.processor === processor).length,
    volume: bins.filter((bin) => bin.processor === processor).reduce((sum, bin) => sum + bin.monthlyVolumeEur, 0),
  }));

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold">Processor mix</h2>
      <p className="text-sm text-nium-gray">BIN count with monthly volume context</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={62} outerRadius={92} paddingAngle={4} dataKey="value">
              {data.map((entry) => <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />)}
            </Pie>
            <Tooltip formatter={(value, name, item) => [`${value} BINs · ${formatEur(item.payload.volume)}`, name]} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-4 text-sm">
        {data.map((item) => <span key={item.name} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: COLORS[item.name as keyof typeof COLORS] }} />{item.name}</span>)}
      </div>
    </div>
  );
}
