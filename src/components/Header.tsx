import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AspaceLogo } from './AspaceLogo';

interface HeaderProps {
  deployedCount: number;
  onOpenConsole: () => void;
  onOpenDemo: (plan?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Plateforme', href: '#control-plane' },
  { label: 'Écosystème', href: '#ecosysteme' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Modules', href: '#modules' },
  { label: 'Intégrations', href: '#integrations' },
  { label: 'Tarifs', href: '#tarifs' },
];

export function Header({ deployedCount, onOpenConsole, onOpenDemo }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.6)] border-b border-primary/10">
      <div className="h-16 w-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Lockup */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <AspaceLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <div className="flex flex-col leading-none min-w-0">
              <span className="text-[14px] sm:text-[16px] md:text-[18px] leading-[20px] sm:leading-[22px] uppercase tracking-tight text-on-surface font-semibold whitespace-nowrap truncate">
                ASPACE MARKETPLACE
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] leading-[13px] sm:leading-[14px] text-secondary tracking-[0.06em] sm:tracking-[0.08em] uppercase whitespace-nowrap truncate">
                PLACE DE MARCHÉ // CORE v4.2
              </span>
            </div>
          </a>
        </div>

        {/* Center Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] leading-[16px] tracking-[0.05em] uppercase text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-high border border-primary/15">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="font-mono text-[10px] leading-[14px] text-primary tracking-[0.06em] uppercase whitespace-nowrap">
              SYSTÈME OPÉRATIONNEL
            </span>
          </div>

          <a
            href="#modules"
            className="hidden lg:inline-flex items-center px-3 py-1.5 rounded font-mono text-[11px] leading-[16px] text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all whitespace-nowrap shrink-0"
          >
            Explorer le Catalogue
          </a>

          <button
            type="button"
            onClick={onOpenConsole}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-primary-container text-on-primary-container font-mono text-[10px] sm:text-[11px] leading-[16px] font-semibold hover:bg-primary hover:text-on-primary shadow-[0_0_16px_rgba(16,185,129,0.35)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="sm:hidden">Console</span>
            <span className="hidden sm:inline">Lancer la Console</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded bg-on-primary-container/20 text-[10px] tabular-nums">
              {deployedCount}
            </span>
            <span className="hidden sm:inline" aria-hidden="true">
              →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDemo('Professionnel')}
            aria-label="Profil opérateur et accès démo"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-high border border-primary/30 text-primary font-mono text-[11px] font-semibold hover:border-primary transition-colors cursor-pointer shrink-0"
            title="Espace Opérateur — Demander une démo"
          >
            AS
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary/40 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-low border-t border-primary/15 px-4 py-4 space-y-3 shadow-2xl">
          <nav aria-label="Navigation mobile" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded bg-surface-container font-mono text-[11px] uppercase tracking-wider text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo('Professionnel');
              }}
              className="flex-1 py-2 px-3 rounded bg-surface-container-high border border-outline-variant text-on-surface font-mono text-[11px] font-medium cursor-pointer"
            >
              Réserver une Démo
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsole();
              }}
              className="flex-1 py-2 px-3 rounded bg-primary text-on-primary font-mono text-[11px] font-semibold cursor-pointer"
            >
              Console ({deployedCount}) →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
