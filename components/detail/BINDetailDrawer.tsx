'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { BINRecord } from '@/types';
import { ConfigCard } from './ConfigCard';
import { FinancialCard } from './FinancialCard';

interface BINDetailDrawerProps {
  bin: BINRecord | null;
  onClose: () => void;
  onWhatIf: (bin: BINRecord) => void;
}

export function BINDetailDrawer({ bin, onClose, onWhatIf }: BINDetailDrawerProps) {
  return (
    <AnimatePresence>
      {bin && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 220 }} className="fixed right-0 top-0 z-50 h-full w-full max-w-[520px] overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-nium-blue">{bin.id}</p>
                <h2 className="text-4xl font-black text-nium-black">{bin.range}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[bin.scheme, bin.processor, bin.status].map((item) => <span key={item} className="rounded-full bg-nium-light-gray px-3 py-1 text-xs font-black text-nium-mid-gray">{item}</span>)}
                </div>
              </div>
              <button onClick={onClose} className="rounded-full bg-nium-light-gray p-2 hover:bg-nium-blue/20"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <FinancialCard bin={bin} />
              <ConfigCard bin={bin} />
              <button onClick={() => onWhatIf(bin)} className="w-full rounded-2xl bg-nium-black px-5 py-4 font-black text-white hover:bg-nium-blue">Run What-If Migration →</button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
