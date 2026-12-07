import { Search } from 'lucide-react';
import ActiveSipsSection from '../components/ActiveSipsSection';
import { DemoNoticeBanner } from '../components/DemoBadge';
import PopularFundsSection from '../components/PopularFundsSection';
import SummaryCards from '../components/SummaryCards';

export default function DashboardPage({
  summary,
  sips,
  funds,
  searchQuery,
  onSearchChange,
  onToggleSipStatus,
  onStepUpSip,
  onSimulateInstallmentFailure,
  onRetryInstallmentPayment,
  onOpenStartSip,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
            Good morning, Ritika
          </h2>
          <p className="mt-0.5 text-xs text-muted sm:text-sm">
            Welcome back, Ritika Sinha — track your SmartSIP goals and illustrative demo funds.
          </p>
        </div>
      </div>

      <DemoNoticeBanner />

      {/* Mobile Search */}
      <div className="relative md:hidden">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search demo mutual funds..."
          aria-label="Search demo mutual funds"
          className="w-full rounded-xl border border-line bg-slate-50/70 py-2.5 pr-4 pl-10 text-sm text-navy-950 placeholder:text-muted outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <SummaryCards summary={summary} />

      <ActiveSipsSection
        sips={sips}
        onToggleStatus={onToggleSipStatus}
        onStepUp={onStepUpSip}
        onSimulateInstallmentFailure={onSimulateInstallmentFailure}
        onRetryInstallmentPayment={onRetryInstallmentPayment}
        onStartSipClick={() => onOpenStartSip()}
      />

      <PopularFundsSection
        funds={funds}
        searchQuery={searchQuery}
        onStartSipForFund={(fund) => onOpenStartSip(fund)}
      />
    </div>
  );
}
