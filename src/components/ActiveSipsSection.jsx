import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Loader2,
  Pause,
  Play,
  Plus,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';
import { formatINR, formatOrdinalDay } from '../utils/formatters';
import { DemoBadge } from './DemoBadge';

export default function ActiveSipsSection({
  sips,
  onToggleStatus,
  onStepUp,
  onSimulateInstallmentFailure,
  onRetryInstallmentPayment,
  onStartSipClick,
  showManageLink = true,
}) {
  const [retryingSipId, setRetryingSipId] = useState(null);
  const retryTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (retryTimerRef.current) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  const handleRetryClick = (sipId) => {
    if (retryingSipId) return;
    setRetryingSipId(sipId);
    retryTimerRef.current = window.setTimeout(() => {
      onRetryInstallmentPayment(sipId);
      setRetryingSipId(null);
    }, 400);
  };

  return (
    <section
      aria-label="My Active SIPs"
      className="rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-navy-950">
              My Active SIPs
            </h2>
            <p className="text-xs text-muted">
              Manage recurring demo installments, pause/resume, step up, or test installment
              recovery
            </p>
          </div>
          <DemoBadge label="Demo SIPs" />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onStartSipClick()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-accent/25 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-dark transition hover:bg-accent hover:text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New SIP
          </button>
          {showManageLink && (
            <Link
              to="/sips"
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 transition hover:text-accent"
            >
              My SIPs
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {sips.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-sm font-medium text-navy-900">No active SIPs yet</p>
          <p className="mt-1 text-xs text-muted">
            Start a simulated SIP to track recurring investments on your dashboard.
          </p>
          <button
            type="button"
            onClick={() => onStartSipClick()}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accent-dark cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Start a SIP
          </button>
        </div>
      ) : (
        <>
          {/* Desktop & Tablet Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-slate-50/70 text-[11px] font-semibold tracking-wider text-muted uppercase">
                  <th className="px-6 py-3">Mutual Fund</th>
                  <th className="px-4 py-3">Monthly SIP</th>
                  <th className="px-4 py-3">Next Date</th>
                  <th className="px-4 py-3">Invested / Current (Demo)</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {sips.map((sip) => {
                  const isActive = sip.status === 'Active';
                  const isFailed = sip.installmentStatus === 'Payment Failed';
                  const isRetrying = retryingSipId === sip.id;
                  const gain = sip.currentValue - sip.investedAmount;

                  return (
                    <Fragment key={sip.id}>
                      <tr className="transition-colors hover:bg-slate-50/60">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-navy-950">{sip.fundName}</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted">
                            <span>{sip.category}</span>
                            {sip.goalTag && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span className="text-navy-700">{sip.goalTag}</span>
                              </>
                            )}
                            {sip.referenceId && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span className="font-mono text-[11px] text-muted">
                                  {sip.referenceId}
                                </span>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 font-semibold text-navy-950">
                          {formatINR(sip.monthlyAmount)}
                          <span className="block text-[11px] font-normal text-muted">
                            Every {formatOrdinalDay(sip.sipDay)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-xs font-medium text-navy-800">
                          {isActive ? sip.nextDebitDate : 'Paused'}
                          {sip.paymentMethod && (
                            <span className="mt-0.5 block text-[11px] font-normal text-muted">
                              {sip.paymentMethod}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-medium text-navy-950">
                            {formatINR(sip.investedAmount)}{' '}
                            <span className="text-muted">→</span>{' '}
                            <span className="font-semibold text-navy-950">
                              {formatINR(sip.currentValue)}
                            </span>
                          </div>
                          <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-accent">
                            <TrendingUp className="h-3 w-3" aria-hidden="true" />
                            {gain >= 0 ? `+${formatINR(gain)}` : formatINR(gain)} demo gain
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {isFailed ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800">
                              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                              Payment Failed
                            </span>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                isActive
                                  ? 'bg-accent-soft text-accent-dark'
                                  : 'bg-amber-50 text-amber-800'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isActive ? 'bg-accent' : 'bg-amber-500'
                                }`}
                                aria-hidden="true"
                              />
                              {sip.status}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex flex-wrap items-center justify-end gap-2">
                            {isFailed ? (
                              <button
                                type="button"
                                disabled={isRetrying}
                                onClick={() => handleRetryClick(sip.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-800 disabled:opacity-60 cursor-pointer"
                              >
                                {isRetrying ? (
                                  <>
                                    <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                                    Retrying...
                                  </>
                                ) : (
                                  <>
                                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                                    Retry Payment
                                  </>
                                )}
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => onStepUp(sip.id)}
                                  title="Increase monthly SIP by ₹500 (demo)"
                                  className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-navy-800 transition hover:border-navy-800/30 hover:bg-slate-50 cursor-pointer"
                                >
                                  +₹500
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onToggleStatus(sip.id)}
                                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                                    isActive
                                      ? 'border-line bg-white text-muted hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800'
                                      : 'border-accent/30 bg-accent-soft text-accent-dark hover:bg-accent hover:text-white'
                                  }`}
                                >
                                  {isActive ? (
                                    <>
                                      <Pause className="h-3 w-3" aria-hidden="true" />
                                      Pause
                                    </>
                                  ) : (
                                    <>
                                      <Play className="h-3 w-3" aria-hidden="true" />
                                      Resume
                                    </>
                                  )}
                                </button>
                                {isActive && (
                                  <button
                                    type="button"
                                    onClick={() => onSimulateInstallmentFailure(sip.id)}
                                    title="Simulate a failed demo installment for recovery testing"
                                    className="rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1.5 text-xs font-medium text-rose-800 transition hover:bg-rose-100 cursor-pointer"
                                  >
                                    Simulate Failure
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>

                      {isFailed && (
                        <tr className="bg-rose-50/50">
                          <td colSpan={6} className="px-6 py-4">
                            <div
                              role="alert"
                              className="flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-white p-4 sm:flex-row sm:items-center"
                            >
                              <div className="space-y-1.5 text-xs">
                                <div className="flex items-center gap-2 font-bold text-rose-900">
                                  <AlertTriangle
                                    className="h-4 w-4 shrink-0 text-rose-700"
                                    aria-hidden="true"
                                  />
                                  Installment Payment Failed (Demo Simulation)
                                </div>
                                <p className="text-navy-900">
                                  {sip.failureReason ||
                                    `Simulated installment debit of ${formatINR(
                                      sip.monthlyAmount
                                    )} could not be completed. No money was deducted.`}
                                </p>
                                <p className="text-[11px] text-muted">
                                  <strong className="text-navy-900">Next steps:</strong> 1. Confirm
                                  your demo bank/UPI mandate limit covers{' '}
                                  {formatINR(sip.monthlyAmount)}. 2. Click{' '}
                                  <strong>Retry Payment</strong> to complete this demo installment,
                                  or pause the SIP until ready.
                                </p>
                              </div>

                              <div className="flex shrink-0 flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onToggleStatus(sip.id)}
                                  className="rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-navy-800 transition hover:bg-slate-50 cursor-pointer"
                                >
                                  Pause SIP
                                </button>
                                <button
                                  type="button"
                                  disabled={isRetrying}
                                  onClick={() => handleRetryClick(sip.id)}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-800 disabled:opacity-60 cursor-pointer"
                                >
                                  {isRetrying ? (
                                    <>
                                      <Loader2
                                        className="h-3.5 w-3.5 animate-spin"
                                        aria-hidden="true"
                                      />
                                      Retrying...
                                    </>
                                  ) : (
                                    <>
                                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                      Retry Payment
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="divide-y divide-line md:hidden">
            {sips.map((sip) => {
              const isActive = sip.status === 'Active';
              const isFailed = sip.installmentStatus === 'Payment Failed';
              const isRetrying = retryingSipId === sip.id;
              const gain = sip.currentValue - sip.investedAmount;

              return (
                <div key={sip.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-navy-950">{sip.fundName}</h3>
                      <p className="text-xs text-muted">
                        {sip.category} • {sip.goalTag || 'SIP Goal'}
                      </p>
                      {sip.referenceId && (
                        <p className="mt-0.5 font-mono text-[11px] text-muted">
                          {sip.referenceId}
                        </p>
                      )}
                    </div>
                    {isFailed ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        Payment Failed
                      </span>
                    ) : (
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isActive
                            ? 'bg-accent-soft text-accent-dark'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {sip.status}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50/80 p-3 text-xs">
                    <div>
                      <span className="text-muted">Monthly SIP</span>
                      <p className="mt-0.5 font-semibold text-navy-950">
                        {formatINR(sip.monthlyAmount)}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Next Installment</span>
                      <p className="mt-0.5 font-medium text-navy-900">
                        {isActive ? sip.nextDebitDate : 'Paused'}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Invested (Demo)</span>
                      <p className="mt-0.5 font-medium text-navy-950">
                        {formatINR(sip.investedAmount)}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Current (Demo)</span>
                      <p className="mt-0.5 font-semibold text-accent">
                        {formatINR(sip.currentValue)} (
                        {gain >= 0 ? `+${formatINR(gain)}` : formatINR(gain)})
                      </p>
                    </div>
                  </div>

                  {isFailed && (
                    <div
                      role="alert"
                      className="space-y-2 rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900"
                    >
                      <p className="font-semibold">
                        Installment Payment Failed (Demo):{' '}
                        <span className="font-normal">
                          {sip.failureReason ||
                            `Simulated debit of ${formatINR(
                              sip.monthlyAmount
                            )} failed. No money was deducted.`}
                        </span>
                      </p>
                      <p className="text-[11px] text-rose-800">
                        Next steps: Verify demo balance/mandate and click{' '}
                        <strong>Retry Payment</strong> below.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {isFailed ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onToggleStatus(sip.id)}
                          className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy-800 cursor-pointer"
                        >
                          Pause SIP
                        </button>
                        <button
                          type="button"
                          disabled={isRetrying}
                          onClick={() => handleRetryClick(sip.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          {isRetrying ? (
                            <>
                              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                              Retrying...
                            </>
                          ) : (
                            <>
                              <RefreshCw className="h-3 w-3" aria-hidden="true" />
                              Retry Payment
                            </>
                          )}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onStepUp(sip.id)}
                          className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy-800 cursor-pointer"
                        >
                          +₹500 Step-up
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleStatus(sip.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy-900 cursor-pointer"
                        >
                          {isActive ? (
                            <>
                              <Pause className="h-3 w-3" aria-hidden="true" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" aria-hidden="true" />
                              Resume
                            </>
                          )}
                        </button>
                        {isActive && (
                          <button
                            type="button"
                            onClick={() => onSimulateInstallmentFailure(sip.id)}
                            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-800 cursor-pointer"
                          >
                            Simulate Failure
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
