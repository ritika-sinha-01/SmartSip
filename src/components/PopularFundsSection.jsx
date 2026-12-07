import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, ShieldCheck, Star } from 'lucide-react';
import { formatINR, formatNAV, formatPercent } from '../utils/formatters';
import { DemoBadge } from './DemoBadge';

const RISK_STYLES = {
  Low: 'bg-sky-50 text-sky-800',
  Moderate: 'bg-accent-soft text-accent-dark',
  'Moderately High': 'bg-amber-50 text-amber-800',
  High: 'bg-amber-50 text-amber-800',
  'Very High': 'bg-rose-50 text-rose-800',
};

export default function PopularFundsSection({
  funds,
  searchQuery,
  onStartSipForFund,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(funds.map((f) => f.category)));
    return ['All', ...unique];
  }, [funds]);

  const filteredFunds = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return funds.filter((fund) => {
      const matchesCategory =
        selectedCategory === 'All' || fund.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        fund.name.toLowerCase().includes(normalizedQuery) ||
        fund.category.toLowerCase().includes(normalizedQuery) ||
        fund.amc.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [funds, searchQuery, selectedCategory]);

  return (
    <section aria-label="Popular Mutual Funds" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-navy-950">
              Popular Mutual Funds
            </h2>
            <p className="text-xs text-muted">
              Curated illustrative funds to explore or launch a simulated SIP
            </p>
          </div>
          <DemoBadge label="Illustrative NAV & CAGR" />
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 transition hover:text-accent"
        >
          Explore Funds
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                isSelected
                  ? 'bg-navy-950 text-white shadow-xs'
                  : 'border border-line bg-white text-muted hover:border-navy-900/25 hover:text-navy-900'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredFunds.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white p-8 text-center shadow-[var(--shadow-card)]">
          <p className="text-sm font-medium text-navy-900">
            No demo funds match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-xs text-muted">
            Try clearing the search or switching the category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredFunds.map((fund) => {
            const displayRisk = fund.dashboardRisk || fund.risk;
            const riskBadgeClass = RISK_STYLES[displayRisk] || 'bg-slate-100 text-navy-800';

            return (
              <article
                key={fund.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-150 hover:-translate-y-0.5 hover:border-navy-900/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy-800">
                      {fund.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${riskBadgeClass}`}
                    >
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      {displayRisk}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug text-navy-950">
                    {fund.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{fund.amc}</p>
                  <p className="mt-2 text-xs text-navy-700">{fund.highlight}</p>
                </div>

                <div className="mt-5">
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-line/80 bg-slate-50/70 p-3">
                    <div>
                      <span className="block text-[10px] font-medium text-muted uppercase">
                        3Y CAGR*
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-accent">
                        {formatPercent(fund.cagr3y)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-muted uppercase">
                        5Y CAGR*
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-navy-950">
                        {formatPercent(fund.cagr5y)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-muted uppercase">
                        Demo NAV
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-navy-950">
                        {formatNAV(fund.nav)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span>
                        Min SIP{' '}
                        <strong className="font-semibold text-navy-950">
                          {formatINR(fund.minSip)}
                        </strong>
                      </span>
                      <span aria-hidden="true">•</span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-navy-900">
                        <Star
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        {fund.rating}.0
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartSipForFund(fund)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-accent-dark cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Start SIP
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
