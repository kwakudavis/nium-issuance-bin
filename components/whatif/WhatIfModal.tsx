'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getWhatIfMigration } from '@/lib/calculations';
import type { BINRecord, Processor } from '@/types';
import { MigrationComparison } from './MigrationComparison';

interface WhatIfModalProps {
  bin: BINRecord | null;
  onClose: () => void;
}

export function WhatIfModal({ bin, onClose }: WhatIfModalProps) {
  const [targetProcessor, setTargetProcessor] = useState<Processor>('Thredd');
  const effectiveTarget = bin?.processor === targetProcessor ? (targetProcessor === 'Thredd' ? 'FIS' : 'Thredd') : targetProcessor;
  const result = useMemo(() => bin ? getWhatIfMigration(bin, effectiveTarget) : null, [bin, effectiveTarget]);

  return (
    <AnimatePresence>
      {bin && result && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.96, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 20 }} className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div><p className="text-sm font-black uppercase tracking-[0.2em] text-nium-blue">Migration scenario</p><h2 className="text-3xl font-black">{bin.id} · {bin.range}</h2></div>
              <button onClick={onClose} className="rounded-full bg-nium-light-gray p-2 hover:bg-nium-blue/20"><X size={20} /></button>
            </div>
            <div className="mb-5 flex flex-wrap gap-3">
              {(['Thredd', 'FIS'] as Processor[]).map((processor) => (
                <button key={processor} disabled={processor === bin.processor} onClick={() => setTargetProcessor(processor)} className={`rounded-full px-4 py-2 font-black ${effectiveTarget === processor ? 'bg-nium-black text-white' : 'bg-nium-light-gray text-nium-mid-gray'} disabled:cursor-not-allowed disabled:opacity-40`}>
                  {processor}{processor === bin.processor ? ' (current)' : ''}
                </button>
              ))}
            </div>
            <MigrationComparison bin={bin} result={result} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
