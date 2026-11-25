import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  Cable,
  CheckCircle2,
  CloudOff,
  Code2,
  Copy,
  Database,
  EyeOff,
  Factory,
  GitBranch,
  LineChart,
  Network,
  RefreshCwOff,
  Rocket,
  Share2,
  Users,
  Workflow,
  XCircle,
} from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  BEFORE_AFTER_ROWS,
  CAPABILITY_MARKETS,
  FAILURE_POINTS,
} from '../data/marketplaceData';

interface ProblemAndArchitectureProps {
  onSelectDomainAndScroll: (domainId: string) => void;
}

function FailureIcon({ iconKey }: { iconKey: (typeof FAILURE_POINTS)[number]['iconKey'] }) {
  const cls = 'w-5 h-5 text-error';
  switch (iconKey) {
    case 'cloudOff':
      return <CloudOff className={cls} />;
    case 'split':
      return <GitBranch className={cls} />;
    case 'syncProblem':
      return <RefreshCwOff className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'eyeOff':
      return <EyeOff className={cls} />;
    case 'copy':
      return <Copy className={cls} />;
  }
}

function ArchitectureIcon({
  iconKey,
}: {
  iconKey: (typeof ARCHITECTURE_LAYERS)[number]['iconKey'];
}) {
  const cls = 'w-5 h-5';
  switch (iconKey) {
    case 'database':
      return <Database className={cls} />;
    case 'factory':
      return <Factory className={cls} />;
    case 'hub':
      return <Share2 className={cls} />;
    case 'cable':
      return <Cable className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
    case 'stats':
      return <BarChart3 className={cls} />;
  }
}

function MarketIcon({ iconKey }: { iconKey: (typeof CAPABILITY_MARKETS)[number]['iconKey'] }) {
  const cls = 'w-5 h-5 text-on-surface-variant';
  switch (iconKey) {
    case 'building':
      return <Building2 className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'network':
      return <Network className={cls} />;
    case 'workflow':
      return <Workflow className={cls} />;
    case 'chart':
      return <LineChart className={cls} />;
  }
}

