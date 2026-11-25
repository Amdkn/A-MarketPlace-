import {
  ArrowRight,
  Check,
  Gauge,
  Headphones,
  Lock,
  Puzzle,
  Shield,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  FOOTER_COLUMNS,
  PRICING_TIERS,
  type BillingCycle,
  type PricingTier,
} from '../data/marketplaceData';
import { computePlanPrice, formatEuroPrice } from '../utils/marketplace';
import { AspaceLogo } from './AspaceLogo';

interface PricingAndCtaProps {
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onSelectPlan: (tier: PricingTier) => void;
  onOpenConsole: () => void;
  onOpenDemo: (plan?: string) => void;
}

export function PricingAndCta({
  billingCycle,
  onChangeBillingCycle,
  onSelectPlan,
  onOpenConsole,
  onOpenDemo,
}: PricingAndCtaProps) {
  const extraSpacePrice = computePlanPrice(250, billingCycle);
  const extraClusterPrice = computePlanPrice(400, billingCycle);

  return (
    <>
      {/* SECTION 10: PRICING & COMPOSABLE MODELS */}
      <section id="tarifs" className="w-full px-4 md:px-6 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-7">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
              TARIFICATION TRANSPARENTE &amp; MODULAIRE
            </span>
            <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
              Commencez Petit. Assemblez Votre Espace. Scalez Sans Limites.
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-2">
              Combinez accès à la marketplace Aspace, espaces isolés et clusters d&apos;agents
              calibrés exactement à votre cadence opérationnelle.
            </p>

            {/* Billing Period Toggle */}
            <div
              role="group"
              aria-label="Fréquence de facturation"
              className="inline-flex items-center p-1 rounded bg-surface-container border border-outline-variant mt-4"
            >
              <button
                type="button"
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => onChangeBillingCycle('monthly')}
                className={`px-3 py-1 rounded font-mono text-[11px] transition-colors cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-surface-container-highest text-on-surface font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Mensuel
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === 'annual'}
                onClick={() => onChangeBillingCycle('annual')}
                className={`px-3 py-1 rounded font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-surface-container-highest text-on-surface font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span>Annuel</span>
                <span className="text-[10px] text-primary px-1.5 py-0.5 rounded bg-primary/10">
                  -20 %
                </span>
              </button>
            </div>
          </div>

          {/* 3 Tier Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PRICING_TIERS.map((tier) => {
              const effectivePrice = computePlanPrice(tier.monthlyPrice, billingCycle);
              const formattedPrice = formatEuroPrice(effectivePrice);

              const cardStyle = tier.featured
                ? 'bg-surface-container border-2 border-primary shadow-[0_0_32px_rgba(78,222,163,0.15)] relative'
                : 'bg-surface-container-lowest border border-outline-variant';

              const codeTone =
                tier.accent === 'primary'
                  ? 'text-primary'
                  : tier.accent === 'secondary'
                    ? 'text-secondary'
                    : 'text-on-surface-variant';

              const checkTone = tier.accent === 'secondary' ? 'text-secondary' : 'text-primary';

              const buttonStyle = tier.featured
                ? 'bg-primary text-on-primary hover:bg-primary-fixed shadow-[0_0_16px_rgba(78,222,163,0.3)]'
                : tier.accent === 'secondary'
                  ? 'bg-surface-container-high border border-outline-variant hover:border-secondary text-on-surface'
                  : 'bg-surface-container-high border border-outline-variant hover:border-primary text-on-surface';

              return (
                <div
                  key={tier.id}
                  data-testid={`pricing-card-${tier.id}`}
                  className={`p-5 rounded-lg flex flex-col justify-between ${cardStyle}`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-on-primary font-mono text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <div className={`font-mono text-[10px] uppercase ${codeTone}`}>{tier.code}</div>
                    <h3 className="text-[24px] leading-[32px] font-bold text-on-surface mt-1">
                      {tier.name}
                    </h3>

                    <div className="mt-3.5 flex items-baseline gap-1.5">
                      <span
                        className={`font-mono text-[24px] leading-[30px] font-bold tabular-nums ${
                          tier.featured ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {formattedPrice}
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        {tier.priceSuffix}
                      </span>
                    </div>

                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                      {tier.description}
                    </p>

                    <ul className="space-y-2 mt-4 text-[12px] leading-[18px]">
                      {tier.features.map((feat) => (
                        <li
                          key={feat.label}
                          className={`flex items-center gap-2 ${
                            feat.included ? 'text-on-surface' : 'text-on-surface-variant/70'
                          }`}
                        >
                          {feat.included ? (
                            <Check className={`w-4 h-4 shrink-0 ${checkTone}`} aria-hidden="true" />
                          ) : (
                            <X className="w-4 h-4 shrink-0 text-outline" aria-hidden="true" />
                          )}
                          <span>{feat.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier)}
                    className={`w-full mt-6 py-2.5 px-4 text-center rounded font-mono text-[11px] font-semibold transition-all cursor-pointer ${buttonStyle}`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Composable Add-on Units */}
          <div className="mt-5 p-3.5 rounded bg-surface-container border border-primary/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Puzzle className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold text-on-surface">
                Modules Additionnels Composables :
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-on-surface-variant tabular-nums">
              <span>
                Espace supplémentaire :{' '}
                <strong className="text-on-surface">{formatEuroPrice(extraSpacePrice)}/mois</strong>
              </span>
              <span aria-hidden="true">•</span>
              <span>
                Cluster (+10 agents) :{' '}
                <strong className="text-on-surface">
                  {formatEuroPrice(extraClusterPrice)}/mois
                </strong>
              </span>
              <span aria-hidden="true">•</span>
              <span>
                Passerelle Connecteur Privé : <strong className="text-on-surface">À la demande</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CONVERSION CTA */}
      <section className="w-full px-4 md:px-6 py-12 bg-surface-container-lowest relative overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-5xl mx-auto rounded-xl bg-surface-container p-6 md:p-10 border-2 border-primary/30 shadow-[0_0_64px_rgba(78,222,163,0.15)] text-center relative z-10">
          <div className="w-16 h-16 mx-auto mb-4 p-2 rounded-xl bg-surface-container-lowest border border-primary/30 shadow-md flex items-center justify-center">
            <AspaceLogo className="w-12 h-12" />
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold mb-1.5">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span>ASPACE MARKETPLACE CORE v4.2 PRÊT AU DÉPLOIEMENT</span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] md:text-[44px] leading-[36px] sm:leading-[44px] md:leading-[52px] font-bold text-on-surface tracking-[-0.03em] max-w-3xl mx-auto mt-1 text-balance">
            Votre Entreprise Est Prête Pour Sa Nouvelle Marketplace Opérationnelle.
          </h2>

          <p className="text-[15px] md:text-[16px] leading-[24px] text-on-surface-variant max-w-2xl mx-auto mt-3.5">
            Concevez votre espace. Assemblez vos modules IA. Connectez tout votre écosystème.
            Bâtissez une organisation qui opère comme une intelligence coordonnée.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={onOpenConsole}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-mono text-[13px] font-bold shadow-[0_0_32px_rgba(78,222,163,0.4)] hover:bg-primary-fixed transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Commencer à Construire</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onOpenDemo('Entreprise Core')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded bg-surface-container-high border border-outline-variant hover:border-primary/50 text-on-surface font-mono text-[13px] font-semibold transition-all cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-secondary" aria-hidden="true" />
              <span>Planifier une Démo Architecture</span>
            </button>
          </div>

          <div className="pt-5 mt-6 border-t border-outline-variant/30 flex flex-wrap items-center justify-center gap-5 font-mono text-[10px] text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Certifié SOC2 Type II
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Conforme RGPD Europe
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Garantie 99,99 % Uptime
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Isolation Enclave Bancaire
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-surface-container-low border-t border-primary/10">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-2">
                <span className="font-mono text-[11px] text-primary uppercase tracking-wider font-semibold">
                  {col.title}
                </span>
                <div className="flex flex-col gap-1.5">
                  {col.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-[12px] leading-[18px] text-on-surface-variant hover:text-on-surface transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-surface-container-lowest/60 p-3.5 rounded border border-outline-variant/30">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] text-primary tracking-wider tabular-nums">
                24/24 Services Opérationnels • Latence Globale 14ms • Hash Noyau #ASP-8821
              </span>
            </div>
            <span className="font-mono text-[10px] text-on-surface-variant text-center md:text-right">
              © 2025 ASPACE MARKETPLACE SAS. TOUS DROITS RÉSERVÉS. SOCLE OPÉRATIONNEL AUTONOME.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
