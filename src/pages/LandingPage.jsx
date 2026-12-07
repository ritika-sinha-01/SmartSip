import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FileCheck2,
  ListChecks,
  PauseCircle,
  Plus,
  RefreshCw,
  ShieldAlert,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import HeroVisualCard from '../components/landing/HeroVisualCard';
import LandingFooter from '../components/landing/LandingFooter';
import LandingNavbar from '../components/landing/LandingNavbar';
import dashboardShot from '../../screenshots/dashboard.png';
import exploreFundsShot from '../../screenshots/explore-funds.png';
import mySipsShot from '../../screenshots/my-sips.png';
import sipSetupShot from '../../screenshots/sip-setup.png';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Discover funds.',
    description:
      'Browse illustrative mutual funds with plain-English summaries, risk indicators, and simple category and return filters.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Set up your SIP.',
    description:
      'Choose a monthly amount, debit date, and investment goal, review your order clearly, and authorize a simulated mandate.',
    icon: SlidersHorizontal,
  },
  {
    step: '03',
    title: 'Track and manage your SIP.',
    description:
      'Monitor your demo portfolio summary, step up monthly amounts, pause or resume plans, and test payment failure recovery.',
    icon: ListChecks,
  },
];

const FEATURES_LIST = [
  {
    title: 'Explore and filter demo mutual funds.',
    description:
      'Search by fund name, filter by category and risk level, and sort by popularity, 3Y/5Y returns, or lowest minimum SIP.',
    icon: Compass,
  },
  {
    title: 'Guided SIP setup.',
    description:
      'Step through fund selection, minimum SIP validation, monthly debit date picking, goal tagging, and illustrative projections.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Review before authorization.',
    description:
      'Inspect fund name, monthly amount, frequency, debit schedule, payment method, and risk disclaimers before proceeding.',
    icon: FileCheck2,
  },
  {
    title: 'Simulated UPI AutoPay and Bank Mandate.',
    description:
      'Test both successful mandate authorization and simulated failure states with clear error explanations and retry controls.',
    icon: Smartphone,
  },
  {
    title: 'Manage active and paused SIPs.',
    description:
      'Pause or resume recurring SIPs, apply quick ₹500 step-ups, and see portfolio totals recalculate immediately in local state.',
    icon: PauseCircle,
  },
  {
    title: 'Simulated payment failure recovery.',
    description:
      'Trigger an illustrative installment failure, review clear recovery steps, and retry payment cleanly without duplicate debits.',
    icon: RefreshCw,
  },
];

const PRODUCT_PREVIEWS = [
  {
    id: 'preview-dashboard',
    title: 'Wealth Dashboard',
    routeLabel: '/dashboard',
    caption:
      'Consolidated portfolio overview cards, personalized greeting, active SIP tracking, and curated popular demo funds.',
    image: dashboardShot,
    alt: 'SmartSIP Wealth Dashboard showing portfolio overview cards and demo metrics',
    to: '/dashboard',
  },
  {
    id: 'preview-explore',
    title: 'Explore Mutual Funds',
    routeLabel: '/explore',
    caption:
      'Beginner-friendly fund catalog with plain-English summaries, category and risk pills, sorting, and detailed modal views.',
    image: exploreFundsShot,
    alt: 'SmartSIP Explore Mutual Funds catalog displaying demo fund cards',
    to: '/explore',
  },
  {
    id: 'preview-setup',
    title: 'Guided SIP Setup',
    routeLabel: '4-Step Modal',
    caption:
      'Step-by-step SIP configuration with preselected fund support, amount presets, minimum SIP checks, and mandate choice.',
    image: sipSetupShot,
    alt: 'SmartSIP 4-step Guided SIP Setup modal',
    actionType: 'startSip',
  },
  {
    id: 'preview-sips',
    title: 'My SIPs Management',
    routeLabel: '/sips',
    caption:
      'Manage active and paused mandates with demo reference IDs, ₹500 step-ups, and simulated installment recovery.',
    image: mySipsShot,
    alt: 'SmartSIP My SIPs management view with active SIP controls',
    to: '/sips',
  },
];

