import { formatDate, formatEur, formatNumber, formatPercent } from '@/lib/formatters';
import type { BINRecord } from '@/types';
import { InfoCard } from './FinancialCard';

export function ConfigCard({ bin }: { bin: BINRecord }) {
  return (
    <div className="space-y-4">
      <InfoCard title="Performance" rows={[
        ['Active cards', formatNumber(bin.activeCards, false)],
        ['Avg. transaction', formatEur(bin.avgTransactionEur, false)],
        ['Decline rate', formatPercent(bin.declineRatePct)],
        ['Chargeback rate', `${bin.chargebackRateBps} bps`],
      ]} />
      <InfoCard title="Configuration" rows={[
        ['Card type', bin.cardType],
        ['Virtual only', bin.virtualOnly ? 'Yes' : 'No'],
        ['FX enabled', bin.fxEnabled ? 'Yes' : 'No'],
        ['Region', bin.region],
        ['Launch date', formatDate(bin.launchDate)],
      ]} />
      <div className="rounded-3xl bg-nium-light-gray p-5 text-sm text-nium-mid-gray"><strong>Notes:</strong> {bin.notes}</div>
    </div>
  );
}
