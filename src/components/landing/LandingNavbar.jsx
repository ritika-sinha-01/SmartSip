import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';

export default function LandingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-200 ${
        isScrolled
          ? 'border-b border-[#202923]/10 bg-[#F7F7F3]/90 backdrop-blur-md shadow-[0_8px_24px_-20px_rgba(32,41,35,0.35)]'
          : 'border-b border-transparent bg-[#F7F7F3]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#202923] transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#202923] text-sm font-bold tracking-tight text-[#E6ECE5]">
            S
          </span>
          <span className="text-base font-bold tracking-tight text-[#202923]">SmartSIP</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label="Landing navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#features"
            className="text-sm font-medium text-[#202923]/75 transition-colors hover:text-[#426B50]"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-[#202923]/75 transition-colors hover:text-[#426B50]"
          >
            How It Works
          </a>
          <Link
            to="/explore"
            className="text-sm font-medium text-[#202923]/75 transition-colors hover:text-[#426B50]"
          >
            Explore Funds
          </Link>
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="hidden items-center gap-1.5 rounded-xl bg-[#202923] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-all duration-200 hover:bg-[#426B50] sm:inline-flex sm:text-sm"
          >
            Open Dashboard
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-xl border border-[#202923]/15 bg-[#FFFFFF] p-2 text-[#202923] transition hover:bg-[#E6ECE5]/60 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#202923]/10 bg-[#FFFFFF] px-4 py-4 md:hidden">
          <nav aria-label="Mobile landing navigation" className="flex flex-col space-y-1">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#202923] hover:bg-[#F7F7F3]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#202923] hover:bg-[#F7F7F3]"
            >
              How It Works
            </a>
            <Link
              to="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#202923] hover:bg-[#F7F7F3]"
            >
              Explore Funds
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#426B50] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#202923]"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
