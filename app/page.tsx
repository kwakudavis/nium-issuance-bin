'use client';

import { useMemo, useState } from 'react';
import { ProductLineBar } from '@/components/charts/ProductLineBar';
import { ProcessorDonut } from '@/components/charts/ProcessorDonut';
import { RegionalVolume } from '@/components/charts/RegionalVolume';
import { BINDetailDrawer } from '@/components/detail/BINDetailDrawer';
import { FilterBar } from '@/components/filters/FilterBar';
import { KPIStrip } from '@/components/kpi/KPIStrip';
import { Header } from '@/components/layout/Header';
import { BINTable } from '@/components/table/BINTable';
import { WhatIfModal } from '@/components/whatif/WhatIfModal';
import { bins as allBins } from '@/data/bins';
import type { BINRecord, FilterState } from '@/types';

const emptyFilters: FilterState = {
  processors: [],
  productLines: [],
  regions: [],
  schemes: [],
  cardTypes: [],
  fxEnabled: [],
};

const containsOrEmpty = <T,>(values: T[], value: T) => values.length === 0 || values.includes(value);

export default function Home() {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [selectedBin, setSelectedBin] = useState<BINRecord | null>(null);
  const [whatIfBin, setWhatIfBin] = useState<BINRecord | null>(null);

  const filteredBins = useMemo(() => allBins.filter((bin) => (
    containsOrEmpty(filters.processors, bin.processor)
    && containsOrEmpty(filters.productLines, bin.productLine)
    && containsOrEmpty(filters.regions, bin.region)
    && containsOrEmpty(filters.schemes, bin.scheme)
    && containsOrEmpty(filters.cardTypes, bin.cardType)
    && containsOrEmpty(filters.fxEnabled, bin.fxEnabled ? 'Yes' : 'No')
  )), [filters]);

  const openWhatIf = (bin: BINRecord) => {
    setSelectedBin(null);
    setWhatIfBin(bin);
  };

  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <section className="rounded-[2rem] bg-nium-black p-8 text-white shadow-card">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-nium-blue">Static CSV · Real financials</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">One control room for Nium BIN economics.</h2>
            <p className="mt-4 text-lg text-white/70">Explore processor concentration, product-line volume, scheme fees, interchange assumptions, and migration scenarios across 10 BIN programs.</p>
          </div>
        </section>
        <KPIStrip bins={filteredBins} />
        <section className="grid gap-6 xl:grid-cols-3"><ProcessorDonut bins={filteredBins} /><ProductLineBar bins={filteredBins} /><RegionalVolume bins={filteredBins} /></section>
        <FilterBar filters={filters} onChange={setFilters} />
        <BINTable bins={filteredBins} onSelect={setSelectedBin} onWhatIf={openWhatIf} />
      </main>
      <BINDetailDrawer bin={selectedBin} onClose={() => setSelectedBin(null)} onWhatIf={openWhatIf} />
      <WhatIfModal bin={whatIfBin} onClose={() => setWhatIfBin(null)} />
    </>
  );
}
