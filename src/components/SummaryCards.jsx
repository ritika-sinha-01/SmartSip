import { ArrowUpRight, CalendarClock, IndianRupee, TrendingUp, Wallet } from 'lucide-react';
import { formatINR, formatPercent } from '../utils/formatters';
import { DemoBadge } from './DemoBadge';

export default function SummaryCards({ summary }) {
  const { totalInvested, currentValue, totalGain, returnPct, monthlyCommitment, activeCount } =
    summary;

  const cards = [
    {
      id: 'invested',
      label: 'Total Invested',
      value: formatINR(totalInvested),
      subtext: 'Across active & paused SIPs',
      icon: Wallet,
      accent: 'navy',
    },
    {
      id: 'current',
      label: 'Current Portfolio Value',
      value: formatINR(currentValue),
      subtext: 'Simulated market valuation',
      icon: TrendingUp,
      accent: 'emerald',
    },
    {
      id: 'returns',
      label: 'Overall Returns',
      value: totalGain >= 0 ? `+${formatINR(totalGain)}` : formatINR(totalGain),
      badge: formatPercent(returnPct),
      subtext: 'Illustrative unrealized gain',
      icon: ArrowUpRight,
      accent: 'emerald',
    },
    {
      id: 'monthly',
      label: 'Monthly SIP Commitment',
      value: formatINR(monthlyCommitment),
      subtext: `${activeCount} active SIP${activeCount === 1 ? '' : 's'} scheduled`,
      icon: CalendarClock,
      accent: 'navy',
    },
  ];

  return (
    <section aria-label="Investment summary">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-navy-950">
            Portfolio Overview
          </h2>
          <p className="text-xs text-muted">
            Consolidated summary of your simulated SmartSIP holdings
          </p>
        </div>
        <DemoBadge label="All figures are demo data" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          const isEmerald = card.accent === 'emerald';

          return (
            <article
              key={card.id}
              className="group rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-150 hover:border-navy-900/20"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-medium tracking-wide text-muted uppercase">
                  {card.label}
                </span>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isEmerald
                      ? 'bg-accent-soft text-accent'
                      : 'bg-navy-950/5 text-navy-900'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-2">
                <p
                  className={`text-2xl font-bold tracking-tight ${
                    card.id === 'returns' ? 'text-accent' : 'text-navy-950'
                  }`}
                >
                  {card.value}
                </p>
                {card.badge && (
                  <span className="inline-flex items-center rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-dark">
                    {card.badge}
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2">
                <p className="text-xs text-muted">{card.subtext}</p>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-muted/80">
                  <IndianRupee className="h-2.5 w-2.5" aria-hidden="true" />
                  Demo
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
