import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  Eye,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { DemoBadge, DemoNoticeBanner } from '../components/DemoBadge';
import FundDetailsModal from '../components/FundDetailsModal';
import {
  EXPLORE_CATEGORIES,
  EXPLORE_RISK_LEVELS,
  EXPLORE_SORT_OPTIONS,
} from '../data/mockDashboard';
import { formatINR, formatPercent } from '../utils/formatters';

const RISK_STYLES = {
  Low: 'bg-sky-50 text-sky-800',
  Moderate: 'bg-accent-soft text-accent-dark',
  High: 'bg-amber-50 text-amber-800',
  'Very High': 'bg-rose-50 text-rose-800',
};

export default function ExploreFundsPage({ funds, onOpenStartSip }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRisk, setSelectedRisk] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');
  const [isLoading, setIsLoading] = useState(true);
  const [detailsFund, setDetailsFund] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 220);
    return () => window.clearTimeout(timer);
  }, []);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedRisk !== 'All' ||
    sortBy !== 'popularity';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedRisk('All');
    setSortBy('popularity');
  };

  const filteredAndSortedFunds = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = funds.filter((fund) => {
      const displayCategory = fund.exploreCategory || fund.category;
      const matchesSearch =
        !query ||
        fund.name.toLowerCase().includes(query) ||
        fund.amc.toLowerCase().includes(query) ||
        displayCategory.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' || displayCategory === selectedCategory;

      const matchesRisk = selectedRisk === 'All' || fund.risk === selectedRisk;

      return matchesSearch && matchesCategory && matchesRisk;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'cagr3y':
          return b.cagr3y - a.cagr3y;
        case 'cagr5y':
          return b.cagr5y - a.cagr5y;
        case 'minSip':
          return a.minSip - b.minSip || b.popularityScore - a.popularityScore;
        case 'popularity':
        default:
          return b.popularityScore - a.popularityScore;
      }
    });
  }, [funds, searchQuery, selectedCategory, selectedRisk, sortBy]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
            Explore Mutual Funds
          </h2>
          <p className="mt-1 text-sm text-muted">
            Find funds that match your investment goals.
          </p>
        </div>
        <DemoBadge label="All figures are illustrative demo data" />
      </div>

      <DemoNoticeBanner />

      {/* Beginner-friendly Quick Guide */}
      <section
        aria-label="Beginner fund guide"
        className="rounded-2xl border border-line bg-slate-50/70 p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-navy-950 uppercase">
          <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
          Beginner&apos;s Quick Guide
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-white p-3.5">
            <p className="text-xs font-semibold text-navy-950">Large Cap &amp; Index Funds</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Invest in India&apos;s biggest companies. Great starting point for steady 3–5+ year
              SIPs with lower fees.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white p-3.5">
            <p className="text-xs font-semibold text-navy-950">Flexi Cap Funds</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Mix large, mid, and small companies in one fund so you don&apos;t have to time
              market segments yourself.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white p-3.5">
            <p className="text-xs font-semibold text-navy-950">Mid &amp; Small Cap Funds</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Higher growth potential from emerging businesses, with sharper ups and downs—best
              for 7+ year goals.
            </p>
          </div>
        </div>
      </section>

      {/* Search, Category Filters, Risk Filters & Sorting */}
      <section
        aria-label="Search and filter mutual funds"
        className="space-y-4 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto]">
          {/* Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by fund name (e.g., Nifty, Bluechip, Small Cap)..."
              aria-label="Search mutual funds by name"
              className="w-full rounded-xl border border-line bg-slate-50/70 py-2.5 pr-9 pl-10 text-sm text-navy-950 placeholder:text-muted outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted hover:bg-slate-100 hover:text-navy-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="explore-sort-select"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-navy-900"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              Sort by
            </label>
            <select
              id="explore-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 md:w-52"
            >
              {EXPLORE_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="space-y-2">
          <span className="block text-[11px] font-semibold tracking-wider text-muted uppercase">
            Category
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {EXPLORE_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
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
        </div>

        {/* Risk Filters & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold tracking-wider text-muted uppercase">
              Risk Level:
            </span>
            <button
              type="button"
              onClick={() => setSelectedRisk('All')}
              className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                selectedRisk === 'All'
                  ? 'bg-accent-soft text-accent-dark font-semibold border border-accent/30'
                  : 'border border-line bg-white text-muted hover:text-navy-900'
              }`}
            >
              All Risks
            </button>
            {EXPLORE_RISK_LEVELS.map((risk) => {
              const isSelected = selectedRisk === risk;
              return (
                <button
                  key={risk}
                  type="button"
                  onClick={() => setSelectedRisk(isSelected ? 'All' : risk)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-accent text-white font-semibold shadow-xs'
                      : 'border border-line bg-white text-muted hover:border-navy-900/25 hover:text-navy-900'
                  }`}
                >
                  {risk}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-muted">
              Showing <strong className="text-navy-950">{filteredAndSortedFunds.length}</strong> of{' '}
              {funds.length} demo funds
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Fund Cards / Loading / Empty State */}
      {isLoading ? (
        <div
          aria-label="Loading mutual funds"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-line bg-slate-50/80 p-5"
            >
              <div className="flex justify-between">
                <div className="h-5 w-24 rounded-md bg-slate-200/70" />
                <div className="h-5 w-20 rounded-full bg-slate-200/70" />
              </div>
              <div className="mt-4 h-5 w-3/4 rounded bg-slate-200/80" />
              <div className="mt-2 h-3.5 w-1/2 rounded bg-slate-200/60" />
              <div className="mt-4 h-10 w-full rounded bg-slate-200/50" />
              <div className="mt-5 h-16 w-full rounded-xl bg-slate-200/60" />
            </div>
          ))}
        </div>
      ) : filteredAndSortedFunds.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white p-10 text-center shadow-[var(--shadow-card)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-navy-800">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-navy-950">
            No matching demo mutual funds found
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-muted">
            No funds match your current search or category/risk filters. Reset filters to view all{' '}
            {funds.length} illustrative demo funds.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset All Filters
          </button>
        </div>
      ) : (
        <section
          aria-label="Mutual fund results"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredAndSortedFunds.map((fund) => {
            const displayCategory = fund.exploreCategory || fund.category;
            const riskBadgeClass = RISK_STYLES[fund.risk] || 'bg-slate-100 text-navy-800';

            return (
              <article
                key={fund.id}
                className="flex flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-150 hover:-translate-y-0.5 hover:border-navy-900/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-navy-800">
                      {displayCategory}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${riskBadgeClass}`}
                    >
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      {fund.risk} Risk
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug text-navy-950">
                    {fund.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{fund.amc}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-navy-700">
                    {fund.beginnerSummary}
                  </p>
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
                        Min SIP
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-navy-950">
                        {formatINR(fund.minSip)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-[11px] text-muted">
                    *Illustrative demo data only. Returns are not guaranteed.
                  </p>

                  <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDetailsFund(fund)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-navy-900 transition hover:border-navy-900/25 hover:bg-slate-50 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenStartSip(fund)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-white transition hover:bg-accent-dark cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Start SIP
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <FundDetailsModal
        fund={detailsFund}
        isOpen={Boolean(detailsFund)}
        onClose={() => setDetailsFund(null)}
        onStartSip={onOpenStartSip}
      />
    </div>
  );
}
