import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

export default function LandingFooter() {
  return (
    <footer className="border-t border-[#202923]/10 bg-[#202923] text-[#F7F7F3]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand & Disclaimer */}
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#426B50] text-sm font-bold text-[#FFFFFF]">
                S
              </span>
              <span className="text-base font-bold tracking-tight text-[#FFFFFF]">
                SmartSIP
              </span>
            </Link>
            <p className="max-w-md text-xs leading-relaxed text-[#F7F7F3]/75">
              SmartSIP is an illustrative demo experience. Fund information, returns and
              transactions are simulated. No real investments or payments are executed.
            </p>
          </div>

          {/* Product Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#B7A98B] uppercase">
              Product
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#F7F7F3]/80">
              <li>
                <Link to="/dashboard" className="transition hover:text-[#FFFFFF]">
                  Wealth Dashboard
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition hover:text-[#FFFFFF]">
                  Explore Mutual Funds
                </Link>
              </li>
              <li>
                <Link to="/sips" className="transition hover:text-[#FFFFFF]">
                  My SIPs
                </Link>
              </li>
            </ul>
          </div>

          {/* Sections & Repository */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#B7A98B] uppercase">
              Resources
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#F7F7F3]/80">
              <li>
                <a href="#how-it-works" className="transition hover:text-[#FFFFFF]">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="transition hover:text-[#FFFFFF]">
                  Features
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FFFFFF]"
                >
                  GitHub Repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#F7F7F3]/12 pt-6 text-xs text-[#F7F7F3]/65 sm:flex-row sm:items-center">
          <span>SmartSIP • Guided Mutual Fund SIP Prototype</span>
          <span>Demo experience built for Ritika Sinha • No real transactions</span>
        </div>
      </div>
    </footer>
  );
}
