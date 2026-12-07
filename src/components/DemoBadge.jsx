import { Info } from 'lucide-react';
import { DEMO_BANNER_TEXT } from '../data/mockDashboard';

export function DemoBadge({ label = 'Demo Data' }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-navy-900/10 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {label}
    </span>
  );
}

export function DemoNoticeBanner() {
  return (
    <div
      role="status"
      className="flex items-start gap-2.5 rounded-xl border border-line bg-slate-50/80 px-3.5 py-2.5 text-xs text-muted"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-semibold text-navy-900">Illustrative Demo Mode:</span>{' '}
        {DEMO_BANNER_TEXT}
      </p>
    </div>
  );
}
