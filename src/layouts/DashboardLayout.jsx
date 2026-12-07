import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Menu,
  Plus,
  Repeat,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/explore', label: 'Explore Funds', icon: Compass, end: false },
  { to: '/sips', label: 'My SIPs', icon: Repeat, end: false },
];

const ROUTE_META = {
  '/dashboard': {
    title: 'Wealth Dashboard',
    subtitle: 'Track your simulated mutual fund SIPs and discover top demo funds',
  },
  '/explore': {
    title: 'Explore Mutual Funds',
    subtitle: 'Find funds that match your investment goals.',
  },
  '/sips': {
    title: 'My SIPs',
    subtitle: 'Overview of your recurring demo SIP plans',
  },
};

export default function DashboardLayout({
  children,
  searchQuery,
  onSearchChange,
  onOpenStartSip,
  activeSipCount,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const routeInfo = ROUTE_META[location.pathname] || ROUTE_META['/dashboard'];

  const renderNavLinks = (onNavigate) => (
    <nav aria-label="Primary navigation" className="space-y-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-accent-soft text-accent-dark font-semibold'
                  : 'text-muted hover:bg-slate-100/80 hover:text-navy-950'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </span>
            {item.to === '/sips' && (
              <span className="rounded-full bg-navy-950/5 px-2 py-0.5 text-[11px] font-semibold text-navy-900">
                {activeSipCount}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-white text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-line lg:bg-white">
        <Link
          to="/"
          title="Back to SmartSIP home"
          className="flex h-16 items-center gap-3 border-b border-line px-6 transition hover:bg-slate-50/70"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-950 text-white shadow-xs">
            <span className="text-sm font-bold tracking-tight text-emerald-400">S</span>
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-navy-950">
              SmartSIP
            </div>
            <div className="text-[11px] font-medium text-muted">Invest Smarter</div>
          </div>
        </Link>

        <div className="flex flex-1 flex-col justify-between px-4 py-5">
          <div className="space-y-6">
            <div>
              <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-muted uppercase">
                Navigation
              </p>
              {renderNavLinks(() => {})}
            </div>

            <div className="rounded-2xl border border-line bg-slate-50/80 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-navy-950">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                Guided SIP Mode
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Simulate monthly SIPs and compare illustrative returns before committing real capital.
              </p>
              <button
                type="button"
                onClick={() => onOpenStartSip()}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-navy-800 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Start a SIP
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-white px-3.5 py-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-navy-950">Ritika Sinha</span>
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent-dark">
                Sandbox
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted">Demo investor profile</p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-navy-950 text-white">
                  <span className="text-sm font-bold text-emerald-400">S</span>
                </div>
                <span className="text-sm font-bold text-navy-950">SmartSIP</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-navy-950 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-5">
              {renderNavLinks(() => setMobileMenuOpen(false))}
            </div>
            <div className="border-t border-line p-4">
              <div className="rounded-xl border border-line bg-slate-50/70 px-3.5 py-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-navy-950">Ritika Sinha</span>
                  <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent-dark">
                    Sandbox
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-muted">Demo investor profile</p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex items-center justify-center rounded-xl border border-line p-2 text-navy-900 hover:bg-slate-50 lg:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-navy-950 sm:text-xl">
                  {routeInfo.title}
                </h1>
                <p className="hidden text-xs text-muted sm:block">{routeInfo.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-end gap-2.5 sm:flex-initial">
              {location.pathname === '/dashboard' && (
                <div className="relative hidden md:block md:w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search demo funds..."
                    aria-label="Search demo mutual funds"
                    className="w-full rounded-xl border border-line bg-slate-50/70 py-2 pr-3 pl-9 text-xs text-navy-950 placeholder:text-muted outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => onOpenStartSip()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-accent-dark sm:text-sm cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Start a SIP</span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>

        <footer className="border-t border-line bg-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-navy-950">SmartSIP</span>
              <span aria-hidden="true">•</span>
              <span>Invest Smarter</span>
            </div>
            <p>Illustrative demo dashboard for Ritika Sinha • No real transactions</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
