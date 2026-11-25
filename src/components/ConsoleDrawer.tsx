import { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Rocket, Trash2, X } from 'lucide-react';
import {
  DEPARTMENT_MODULES,
  type BillingCycle,
} from '../data/marketplaceData';
import { computeStackSummary, formatEuroPrice } from '../utils/marketplace';

interface ConsoleDrawerProps {
  open: boolean;
  onClose: () => void;
  deployedModuleIds: string[];
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onToggleModule: (moduleId: string) => void;
  onClearModules: () => void;
  onOpenDemo: (plan?: string) => void;
}

export function ConsoleDrawer({
  open,
  onClose,
  deployedModuleIds,
  billingCycle,
  onChangeBillingCycle,
  onToggleModule,
  onClearModules,
  onOpenDemo,
}: ConsoleDrawerProps) {
  const [provisionedId, setProvisionedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const summary = computeStackSummary(deployedModuleIds, DEPARTMENT_MODULES, billingCycle);
  const availableModules = DEPARTMENT_MODULES.filter((m) => !deployedModuleIds.includes(m.id));

  const handleProvision = () => {
    if (summary.modules.length === 0) return;
    const ref = `ASP-${Math.floor(100000 + Math.random() * 899999)}`;
    setProvisionedId(ref);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="console-drawer-title"
    >
      <div className="w-full max-w-lg bg-surface-container-low border-l border-primary/25 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 bg-surface-container border-b border-primary/15 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] text-primary uppercase tracking-wider">
              ASPACE CONSOLE // STACK BUILDER
            </div>
            <h2
              id="console-drawer-title"
              className="text-[18px] leading-[24px] font-semibold text-on-surface mt-0.5"
            >
              Votre Espace Aspace ({summary.modules.length} module
              {summary.modules.length > 1 ? 's' : ''})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la console Aspace"
            className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Billing cycle switcher inside drawer */}
          <div className="flex items-center justify-between p-3 rounded bg-surface-container border border-outline-variant/60">
            <span className="font-mono text-[11px] text-on-surface-variant">
              Cycle de facturation
            </span>
            <div className="inline-flex p-0.5 rounded bg-surface-container-lowest border border-outline-variant font-mono text-[10px]">
              <button
                type="button"
                onClick={() => onChangeBillingCycle('monthly')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant'
                }`}
              >
                Mensuel
              </button>
              <button
                type="button"
                onClick={() => onChangeBillingCycle('annual')}
                className={`px-2.5 py-1 rounded cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant'
                }`}
              >
                Annuel (-20 %)
              </button>
            </div>
          </div>

          {/* Provisioned confirmation banner */}
          {provisionedId && (
            <div className="p-3.5 rounded bg-primary/10 border border-primary/40 flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-[12px] leading-[18px]">
                <div className="font-mono text-[11px] font-semibold text-primary">
                  SANDBOX PROVISIONNÉ • {provisionedId}
                </div>
                <p className="text-on-surface mt-0.5">
                  Votre espace de démonstration ({summary.modules.length} modules) est configuré.
                  Réservez un passage en production avec nos architectes.
                </p>
              </div>
            </div>
          )}

          {/* Active Modules List */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                Modules sélectionnés
              </span>
              {summary.modules.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClearModules();
                    setProvisionedId(null);
                  }}
                  className="font-mono text-[10px] text-error hover:underline cursor-pointer"
                >
                  Vider la sélection
                </button>
              )}
            </div>

            {summary.modules.length === 0 ? (
              <div className="p-5 rounded bg-surface-container-lowest border border-outline-variant text-center text-[12px] text-on-surface-variant">
                Aucun module déployé pour le moment. Ajoutez un module ci-dessous pour estimer votre
                espace Aspace.
              </div>
            ) : (
              <ul className="space-y-2">
                {summary.modules.map((mod) => (
                  <li
                    key={mod.id}
                    className="p-3 rounded bg-surface-container-lowest border border-primary/20 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-on-surface">{mod.name}</div>
                      <div className="font-mono text-[10px] text-on-surface-variant">
                        {mod.aiRatio} • {mod.footerTag}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[12px] text-primary tabular-nums">
                        {formatEuroPrice(mod.monthlyPrice)}/m
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleModule(mod.id);
                          setProvisionedId(null);
                        }}
                        aria-label={`Retirer ${mod.name} de la console`}
                        className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Quick Add Remaining Modules */}
          {availableModules.length > 0 && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mb-2">
                Ajouter depuis le catalogue
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availableModules.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      onToggleModule(mod.id);
                      setProvisionedId(null);
                    }}
                    className="p-2.5 rounded bg-surface-container border border-outline-variant hover:border-primary/40 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-[12px] font-medium text-on-surface truncate">
                        {mod.name}
                      </div>
                      <div className="font-mono text-[10px] text-on-surface-variant tabular-nums">
                        +{formatEuroPrice(mod.monthlyPrice)}/m
                      </div>
                    </div>
                    <Plus className="w-3.5 h-3.5 text-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & CTA */}
        <div className="p-5 bg-surface-container border-t border-primary/15 space-y-3">
          <div className="space-y-1 font-mono text-[11px] tabular-nums">
            <div className="flex justify-between text-on-surface-variant">
              <span>Estimation mensuelle ({billingCycle === 'annual' ? 'annuel' : 'mensuel'})</span>
              <span className="text-[16px] font-bold text-primary">
                {formatEuroPrice(summary.effectiveMonthlyTotal)} / mois
              </span>
            </div>
            {summary.annualSavings > 0 && (
              <div className="flex justify-between text-[10px] text-tertiary">
                <span>Économie annuelle appliquée (-20 %)</span>
                <span>-{formatEuroPrice(summary.annualSavings)} / an</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={summary.modules.length === 0}
              onClick={handleProvision}
              className="py-2.5 px-3 rounded bg-primary text-on-primary font-mono text-[11px] font-semibold hover:bg-primary-fixed disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Provisionner Sandbox</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDemo(`Stack personnalisé (${summary.modules.length} modules)`);
              }}
              className="py-2.5 px-3 rounded bg-surface-container-high border border-outline-variant hover:border-secondary text-on-surface font-mono text-[11px] font-semibold cursor-pointer"
            >
              Parler à un Architecte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
