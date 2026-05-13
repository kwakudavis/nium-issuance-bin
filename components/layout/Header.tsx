import { Clock3 } from 'lucide-react';

export function Header() {
  const generatedAt = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date());

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-28 items-center justify-center rounded-full bg-nium-black text-xl font-black tracking-tight text-white">
            nium
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-nium-blue">Issuance analytics</p>
            <h1 className="text-2xl font-bold text-nium-black">BIN Portfolio Explorer</h1>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full bg-nium-light-gray px-4 py-2 text-sm text-nium-mid-gray md:flex">
          <Clock3 size={16} /> Last updated {generatedAt} UTC
        </div>
      </div>
    </header>
  );
}