export default function LandingPage({ onOpenStartSip }) {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F3] text-[#202923]">
      <LandingNavbar />

      <main>
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="animate-hero-enter space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B7A98B]/40 bg-[#E6ECE5] px-3.5 py-1.5 text-xs font-semibold text-[#426B50]">
                <span className="h-2 w-2 rounded-full bg-[#426B50]" aria-hidden="true" />
                Guided Mutual Fund SIP Prototype
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-[#202923] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Make Every Monthly Investment Count.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#202923]/75 sm:text-lg">
                Discover mutual funds, set up your monthly SIP and manage your investment journey
                through one simple guided experience.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onOpenStartSip()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#426B50] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_14px_28px_-14px_rgba(66,107,80,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#202923] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Start Your SIP
                </button>

                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#202923]/18 bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#202923] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#426B50]/45 hover:bg-[#E6ECE5]/40"
                >
                  Explore Funds
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[#202923]/65">
                <span>13 illustrative demo funds</span>
                <span aria-hidden="true" className="text-[#B7A98B]">
                  •
                </span>
                <span>4-step SIP mandate simulation</span>
                <span aria-hidden="true" className="text-[#B7A98B]">
                  •
                </span>
                <span>Zero real money required</span>
              </div>
            </div>

            <div className="animate-hero-enter-delay">
              <HeroVisualCard />
            </div>
          </div>
        </section>

        {/* TRUST & DEMO DISCLAIMER */}
        <section aria-label="Demo experience disclaimer" className="border-y border-[#202923]/8 bg-[#FFFFFF]">
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3 rounded-2xl border border-[#B7A98B]/40 bg-[#F7F7F3] px-4 py-3.5 sm:items-center sm:px-5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6ECE5] text-[#426B50]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="text-xs leading-relaxed text-[#202923]/85 sm:text-sm">
                <strong className="font-semibold text-[#202923]">Demo Experience:</strong> SmartSIP
                is an illustrative demo experience. Fund information, returns and transactions are
                simulated. No real investments or payments are executed.
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="bg-[#FFFFFF] py-16 sm:py-20">
          <div className="reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-[#426B50] uppercase">
                How It Works
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#202923] sm:text-3xl">
                Three calm, structured steps from discovery to active SIP.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className="rounded-2xl border border-[#202923]/10 bg-[#F7F7F3] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#426B50]/35"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-[#B7A98B]">
                        {item.step}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6ECE5] text-[#426B50]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#202923]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#202923]/75">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="border-t border-[#202923]/8 bg-[#F7F7F3] py-16 sm:py-20">
          <div className="reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="text-xs font-semibold tracking-wider text-[#426B50] uppercase">
                  Capabilities
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#202923] sm:text-3xl">
                  Thoughtful tools designed for clarity and control.
                </h2>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#426B50] transition hover:text-[#202923]"
              >
                Open interactive dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES_LIST.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    style={{ transitionDelay: `${idx * 60}ms` }}
                    className="group rounded-2xl border border-[#202923]/10 bg-[#FFFFFF] p-6 shadow-[0_14px_30px_-24px_rgba(32,41,35,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#426B50]/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6ECE5] text-[#426B50] transition-colors duration-200 group-hover:bg-[#426B50] group-hover:text-[#FFFFFF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#202923]">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#202923]/72">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PRODUCT PREVIEW (GENUINE SCREENSHOTS) */}
        <section id="preview" className="border-t border-[#202923]/8 bg-[#FFFFFF] py-16 sm:py-20">
          <div className="reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-[#426B50] uppercase">
                Product Preview
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#202923] sm:text-3xl">
                Inside the SmartSIP experience.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#202923]/72 sm:text-base">
                Actual screens from the working SmartSIP prototype—click any preview to jump into
                that workflow.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {PRODUCT_PREVIEWS.map((shot) => (
                <article
                  key={shot.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#202923]/12 bg-[#F7F7F3] shadow-[0_16px_36px_-26px_rgba(32,41,35,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#426B50]/40"
                >
                  {/* Browser frame header */}
                  <div className="flex items-center justify-between border-b border-[#202923]/10 bg-[#FFFFFF] px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#B7A98B]/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E6ECE5]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#426B50]/50" />
                    </div>
                    <span className="rounded-md bg-[#F7F7F3] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#202923]/70">
                      {shot.routeLabel}
                    </span>
                  </div>

                  {/* Screenshot */}
                  <div className="border-b border-[#202923]/8 bg-[#FFFFFF] p-3">
                    <img
                      src={shot.image}
                      alt={shot.alt}
                      loading="lazy"
                      className="h-auto w-full rounded-lg border border-[#202923]/8"
                    />
                  </div>

                  {/* Caption & Action */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <h3 className="text-base font-bold text-[#202923]">{shot.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#202923]/75 sm:text-sm">
                        {shot.caption}
                      </p>
                    </div>
                    <div>
                      {shot.actionType === 'startSip' ? (
                        <button
                          type="button"
                          onClick={() => onOpenStartSip()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#426B50] transition hover:text-[#202923] cursor-pointer"
                        >
                          Try Guided SIP Setup
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : (
                        <Link
                          to={shot.to}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#426B50] transition hover:text-[#202923]"
                        >
                          Open {shot.title}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-[#202923]/8 bg-[#F7F7F3] py-16 sm:py-20">
          <div className="reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-[#B7A98B]/45 bg-[#E6ECE5] px-6 py-12 text-center sm:px-12 sm:py-16">
              <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-semibold text-[#426B50]">
                Interactive Sandbox
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[#202923] sm:text-4xl">
                Start Your SIP Journey with SmartSIP.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#202923]/75 sm:text-base">
                Explore the Wealth Dashboard, compare illustrative funds, and walk through the full
                4-step SIP authorization experience.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#202923] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#426B50]"
                >
                  Explore SmartSIP
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenStartSip()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#202923]/18 bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#202923] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#426B50]/40 cursor-pointer"
                >
                  Start Your SIP
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
