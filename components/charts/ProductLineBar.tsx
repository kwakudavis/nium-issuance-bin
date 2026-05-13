'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatEur } from '@/lib/formatters';
import type { BINRecord, ProductLine } from '@/types';

const productLines: ProductLine[] = ['Travel', 'Payroll', 'B2B Spend', 'Expense Management', 'Agentic/AI Spend'];

export function ProductLineBar({ bins }: { bins: BINRecord[] }) {
  const data = productLines.map((line) => ({
    name: line.replace('Expense Management', 'Expense Mgmt'),
    volume: bins.filter((bin) => bin.productLine === line).reduce((sum, bin) => sum + bin.monthlyVolumeEur, 0),
  }));

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold">Product line volume</h2>
      <p className="text-sm text-nium-gray">Monthly processed volume by segment</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: 0, right: 8, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" angle={-18} textAnchor="end" interval={0} height={58} tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={(value) => formatEur(Number(value))} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(value) => formatEur(Number(value))} />
            <Bar dataKey="volume" fill="#24BAD6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
