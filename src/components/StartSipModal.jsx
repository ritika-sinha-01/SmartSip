import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { SIP_DAY_OPTIONS } from '../data/mockDashboard';
import {
  formatINR,
  formatOrdinalDay,
  formatPercent,
  projectSipCorpus,
} from '../utils/formatters';
import SipProgressStepper from './SipProgressStepper';

const AMOUNT_PRESETS = [1000, 2500, 5000, 10000];
const GOAL_TAGS = [
  'Wealth Creation',
  'Retirement',
  'Home Downpayment',
  'Tax Planning',
  'Emergency Buffer',
];

const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI AutoPay (Demo)',
    detail: 'Simulated UPI mandate • ritika.sinha@okdemo',
    icon: Smartphone,
  },
  {
    id: 'bank',
    label: 'Bank Mandate (Demo)',
    detail: 'Simulated e-NACH • Horizon Demo Bank •••• 4821',
    icon: Building2,
  },
];

const WIZARD_STEPS = [
  { id: 'setup', label: 'Setup' },
  { id: 'review', label: 'Review' },
  { id: 'mandate', label: 'Mandate' },
  { id: 'activated', label: 'Activated' },
];

export default function StartSipModal({
  isOpen,
  onClose,
  funds,
  initialFund,
  onCreateSip,
}) {
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const [stepIndex, setStepIndex] = useState(0);
  const [selectedFundId, setSelectedFundId] = useState(funds[0]?.id || '');
  const [monthlyAmount, setMonthlyAmount] = useState(5000);
  const [sipDay, setSipDay] = useState(10);
  const [goalTag, setGoalTag] = useState('Wealth Creation');
  const [horizonYears, setHorizonYears] = useState(5);
  const [paymentMethodId, setPaymentMethodId] = useState('upi');
  const [error, setError] = useState('');

  // Mandate & activation states
  const [mandateStatus, setMandateStatus] = useState('pending'); // 'pending' | 'authorizing' | 'failed' | 'authorized'
  const [mandateError, setMandateError] = useState('');
  const [activatedSip, setActivatedSip] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const defaultFund = initialFund || funds[0];
    if (defaultFund) {
      setSelectedFundId(defaultFund.id);
      setMonthlyAmount((prev) => Math.max(Number(prev) || defaultFund.minSip, defaultFund.minSip));
    }
    setStepIndex(0);
    setError('');
    setMandateStatus('pending');
    setMandateError('');
    setActivatedSip(null);
  }, [isOpen, initialFund, funds]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mandateStatus !== 'authorizing') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, mandateStatus]);

  const selectedFund = useMemo(
    () => funds.find((fund) => fund.id === selectedFundId) || funds[0],
    [funds, selectedFundId]
  );

  const selectedPaymentMethod = useMemo(
    () => PAYMENT_METHODS.find((m) => m.id === paymentMethodId) || PAYMENT_METHODS[0],
    [paymentMethodId]
  );

  const numericAmount = Number(monthlyAmount) || 0;

  const projection = useMemo(() => {
    const rate = selectedFund?.cagr3y || 12;
    return projectSipCorpus(numericAmount, rate, horizonYears);
  }, [numericAmount, selectedFund, horizonYears]);

  if (!isOpen || !selectedFund) {
    return null;
  }

  const validateSetup = () => {
    const amountNum = Number(monthlyAmount);
    if (!Number.isFinite(amountNum) || amountNum <= 0) {
      setError('Please enter a valid positive monthly SIP amount.');
      return false;
    }
    if (amountNum < selectedFund.minSip) {
      setError(
        `Minimum SIP amount for ${selectedFund.name} is ${formatINR(selectedFund.minSip)}.`
      );
      return false;
    }
    if (amountNum > 500000) {
      setError('Please enter a demo monthly SIP up to ₹5,00,000.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSetupContinue = (event) => {
    event.preventDefault();
    if (validateSetup()) {
      setStepIndex(1);
    }
  };

  const handleSimulateMandate = (shouldFail) => {
    if (mandateStatus === 'authorizing' || mandateStatus === 'authorized') {
      return;
    }
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setMandateStatus('authorizing');
    setMandateError('');

    timerRef.current = window.setTimeout(() => {
      if (shouldFail) {
        setMandateStatus('failed');
        setMandateError(
          `Simulated ${selectedPaymentMethod.label} authorization failed: The demo bank/UPI approval request timed out or exceeded the temporary sandbox verification window. No money was deducted.`
        );
        return;
      }

      setMandateStatus('authorized');
      const created = onCreateSip({
        fund: selectedFund,
        monthlyAmount: Math.round(Number(monthlyAmount)),
        sipDay,
        goalTag,
        paymentMethod: selectedPaymentMethod.label,
      });
      setActivatedSip(created);
      setStepIndex(3);
    }, 450);
  };

  const handleManageSip = () => {
    onClose();
    navigate('/sips');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="start-sip-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-dark">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Guided SIP Journey (Demo)
            </div>
            <h2
              id="start-sip-modal-title"
              className="mt-1.5 text-lg font-bold tracking-tight text-navy-950"
            >
              {stepIndex === 0 && 'Set Up Your Monthly SIP'}
              {stepIndex === 1 && 'Review Your SIP Order'}
              {stepIndex === 2 && 'Mandate Authorization (Demo)'}
              {stepIndex === 3 && 'SIP Activated (Demo)'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={mandateStatus === 'authorizing'}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-muted transition hover:bg-slate-100 hover:text-navy-950 disabled:opacity-40 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Multi-Step Progress Indicator */}
        <SipProgressStepper steps={WIZARD_STEPS} currentStepIndex={stepIndex} />

        {/* STEP 1: SIP SETUP */}
        {stepIndex === 0 && (
          <form onSubmit={handleSetupContinue} noValidate className="space-y-5 px-5 py-5 sm:px-6">
            {/* Fund Selector */}
            <div>
              <label
                htmlFor="sip-fund-select"
                className="block text-xs font-semibold tracking-wide text-navy-900 uppercase"
              >
                Select Mutual Fund (Demo)
              </label>
              <select
                id="sip-fund-select"
                value={selectedFund.id}
                onChange={(e) => {
                  const nextFund = funds.find((f) => f.id === e.target.value);
                  setSelectedFundId(e.target.value);
                  if (nextFund && Number(monthlyAmount) < nextFund.minSip) {
                    setMonthlyAmount(nextFund.minSip);
                  }
                  setError('');
                }}
                className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              >
                {funds.map((fund) => (
                  <option key={fund.id} value={fund.id}>
                    {fund.name} ({fund.exploreCategory || fund.category} • {formatPercent(fund.cagr3y)} 3Y)
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-muted">
                {selectedFund.amc} • Risk:{' '}
                <strong className="text-navy-900">{selectedFund.risk}</strong> • Min SIP:{' '}
                <strong className="text-navy-900">{formatINR(selectedFund.minSip)}</strong>
              </p>
            </div>

            {/* Monthly Amount */}
            <div>
              <label
                htmlFor="sip-amount-input"
                className="block text-xs font-semibold tracking-wide text-navy-900 uppercase"
              >
                Monthly Investment Amount (₹)
              </label>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm font-semibold text-muted">
                  ₹
                </span>
                <input
                  id="sip-amount-input"
                  type="number"
                  min={0}
                  step={100}
                  value={monthlyAmount}
                  onChange={(e) => {
                    setMonthlyAmount(e.target.value);
                    setError('');
                  }}
                  className="w-full rounded-xl border border-line bg-white py-2.5 pr-4 pl-8 text-base font-semibold text-navy-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {AMOUNT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setMonthlyAmount(Math.max(preset, selectedFund.minSip));
                      setError('');
                    }}
                    className={`rounded-lg border px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                      Number(monthlyAmount) === preset
                        ? 'border-accent bg-accent-soft text-accent-dark'
                        : 'border-line bg-slate-50 text-navy-800 hover:border-navy-900/25'
                    }`}
                  >
                    {formatINR(preset)}
                  </button>
                ))}
              </div>
              {error && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}
            </div>

            {/* Debit Date & Goal */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sip-day-select"
                  className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-navy-900 uppercase"
                >
                  <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  Monthly Debit Date
                </label>
                <select
                  id="sip-day-select"
                  value={sipDay}
                  onChange={(e) => setSipDay(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  {SIP_DAY_OPTIONS.map((day) => (
                    <option key={day} value={day}>
                      {formatOrdinalDay(day)} of every month
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sip-goal-select"
                  className="block text-xs font-semibold tracking-wide text-navy-900 uppercase"
                >
                  Investment Goal
                </label>
                <select
                  id="sip-goal-select"
                  value={goalTag}
                  onChange={(e) => setGoalTag(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-navy-950 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  {GOAL_TAGS.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Payment Method */}
            <div>
              <span className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
                Payment Method (Demo)
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const isSelected = paymentMethodId === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethodId(method.id)}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-accent bg-accent-soft/60 ring-1 ring-accent/30'
                          : 'border-line bg-white hover:border-navy-900/25'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isSelected ? 'text-accent-dark' : 'text-muted'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-navy-950">{method.label}</div>
                        <div className="mt-0.5 truncate text-[11px] text-muted">
                          {method.detail}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clear Investment Summary & Projection */}
            <div className="rounded-2xl border border-line bg-slate-50/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="block text-xs font-semibold text-navy-950">
                    Investment Summary &amp; Illustrative {horizonYears}-Year Preview
                  </span>
                  <span className="text-[11px] text-muted">
                    {formatINR(numericAmount)}/month • {formatOrdinalDay(sipDay)} of every month •{' '}
                    {goalTag}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[3, 5, 10].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setHorizonYears(yr)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                        horizonYears === yr
                          ? 'bg-navy-950 text-white'
                          : 'border border-line bg-white text-muted hover:text-navy-900'
                      }`}
                    >
                      {yr}Y
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-muted">Demo Invested</span>
                  <p className="mt-0.5 text-sm font-semibold text-navy-950">
                    {formatINR(projection.invested)}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Est. Returns*</span>
                  <p className="mt-0.5 text-sm font-semibold text-accent">
                    +{formatINR(projection.estimatedGain)}
                  </p>
                </div>
                <div>
                  <span className="text-muted">Est. Value*</span>
                  <p className="mt-0.5 text-sm font-bold text-navy-950">
                    {formatINR(projection.estimatedValue)}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-muted">
                *Illustrative {selectedFund.cagr3y}% p.a. demo calculation only. Returns are not
                guaranteed.
              </p>
            </div>

            {/* Footer */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark cursor-pointer"
              >
                Continue to Review
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: REVIEW ORDER */}
        {stepIndex === 1 && (
          <div className="space-y-5 px-5 py-5 sm:px-6">
            <div className="rounded-2xl border border-line bg-slate-50/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                    Selected Fund (Demo)
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-navy-950">
                    {selectedFund.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {selectedFund.exploreCategory || selectedFund.category} • {selectedFund.risk}{' '}
                    Risk
                  </p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 border border-line">
                  {goalTag}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-3.5 text-sm sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-white p-3">
                  <dt className="text-[11px] font-medium text-muted uppercase">
                    Monthly Investment
                  </dt>
                  <dd className="mt-0.5 text-base font-bold text-navy-950">
                    {formatINR(numericAmount)}
                  </dd>
                </div>

                <div className="rounded-xl border border-line bg-white p-3">
                  <dt className="text-[11px] font-medium text-muted uppercase">Debit Date</dt>
                  <dd className="mt-0.5 font-semibold text-navy-950">
                    {formatOrdinalDay(sipDay)} of every month
                  </dd>
                </div>

                <div className="rounded-xl border border-line bg-white p-3">
                  <dt className="text-[11px] font-medium text-muted uppercase">
                    Payment Frequency
                  </dt>
                  <dd className="mt-0.5 font-semibold text-navy-950">Monthly</dd>
                </div>

                <div className="rounded-xl border border-line bg-white p-3">
                  <dt className="text-[11px] font-medium text-muted uppercase">
                    Selected Payment Method
                  </dt>
                  <dd className="mt-0.5 font-semibold text-navy-950">
                    {selectedPaymentMethod.label}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Important Risk Disclaimer */}
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Important Risk Disclaimer:</strong> Mutual fund investments are subject to
                market risks. All fund figures, NAVs, and return projections on SmartSIP are
                illustrative demo data and are not guaranteed. Proceeding authorizes a simulated
                demo mandate only—no real money will be debited.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2.5 border-t border-line pt-4 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={() => setStepIndex(0)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back &amp; Edit
              </button>
              <button
                type="button"
                onClick={() => {
                  setMandateStatus('pending');
                  setMandateError('');
                  setStepIndex(2);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark cursor-pointer"
              >
                Continue to Mandate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: MANDATE AUTHORIZATION */}
        {stepIndex === 2 && (
          <div className="space-y-5 px-5 py-5 sm:px-6">
            {/* Mandate Summary Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-slate-50/80 p-4">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Mandate Amount (Demo)
                </span>
                <p className="mt-0.5 text-xl font-bold text-navy-950">
                  {formatINR(numericAmount)} <span className="text-xs font-medium text-muted">/ month</span>
                </p>
              </div>

              <div className="text-right">
                <span className="block text-[11px] font-semibold tracking-wider text-muted uppercase">
                  Authorization Status
                </span>
                <span
                  className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    mandateStatus === 'failed'
                      ? 'bg-rose-50 text-rose-800'
                      : mandateStatus === 'authorizing'
                        ? 'bg-sky-50 text-sky-800'
                        : mandateStatus === 'authorized'
                          ? 'bg-accent-soft text-accent-dark'
                          : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {mandateStatus === 'authorizing' && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  )}
                  {mandateStatus === 'pending' && 'Pending Authorization'}
                  {mandateStatus === 'authorizing' && 'Authorizing Demo Mandate...'}
                  {mandateStatus === 'failed' && 'Authorization Failed'}
                  {mandateStatus === 'authorized' && 'Authorized'}
                </span>
              </div>
            </div>

            {/* Payment Mandate Option Picker */}
            <div>
              <span className="block text-xs font-semibold tracking-wide text-navy-900 uppercase">
                Choose Simulated Mandate Method
              </span>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const isSelected = paymentMethodId === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      disabled={mandateStatus === 'authorizing'}
                      onClick={() => {
                        setPaymentMethodId(method.id);
                        if (mandateStatus === 'failed') {
                          setMandateStatus('pending');
                          setMandateError('');
                        }
                      }}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer disabled:opacity-60 ${
                        isSelected
                          ? 'border-accent bg-accent-soft/60 ring-1 ring-accent/30'
                          : 'border-line bg-white hover:border-navy-900/25'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isSelected ? 'bg-accent text-white' : 'bg-slate-100 text-navy-800'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-navy-950">{method.label}</div>
                        <div className="mt-0.5 text-[11px] text-muted">{method.detail}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mandate Failed Error Explanation & Retry */}
            {mandateStatus === 'failed' && (
              <div
                role="alert"
                className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50/80 p-4 text-xs text-rose-900"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-rose-900">Mandate Authorization Failed (Demo)</p>
                    <p className="mt-1 leading-relaxed">{mandateError}</p>
                    <p className="mt-1.5 text-[11px] text-rose-800">
                      Next steps: Verify your simulated UPI AutoPay or Bank Mandate selection above
                      and click <strong>Retry Authorization</strong>.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleSimulateMandate(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-800 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry Authorization
                  </button>
                </div>
              </div>
            )}

            {/* Demo Safety Notice */}
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-accent-soft/50 px-3.5 py-2.5 text-xs text-navy-900">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong>Demo Mandate Simulation:</strong> Test either a successful mandate approval
                or simulate a bank/UPI authorization failure below. No real money moves.
              </span>
            </div>

            {/* Footer Controls */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                disabled={mandateStatus === 'authorizing'}
                onClick={() => setStepIndex(1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  disabled={mandateStatus === 'authorizing'}
                  onClick={() => handleSimulateMandate(true)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800 transition hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
                >
                  Simulate Failure
                </button>
                <button
                  type="button"
                  disabled={mandateStatus === 'authorizing'}
                  onClick={() => handleSimulateMandate(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-dark disabled:opacity-60 cursor-pointer"
                >
                  {mandateStatus === 'authorizing' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Authorizing...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Authorize Mandate
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SIP ACTIVATION CONFIRMATION */}
        {stepIndex === 3 && activatedSip && (
          <div className="space-y-5 px-5 py-6 sm:px-6">
            <div className="rounded-2xl border border-emerald-200 bg-accent-soft/60 p-5 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-xs">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-navy-950">
                Your Demo SIP is Active!
              </h3>
              <p className="mt-1 text-xs text-navy-800">
                Simulated {activatedSip.paymentMethod} authorized for{' '}
                <strong>{activatedSip.fundName}</strong>.
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-line bg-slate-50/70 p-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-white p-3">
                <dt className="text-[11px] font-medium text-muted uppercase">
                  Demo SIP Reference ID
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-navy-950">
                  {activatedSip.referenceId}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-white p-3">
                <dt className="text-[11px] font-medium text-muted uppercase">
                  Next Installment Date
                </dt>
                <dd className="mt-0.5 font-semibold text-accent-dark">
                  {activatedSip.nextDebitDate}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-white p-3">
                <dt className="text-[11px] font-medium text-muted uppercase">
                  Monthly SIP Amount
                </dt>
                <dd className="mt-0.5 font-semibold text-navy-950">
                  {formatINR(activatedSip.monthlyAmount)} ({activatedSip.goalTag})
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-white p-3">
                <dt className="text-[11px] font-medium text-muted uppercase">
                  Mandate Method
                </dt>
                <dd className="mt-0.5 font-semibold text-navy-950">
                  {activatedSip.paymentMethod}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col-reverse gap-2.5 border-t border-line pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-slate-50 cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={handleManageSip}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 cursor-pointer"
              >
                Manage SIP
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
