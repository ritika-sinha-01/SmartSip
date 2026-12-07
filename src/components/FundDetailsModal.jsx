import { useEffect } from 'react';
import {
  AlertTriangle,
  Clock,
  Info,
  Percent,
  Plus,
  ShieldCheck,
  Target,
  Wallet,
  X,
} from 'lucide-react';
import { formatINR, formatNAV, formatPercent } from '../utils/formatters';
import { DemoBadge } from './DemoBadge';

const RISK_EXPLANATIONS = {
  Low: 'Lower ups and downs; designed mainly for short-term stability.',
  Moderate: 'Balanced movement; aims to moderate sharp market swings.',
  High: 'Equity-focused; expect noticeable short-term ups and downs.',
  'Very High': 'Higher volatility; best suited for patient 7+ year SIPs.',
};

const RISK_BADGE_CLASSES = {
  Low: 'bg-sky-50 text-sky-800',
  Moderate: 'bg-accent-soft text-accent-dark',
  High: 'bg-amber-50 text-amber-800',
  'Very High': 'bg-rose-50 text-rose-800',
};

export default function FundDetailsModal({ fund, isOpen, onClose, onStartSip }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !fund) {
    return null;
  }

  const displayCategory = fund.exploreCategory || fund.category;
  const riskBadgeClass = RISK_BADGE_CLASSES[fund.risk] || 'bg-slate-100 text-navy-800';
  const riskExplanation =
    RISK_EXPLANATIONS[fund.risk] || 'Returns fluctuate with market conditions.';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fund-details-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-navy-800">
                {displayCategory}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${riskBadgeClass}`}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {fund.risk} Risk
              </span>
              <DemoBadge label="Illustrative Demo Fund" />
            </div>

            <h2
              id="fund-details-modal-title"
              className="text-xl font-bold tracking-tight text-navy-950"
            >
              {fund.name}
            </h2>
            <p className="text-xs font-medium text-muted">
              {fund.amc} • Demo NAV: <strong className="text-navy-950">{formatNAV(fund.nav)}</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fund details"
            className="rounded-lg p-1.5 text-muted transition hover:bg-slate-100 hover:text-navy-950 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-5">
          {/* Fund Overview */}
          <div className="rounded-2xl border border-line bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-900 uppercase">
              <Info className="h-4 w-4 text-accent" aria-hidden="true" />
              Fund Overview
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy-950">{fund.overview}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{fund.beginnerSummary}</p>
          </div>

          {/* Investment Objective */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-900 uppercase">
              <Target className="h-4 w-4 text-navy-800" aria-hidden="true" />
              Investment Objective
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{fund.objective}</p>
          </div>

          {/* Key Facts Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-white p-3.5">
              <span className="text-[11px] font-medium text-muted uppercase">Category</span>
              <p className="mt-0.5 text-sm font-semibold text-navy-950">{displayCategory}</p>
            </div>

            <div className="rounded-xl border border-line bg-white p-3.5">
              <span className="text-[11px] font-medium text-muted uppercase">Risk Level</span>
              <p className="mt-0.5 text-sm font-semibold text-navy-950">{fund.risk}</p>
              <p className="mt-0.5 text-[11px] text-muted">{riskExplanation}</p>
            </div>

            <div className="rounded-xl border border-line bg-white p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted uppercase">
                <Percent className="h-3.5 w-3.5" aria-hidden="true" />
                Expense Ratio (Illustrative)
              </div>
              <p className="mt-0.5 text-sm font-semibold text-navy-950">{fund.expenseRatio}</p>
              <p className="mt-0.5 text-[11px] text-muted">
                Estimated annual management fee (demo).
              </p>
            </div>

            <div className="rounded-xl border border-line bg-white p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted uppercase">
                <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                Minimum SIP Amount
              </div>
              <p className="mt-0.5 text-sm font-semibold text-navy-950">
                {formatINR(fund.minSip)} / month
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Suggested horizon: {fund.idealHorizon}
              </p>
            </div>
          </div>

          {/* Illustrative Historical Returns */}
          <div className="rounded-2xl border border-line bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-wide text-navy-900 uppercase">
                Historical Return Information (Illustrative Demo Data)
              </h3>
              <span className="text-[11px] font-medium text-muted">Not guaranteed</span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3 rounded-xl bg-slate-50/80 p-3.5">
              <div>
                <span className="block text-[11px] font-medium text-muted uppercase">
                  1Y Return*
                </span>
                <span className="mt-0.5 block text-base font-bold text-navy-950">
                  {formatPercent(fund.cagr1y)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-muted uppercase">
                  3Y CAGR*
                </span>
                <span className="mt-0.5 block text-base font-bold text-accent">
                  {formatPercent(fund.cagr3y)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-muted uppercase">
                  5Y CAGR*
                </span>
                <span className="mt-0.5 block text-base font-bold text-navy-950">
                  {formatPercent(fund.cagr5y)}
                </span>
              </div>
            </div>
          </div>

          {/* Important Risk Disclaimer */}
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Important Risk Disclaimer:</strong> Mutual fund investments are subject to
              market risks. All fund figures, NAVs, expense ratios, and historical returns shown
              here are illustrative demo data only and are never guaranteed. No real financial
              transactions occur on SmartSIP.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-line px-6 py-4 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartSip(fund);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Start SIP
          </button>
        </div>
      </div>
    </div>
  );
}
