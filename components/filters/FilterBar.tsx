'use client';

import type { CardType, FilterState, Processor, ProductLine, Region, Scheme } from '@/types';

const options = {
  processors: ['Thredd', 'FIS'] as Processor[],
  productLines: ['Travel', 'Payroll', 'B2B Spend', 'Expense Management', 'Agentic/AI Spend'] as ProductLine[],
  regions: ['EEA', 'UK', 'APAC', 'US', 'Global'] as Region[],
  schemes: ['Visa', 'Mastercard'] as Scheme[],
  cardTypes: ['Prepaid', 'Debit', 'Credit'] as CardType[],
  fxEnabled: ['Yes', 'No'] as Array<'Yes' | 'No'>,
};

const labels: Record<keyof FilterState, string> = {
  processors: 'Processor',
  productLines: 'Product line',
  regions: 'Region',
  schemes: 'Scheme',
  cardTypes: 'Card type',
  fxEnabled: 'FX',
};

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const toggle = <K extends keyof FilterState>(key: K, value: FilterState[K][number]) => {
    const values = filters[key] as unknown[];
    onChange({
      ...filters,
      [key]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value],
    });
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold">Explore the portfolio</h2>
          <p className="text-sm text-nium-gray">Combine chips across processor, product, region, scheme, card type, and FX capability.</p>
        </div>
        <button onClick={() => onChange({ processors: [], productLines: [], regions: [], schemes: [], cardTypes: [], fxEnabled: [] })} className="rounded-full border border-nium-light-gray px-4 py-2 text-sm font-semibold hover:bg-nium-light-gray">
          Clear filters
        </button>
      </div>
      <div className="space-y-3">
        {(Object.keys(options) as Array<keyof FilterState>).map((key) => (
          <div key={key} className="flex flex-wrap items-center gap-2">
            <span className="w-24 text-xs font-bold uppercase tracking-wide text-nium-gray">{labels[key]}</span>
            {options[key].map((value) => {
              const active = (filters[key] as unknown[]).includes(value);
              return (
                <button key={value} onClick={() => toggle(key, value)} className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${active ? 'bg-nium-black text-white' : 'bg-nium-light-gray text-nium-mid-gray hover:bg-nium-blue/15 hover:text-nium-black'}`}>
                  {value}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
