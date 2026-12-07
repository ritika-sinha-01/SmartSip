import { Link } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import ActiveSipsSection from '../components/ActiveSipsSection';
import { DemoNoticeBanner } from '../components/DemoBadge';
import SummaryCards from '../components/SummaryCards';

export default function MySipsPage({
  sips,
  summary,
  onToggleSipStatus,
  onStepUpSip,
  onSimulateInstallmentFailure,
  onRetryInstallmentPayment,
  onOpenStartSip,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
            Manage My SIPs
          </h2>
          <p className="mt-0.5 text-xs text-muted sm:text-sm">
            Review active mandates, step up monthly SIPs, or resolve simulated installment failures.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Dashboard
          </Link>
          <button
            type="button"
            onClick={() => onOpenStartSip()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-dark cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Start a SIP
          </button>
        </div>
      </div>

      <DemoNoticeBanner />

      <SummaryCards summary={summary} />

      <ActiveSipsSection
        sips={sips}
        onToggleStatus={onToggleSipStatus}
        onStepUp={onStepUpSip}
        onSimulateInstallmentFailure={onSimulateInstallmentFailure}
        onRetryInstallmentPayment={onRetryInstallmentPayment}
        onStartSipClick={() => onOpenStartSip()}
        showManageLink={false}
      />
    </div>
  );
}
