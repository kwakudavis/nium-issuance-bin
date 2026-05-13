'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}

export function KPICard({ label, value, helper, icon: Icon }: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-white bg-white/90 p-5 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-nium-mid-gray">{label}</span>
        <span className="rounded-2xl bg-nium-blue/10 p-2 text-nium-blue"><Icon size={18} /></span>
      </div>
      <div className="text-2xl font-black text-nium-black">{value}</div>
      <p className="mt-2 text-xs text-nium-gray">{helper}</p>
    </motion.div>
  );
}
