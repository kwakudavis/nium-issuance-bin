'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatEur } from '@/lib/formatters';
import type { BINRecord, Region } from '@/types';

const regions: Region[] = ['EEA', 'UK', 'APAC', 'US', 'Global'];

export function RegionalVolume({ bins }: { bins: BINRecord[] }) {
  const data = regions.map((region) => ({
    region,
    volume: bins.filter((bin) => bin.region === region).reduce((sum, bin) => sum + bin.monthlyVolumeEur, 0),
  }));

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold">Regional volume</h2>
      <p className="text-sm text-nium-gray">Where monthly volume is concentrated</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 0, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" tickFormatter={(value) => formatEur(Number(value))} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="region" tick={{ fontSize: 12 }} width={56} />
            <Tooltip formatter={(value) => formatEur(Number(value))} />
            <Bar dataKey="volume" fill="#111827" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
