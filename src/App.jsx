import { useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { CheckCircle2, X } from 'lucide-react';
import StartSipModal from './components/StartSipModal';
import { ALL_FUNDS, INITIAL_ACTIVE_SIPS, POPULAR_FUNDS } from './data/mockDashboard';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import ExploreFundsPage from './pages/ExploreFundsPage';
import LandingPage from './pages/LandingPage';
import MySipsPage from './pages/MySipsPage';
import { formatINR, generateDemoSipReference } from './utils/formatters';

function formatNextDebitDate(sipDay) {
  const paddedDay = String(sipDay).padStart(2, '0');
  return `${paddedDay} Jan 2027`;
}

export default function App() {
  const [sips, setSips] = useState(INITIAL_ACTIVE_SIPS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isStartSipOpen, setIsStartSipOpen] = useState(false);
  const [modalInitialFund, setModalInitialFund] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const summary = useMemo(() => {
    const totalInvested = sips.reduce((acc, sip) => acc + sip.investedAmount, 0);
    const currentValue = sips.reduce((acc, sip) => acc + sip.currentValue, 0);
    const totalGain = currentValue - totalInvested;
    const returnPct = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;
    const activeSips = sips.filter((sip) => sip.status === 'Active');
    const monthlyCommitment = activeSips.reduce((acc, sip) => acc + sip.monthlyAmount, 0);

    return {
      totalInvested,
      currentValue,
      totalGain,
      returnPct,
      monthlyCommitment,
      activeCount: activeSips.length,
    };
  }, [sips]);

  const handleOpenStartSip = (fund = null) => {
    setModalInitialFund(fund);
    setIsStartSipOpen(true);
  };

  const handleCreateSip = ({ fund, monthlyAmount, sipDay, goalTag, paymentMethod }) => {
    const newSip = {
      id: `sip-${Date.now()}`,
      referenceId: generateDemoSipReference(),
      fundId: fund.id,
      fundName: fund.name,
      category: fund.exploreCategory || fund.category,
      monthlyAmount,
      sipDay,
      nextDebitDate: formatNextDebitDate(sipDay),
      installmentsCompleted: 1,
      investedAmount: monthlyAmount,
      currentValue: monthlyAmount,
      status: 'Active',
      installmentStatus: 'On Track',
      failureReason: null,
      paymentMethod: paymentMethod || 'UPI AutoPay (Demo)',
      goalTag,
    };

    setSips((prev) => [newSip, ...prev]);
    showToast(
      `Demo SIP activated (${newSip.referenceId}): ${formatINR(monthlyAmount)}/mo in ${fund.name}.`
    );
    return newSip;
  };

  const handleToggleSipStatus = (sipId) => {
    setSips((prev) =>
      prev.map((sip) => {
        if (sip.id !== sipId) return sip;
        const nextStatus = sip.status === 'Active' ? 'Paused' : 'Active';
        showToast(
          `${sip.fundName} SIP ${nextStatus === 'Active' ? 'resumed' : 'paused'} (demo).`
        );
        return {
          ...sip,
          status: nextStatus,
          installmentStatus: nextStatus === 'Paused' ? 'On Track' : sip.installmentStatus,
          failureReason: nextStatus === 'Paused' ? null : sip.failureReason,
          nextDebitDate:
            nextStatus === 'Active' ? formatNextDebitDate(sip.sipDay) : 'Paused',
        };
      })
    );
  };

  const handleSimulateInstallmentFailure = (sipId) => {
    setSips((prev) =>
      prev.map((sip) => {
        if (sip.id !== sipId) return sip;
        showToast(`Simulated installment failure triggered for ${sip.fundName} (demo).`);
        return {
          ...sip,
          installmentStatus: 'Payment Failed',
          failureReason: `Simulated auto-debit of ${formatINR(
            sip.monthlyAmount
          )} via ${sip.paymentMethod || 'Demo Mandate'} failed due to illustrative insufficient balance or expired approval window. No money was deducted.`,
        };
      })
    );
  };

  const handleRetryInstallmentPayment = (sipId) => {
    setSips((prev) =>
      prev.map((sip) => {
        if (sip.id !== sipId || sip.installmentStatus !== 'Payment Failed') return sip;
        showToast(
          `Demo installment payment recovered for ${sip.fundName} (${formatINR(
            sip.monthlyAmount
          )}).`
        );
        return {
          ...sip,
          installmentStatus: 'On Track',
          failureReason: null,
        };
      })
    );
  };

  const handleStepUpSip = (sipId) => {
    setSips((prev) =>
      prev.map((sip) => {
        if (sip.id !== sipId) return sip;
        const updatedAmount = sip.monthlyAmount + 500;
        showToast(
          `Stepped up ${sip.fundName} SIP to ${formatINR(updatedAmount)}/mo (demo).`
        );
        return {
          ...sip,
          monthlyAmount: updatedAmount,
        };
      })
    );
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<LandingPage onOpenStartSip={handleOpenStartSip} />}
        />
        <Route
          path="/dashboard"
          element={
            <DashboardLayout
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenStartSip={handleOpenStartSip}
              activeSipCount={summary.activeCount}
            >
              <DashboardPage
                summary={summary}
                sips={sips}
                funds={POPULAR_FUNDS}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onToggleSipStatus={handleToggleSipStatus}
                onStepUpSip={handleStepUpSip}
                onSimulateInstallmentFailure={handleSimulateInstallmentFailure}
                onRetryInstallmentPayment={handleRetryInstallmentPayment}
                onOpenStartSip={handleOpenStartSip}
              />
            </DashboardLayout>
          }
        />
        <Route
          path="/explore"
          element={
            <DashboardLayout
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenStartSip={handleOpenStartSip}
              activeSipCount={summary.activeCount}
            >
              <ExploreFundsPage
                funds={ALL_FUNDS}
                onOpenStartSip={handleOpenStartSip}
              />
            </DashboardLayout>
          }
        />
        <Route
          path="/sips"
          element={
            <DashboardLayout
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenStartSip={handleOpenStartSip}
              activeSipCount={summary.activeCount}
            >
              <MySipsPage
                sips={sips}
                summary={summary}
                onToggleSipStatus={handleToggleSipStatus}
                onStepUpSip={handleStepUpSip}
                onSimulateInstallmentFailure={handleSimulateInstallmentFailure}
                onRetryInstallmentPayment={handleRetryInstallmentPayment}
                onOpenStartSip={handleOpenStartSip}
              />
            </DashboardLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <StartSipModal
        isOpen={isStartSipOpen}
        onClose={() => setIsStartSipOpen(false)}
        funds={ALL_FUNDS}
        initialFund={modalInitialFund}
        onCreateSip={handleCreateSip}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-center gap-2.5 rounded-xl border border-emerald-200 bg-navy-950 px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
            className="rounded p-0.5 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