export function ProblemAndArchitecture({
  onSelectDomainAndScroll,
}: ProblemAndArchitectureProps) {
  return (
    <>
      {/* SECTION 02: THE PROBLEM */}
      <section id="probleme" className="w-full px-4 md:px-6 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-primary/10">
            <div>
              <span className="font-mono text-[10px] leading-[14px] text-error uppercase tracking-[0.08em] font-semibold inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                LA CRISE SYSTÉMIQUE DE LA FRAGMENTATION
              </span>
              <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
                Votre Entreprise N&apos;est Pas Une Simple Collection d&apos;Applications.
              </h2>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-xl">
              Les organisations modernes opèrent sur des dizaines d&apos;outils cloisonnés et
              d&apos;agents IA disparates, générant paralysie opérationnelle, perte de contexte et
              dérive budgétaire.
            </p>
          </div>

          {/* 6 Failure Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
            {FAILURE_POINTS.map((item) => (
              <div
                key={item.code}
                className="p-4 rounded bg-surface-container-lowest border border-error/20 flex flex-col gap-1.5 hover:border-error/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <FailureIcon iconKey={item.iconKey} />
                  <span className="font-mono text-[10px] text-error tracking-wider">
                    {item.code}
                  </span>
                </div>
                <h3 className="text-[17px] leading-[24px] font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Before vs After Split Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
            {/* Before */}
            <div className="p-5 rounded-lg bg-surface-container-lowest border border-error/30">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[11px] font-bold text-error uppercase inline-flex items-center gap-1.5 tracking-wider">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  AVANT : CHAOS FRAGMENTÉ
                </span>
                <span className="font-mono text-[10px] text-error bg-error/10 px-2 py-0.5 rounded">
                  40+ Silos Non Reliés
                </span>
              </div>
              <div className="space-y-2.5 text-[12px] leading-[18px] text-on-surface-variant">
                {BEFORE_AFTER_ROWS.before.map((row) => (
                  <div
                    key={row.label}
                    className="p-2.5 rounded bg-surface-container-low flex items-center justify-between gap-3"
                  >
                    <span>{row.label}</span>
                    <span className="text-error font-mono text-[11px] whitespace-nowrap tabular-nums">
                      {row.metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="p-5 rounded-lg bg-surface-container-high border border-primary/40 shadow-[0_0_32px_rgba(78,222,163,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[11px] font-bold text-primary uppercase inline-flex items-center gap-1.5 tracking-wider">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  APRÈS : ASPACE MARKETPLACE UNIFIÉE
                </span>
                <span className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded">
                  Un Seul Moteur Coordonné
                </span>
              </div>
              <div className="space-y-2.5 text-[12px] leading-[18px] text-on-surface">
                {BEFORE_AFTER_ROWS.after.map((row) => {
                  const toneClass =
                    row.tone === 'primary'
                      ? 'text-primary'
                      : row.tone === 'secondary'
                        ? 'text-secondary'
                        : 'text-tertiary';
                  return (
                    <div
                      key={row.label}
                      className="p-2.5 rounded bg-surface-container-lowest flex items-center justify-between gap-3 border border-primary/20"
                    >
                      <span className={`${toneClass} font-medium`}>{row.label}</span>
                      <span className={`${toneClass} font-mono text-[11px] whitespace-nowrap`}>
                        {row.metric}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: SIX ARCHITECTURAL PILLARS */}
      <section id="architecture" className="w-full px-4 md:px-6 py-12 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
              LE SOCLE OPÉRATIONNEL UNIFIÉ
            </span>
            <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
              Un Seul Système. Chaque Espace Métier.
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-2">
              Aspace Marketplace remplace les outils dispersés par six couches d&apos;ingénierie
              conçues pour la stabilité entreprise et le déploiement à grande échelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const borderClass =
                layer.accent === 'primary'
                  ? 'border-primary/20 hover:border-primary/50'
                  : layer.accent === 'secondary'
                    ? 'border-secondary/20 hover:border-secondary/50'
                    : 'border-tertiary/20 hover:border-tertiary/50';
              const iconBgClass =
                layer.accent === 'primary'
                  ? 'bg-primary/10 text-primary'
                  : layer.accent === 'secondary'
                    ? 'bg-secondary/10 text-secondary'
                    : 'bg-tertiary/10 text-tertiary';
              const textToneClass =
                layer.accent === 'primary'
                  ? 'text-primary'
                  : layer.accent === 'secondary'
                    ? 'text-secondary'
                    : 'text-tertiary';

              return (
                <div
                  key={layer.layer}
                  className={`p-5 rounded bg-surface-container border ${borderClass} transition-all flex flex-col justify-between group`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`w-10 h-10 rounded flex items-center justify-center ${iconBgClass} group-hover:scale-105 transition-transform`}
                      >
                        <ArchitectureIcon iconKey={layer.iconKey} />
                      </span>
                      <span className={`font-mono text-[10px] ${textToneClass}`}>
                        {layer.layer}
                      </span>
                    </div>
                    <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                      {layer.title}
                    </h3>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                      {layer.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-outline-variant/30 flex justify-between font-mono text-[11px] text-on-surface-variant">
                    <span>{layer.metaLeft}</span>
                    <span className={textToneClass}>{layer.metaRight}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <a
              href="#integrations"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary hover:text-primary-fixed uppercase tracking-wider font-semibold group"
            >
              <span>Découvrir le Plan d&apos;Architecture &amp; les Spécifications Bridge</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 04: SIX CAPABILITY MARKETS */}
      <section id="ecosysteme" className="w-full px-4 md:px-6 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[10px] text-secondary uppercase tracking-[0.08em] font-semibold">
                SIX MARCHÉS DE CAPACITÉS
              </span>
              <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
                Tout Ce Dont Votre Entreprise a Besoin. Un Seul Écosystème.
              </h2>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-md">
              Combinez le catalogue Aspace avec des capacités métier certifiées prêtes à être
              activées à la demande dans vos espaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {CAPABILITY_MARKETS.map((market) => {
              const badgeClass =
                market.accent === 'primary'
                  ? 'text-primary bg-primary/10'
                  : market.accent === 'secondary'
                    ? 'text-secondary bg-secondary/10'
                    : 'text-tertiary bg-tertiary/10';
              const hoverBorder =
                market.accent === 'primary'
                  ? 'hover:border-primary/40'
                  : market.accent === 'secondary'
                    ? 'hover:border-secondary/40'
                    : 'hover:border-tertiary/40';
              const arrowTone =
                market.accent === 'primary'
                  ? 'text-primary'
                  : market.accent === 'secondary'
                    ? 'text-secondary'
                    : 'text-tertiary';

              return (
                <button
                  key={market.code}
                  type="button"
                  onClick={() => onSelectDomainAndScroll(market.targetDomain)}
                  className={`p-5 rounded bg-surface-container-lowest border border-outline-variant ${hoverBorder} transition-all flex flex-col justify-between text-left group cursor-pointer`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-mono text-[10px] px-2 py-0.5 rounded ${badgeClass}`}>
                        {market.code}
                      </span>
                      <MarketIcon iconKey={market.iconKey} />
                    </div>
                    <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                      {market.title}
                    </h3>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                      {market.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between w-full">
                    <span className="font-mono text-[11px] text-secondary">{market.cta}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 ${arrowTone} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
