import { BadgeEuro, Banknote, CreditCard, Percent, ReceiptText, WalletCards } from 'lucide-react';
import { getPortfolioSummary } from '@/lib/calculations';
import { formatEur, formatNumber, formatPercent } from '@/lib/formatters';
import type { BINRecord } from '@/types';
import { KPICard } from './KPICard';

export function KPIStrip({ bins }: { bins: BINRecord[] }) {
  const summary = getPortfolioSummary(bins);
  const items = [
    { label: 'Total BINs', value: formatNumber(summary.totalBins, false), helper: 'Across active portfolio', icon: CreditCard },
    { label: 'Monthly volume', value: formatEur(summary.totalVolume), helper: 'All volumes normalised to EUR', icon: Banknote },
    { label: 'Scheme fees', value: formatEur(summary.totalSchemeFees), helper: 'Monthly explicit fee basis', icon: ReceiptText },
    { label: 'Interchange revenue', value: formatEur(summary.totalInterchange), helper: 'Estimated from product mix', icon: BadgeEuro },
    { label: 'Active cards', value: formatNumber(summary.totalActiveCards), helper: 'Cards live across programs', icon: WalletCards },
    { label: 'Weighted declines', value: formatPercent(summary.weightedDeclineRate), helper: 'Weighted by monthly volume', icon: Percent },
  ];

  return <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">{items.map((item) => <KPICard key={item.label} {...item} />)}</section>;
}
