import { CheckCircle2, Calendar, TrendingUp } from 'lucide-react';

export default function HeroVisualCard() {
  return (
    <div className="animate-float-subtle relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Subtle decorative sage backdrop frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-3xl bg-[#E6ECE5]/75 border border-[#B7A98B]/30"
      />

      <div className="rounded-2xl border border-[#202923]/10 bg-[#FFFFFF] p-5 shadow-[0_24px_50px_-28px_rgba(32,41,35,0.28)] sm:p-6">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#202923]/8 pb-4">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-[#B7A98B] uppercase">
              Illustrative SIP Preview
            </span>
            <h2 className="mt-0.5 text-base font-bold text-[#202923]">
              Core Wealth Monthly Plan
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6ECE5] px-3 py-1 text-xs font-semibold text-[#426B50]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#426B50]" aria-hidden="true" />
            Demo Simulation
          </span>
        </div>

        {/* Key Simulated Metrics */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#202923]/8 bg-[#F7F7F3] p-3.5">
            <span className="text-[11px] font-medium text-[#202923]/65">Monthly SIP Amount</span>
            <p className="mt-1 text-xl font-bold tracking-tight text-[#202923]">₹5,000</p>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#426B50]">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              10th of every month
            </span>
          </div>

          <div className="rounded-xl border border-[#202923]/8 bg-[#F7F7F3] p-3.5">
            <span className="text-[11px] font-medium text-[#202923]/65">Mandate Mode</span>
            <p className="mt-1 text-sm font-bold text-[#202923]">UPI AutoPay</p>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#426B50]">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Simulated flow ready
            </span>
          </div>
        </div>

        {/* Simulated Portfolio Trajectory SVG */}
        <div className="mt-4 rounded-xl border border-[#202923]/8 bg-[#FFFFFF] p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#202923]">
              <TrendingUp className="h-3.5 w-3.5 text-[#426B50]" aria-hidden="true" />
              Illustrative SIP Trajectory
            </span>
            <span className="text-[11px] text-[#202923]/60">Demo curve only</span>
          </div>

          <div className="mt-3">
            <svg
              viewBox="0 0 360 112"
              className="h-28 w-full overflow-visible"
              role="img"
              aria-label="Illustrative simulated SIP trajectory line chart"
            >
              {/* Subtle horizontal guide lines */}
              <line x1="0" y1="22" x2="360" y2="22" stroke="#202923" strokeOpacity="0.06" />
              <line x1="0" y1="56" x2="360" y2="56" stroke="#202923" strokeOpacity="0.06" />
              <line x1="0" y1="90" x2="360" y2="90" stroke="#202923" strokeOpacity="0.08" />

              {/* Soft sage area under curve */}
              <path
                d="M 8 92 C 70 86, 120 74, 175 58 C 235 42, 290 28, 352 14 L 352 96 L 8 96 Z"
                fill="#E6ECE5"
                fillOpacity="0.55"
              />

              {/* Animated forest green line */}
              <path
                d="M 8 92 C 70 86, 120 74, 175 58 C 235 42, 290 28, 352 14"
                fill="none"
                stroke="#426B50"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-chart-draw"
              />

              {/* Start and end indicator dots */}
              <circle cx="8" cy="92" r="4" fill="#FFFFFF" stroke="#426B50" strokeWidth="2.5" />
              <circle cx="352" cy="14" r="4.5" fill="#426B50" />
            </svg>
          </div>

          <div className="mt-1 flex items-center justify-between text-[11px] text-[#202923]/55">
            <span>Month 1</span>
            <span>Month 6</span>
            <span>Month 12 (Demo)</span>
          </div>
        </div>

        {/* Guided Journey Progress Indicator */}
        <div className="mt-4 rounded-xl bg-[#F7F7F3] p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#202923]">Guided Setup Progress</span>
            <span className="font-semibold text-[#426B50]">4 / 4 Steps</span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E6ECE5]"
            role="progressbar"
            aria-valuenow={100}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Illustrative SIP setup progress"
          >
            <div className="h-full w-full rounded-full bg-[#426B50]" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#202923]/65">
            <span>Setup • Review • Mandate • Active</span>
            <span className="text-[#B7A98B] font-medium">Sandbox</span>
          </div>
        </div>
      </div>
    </div>
  );
}
