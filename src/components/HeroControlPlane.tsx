import {
  ArrowRight,
  Bot,
  Calendar,
  Check,
  Compass,
  FlaskConical,
  Gavel,
  GitFork,
  Headphones,
  Landmark,
  Network,
  Plus,
  Rocket,
  Route,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import {
  BRIDGE_STATUS_NODES,
  CONTROL_PLANE_DOMAINS,
  type ControlPlaneDomain,
} from '../data/marketplaceData';

interface HeroControlPlaneProps {
  activeDomainId: string;
  onSelectDomain: (domainId: string) => void;
  deployedModuleIds: string[];
  onToggleModule: (moduleId: string) => void;
  onOpenConsole: () => void;
  onOpenDemo: (plan?: string) => void;
}

function DomainIcon({
  iconKey,
  className,
}: {
  iconKey: ControlPlaneDomain['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'finance':
      return <Landmark className={className} />;
    case 'gtm':
      return <Rocket className={className} />;
    case 'talent':
      return <Users className={className} />;
    case 'legal':
      return <Gavel className={className} />;
    case 'it':
      return <Network className={className} />;
    case 'logistics':
      return <Truck className={className} />;
    case 'rd':
      return <FlaskConical className={className} />;
    case 'support':
      return <Headphones className={className} />;
  }
}

export function HeroControlPlane({
  activeDomainId,
  onSelectDomain,
  deployedModuleIds,
  onToggleModule,
  onOpenConsole,
  onOpenDemo,
}: HeroControlPlaneProps) {
  const activeDomain =
    CONTROL_PLANE_DOMAINS.find((d) => d.id === activeDomainId) ?? CONTROL_PLANE_DOMAINS[0];

  const getToneClass = (tone: ControlPlaneDomain['statusTone']) => {
    switch (tone) {
      case 'primary':
        return 'text-primary';
      case 'secondary':
        return 'text-secondary';
      case 'tertiary':
        return 'text-tertiary';
      default:
        return 'text-on-surface-variant';
    }
  };

  return (
    <section
      id="top"
      className="relative w-full px-4 md:px-6 py-6 md:py-8 overflow-hidden bg-surface-container-lowest"
    >
      {/* Ambient Bio-Luminescent Backlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-primary/12 via-secondary/6 to-transparent blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container border border-primary/20 shadow-[0_0_12px_rgba(78,222,163,0.15)] mb-3">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="font-mono text-[10px] leading-[14px] text-primary tracking-[0.08em] uppercase">
            ASPACE MARKETPLACE × ÉCOSYSTÈME D&apos;ENTREPRISE • CORE v4.2
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-[32px] leading-[40px] sm:text-[46px] sm:leading-[54px] md:text-[54px] md:leading-[60px] font-bold tracking-[-0.03em] text-on-surface max-w-5xl text-balance">
          Votre Marketplace. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-on-surface via-primary to-secondary bg-clip-text text-transparent">
            Conçue pour Opérer.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-[14px] md:text-[15px] leading-[22px] text-on-surface-variant max-w-3xl mt-3">
          La place de marché IA-Native pour les entreprises modernes. Découvrez des modules certifiés,
          assemblez vos équipes hybrides, connectez vos outils existants et orchestrez chaque
          opération métier sur un seul socle intelligent.
        </p>

        {/* 3 Immediate Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 w-full max-w-4xl mt-4">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded bg-surface-container-low border border-primary/15 text-left">
            <GitFork className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] leading-[16px] text-on-surface font-semibold">
                1. Assemblez votre Espace
              </div>
              <div className="text-[12px] leading-[18px] text-on-surface-variant">
                Ontologie métier &amp; blueprints modulaires
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded bg-surface-container-low border border-secondary/15 text-left">
            <Bot className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] leading-[16px] text-on-surface font-semibold">
                2. Déployez vos Modules IA
              </div>
              <div className="text-[12px] leading-[18px] text-on-surface-variant">
                Agents autonomes + supervision humaine
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded bg-surface-container-low border border-tertiary/15 text-left">
            <Zap className="w-5 h-5 text-tertiary shrink-0" aria-hidden="true" />
            <div>
              <div className="font-mono text-[11px] leading-[16px] text-on-surface font-semibold">
                3. Opérez &amp; Scalez
              </div>
              <div className="text-[12px] leading-[18px] text-on-surface-variant">
                Pipelines déterministes &amp; synchro instantanée
              </div>
            </div>
          </div>
        </div>

        {/* CTA Group */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          <a
            href="#control-plane"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary text-on-primary font-mono text-[13px] leading-[18px] font-semibold shadow-[0_0_24px_rgba(78,222,163,0.35)] hover:bg-primary-fixed transition-all hover:scale-[1.02] whitespace-nowrap"
          >
            <span>Explorer la Marketplace</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#factory"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-surface-container-high border border-outline-variant hover:border-primary/40 text-on-surface font-mono text-[13px] leading-[18px] font-medium transition-all whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-secondary" aria-hidden="true" />
            <span>Construire votre Espace</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDemo('Architecture')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-on-surface-variant hover:text-on-surface font-mono text-[11px] leading-[16px] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Réserver une Démo Architecture</span>
          </button>
        </div>

        {/* HIGH-DENSITY INTERACTIVE MARKETPLACE CONTROL PLANE */}
        <div
          id="control-plane"
          data-testid="control-plane"
          className="w-full max-w-7xl mt-6 text-left rounded-lg bg-surface-container-lowest border border-primary/20 shadow-[0_16px_48px_-8px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Control Header Bar */}
          <div className="min-h-10 py-1.5 bg-surface-container px-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-primary/10">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-error/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-container/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
              </div>
              <span className="font-mono text-[10px] leading-[14px] text-on-surface-variant">
                aspace::cluster::eu-west-08 // bus-marketplace-actif
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] leading-[14px] text-on-surface-variant tabular-nums">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                {activeDomain.opsPerSec}
              </span>
              <span className="text-outline hidden sm:inline">|</span>
              <span className="hidden sm:inline">99,98 % fiabilité</span>
              <span className="text-outline">|</span>
              <span className="text-secondary font-semibold">{activeDomain.latencyMs}</span>
            </div>
          </div>

          {/* Simulator Multi-pane Core */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] bg-surface-container-lowest">
            {/* Col 1: 8 Active Marketplace Verticals (3 cols) */}
            <div className="lg:col-span-3 bg-surface-container-low p-3.5 border-b lg:border-b-0 lg:border-r border-primary/10 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-outline-variant/30">
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-primary font-semibold">
                    8 Espaces Actifs
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant">
                    EN LIGNE
                  </span>
                </div>

                <ul className="space-y-1" role="tablist" aria-label="Domaines actifs Aspace">
                  {CONTROL_PLANE_DOMAINS.map((domain) => {
                    const isSelected = domain.id === activeDomain.id;
                    return (
                      <li key={domain.id}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => onSelectDomain(domain.id)}
                          className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-[12px] leading-[18px] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-surface-container text-primary border border-primary/25 font-medium'
                              : 'hover:bg-surface-container/70 text-on-surface border border-transparent'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0 truncate">
                            <DomainIcon
                              iconKey={domain.iconKey}
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-primary' : getToneClass(domain.statusTone)
                              }`}
                            />
                            <span className="truncate">{domain.name}</span>
                          </span>
                          <span
                            className={`font-mono text-[10px] shrink-0 ml-2 ${getToneClass(
                              domain.statusTone,
                            )}`}
                          >
                            {domain.status}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Runtime Allocation */}
              <div className="pt-3 border-t border-outline-variant/30">
                <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                  Allocation Runtime
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden mt-1.5 flex">
                  <div
                    className="bg-primary transition-all duration-300"
                    style={{ width: `${activeDomain.allocation.synthetic}%` }}
                    title="Agents IA"
                  />
                  <div
                    className="bg-secondary transition-all duration-300"
                    style={{ width: `${activeDomain.allocation.human}%` }}
                    title="Supervision Humaine"
                  />
                  <div
                    className="bg-tertiary transition-all duration-300"
                    style={{ width: `${activeDomain.allocation.mesh}%` }}
                    title="Connecteurs Bridge"
                  />
                </div>
                <div className="flex justify-between text-[10px] text-on-surface-variant font-mono mt-1.5 tabular-nums">
                  <span>{activeDomain.allocation.synthetic}% IA</span>
                  <span>{activeDomain.allocation.human}% Humain</span>
                  <span>{activeDomain.allocation.mesh}% Mesh</span>
                </div>
              </div>
            </div>

            {/* Col 2: Mission Canvas (6 cols) */}
            <div className="lg:col-span-6 p-3.5 flex flex-col justify-between gap-3.5 bg-surface-container-lowest relative biome-micro-grid">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Route className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold text-on-surface uppercase tracking-wider">
                      Flux Multi-Agents : {activeDomain.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-secondary bg-surface-container-high px-2 py-0.5 rounded">
                    CANVAS // WORKFLOW : ACTIF
                  </span>
                </div>

                {/* Live Modules Stream */}
                <div className="grid grid-cols-1 gap-2">
                  {activeDomain.streams.map((stream) => {
                    const isDeployed = deployedModuleIds.includes(stream.moduleId);
                    const borderTone =
                      stream.accent === 'primary'
                        ? 'border-primary/20'
                        : stream.accent === 'secondary'
                          ? 'border-secondary/20'
                          : 'border-outline-variant';
                    const dotTone =
                      stream.accent === 'primary'
                        ? 'bg-primary animate-pulse'
                        : stream.accent === 'secondary'
                          ? 'bg-secondary animate-pulse'
                          : 'bg-tertiary';
                    const badgeTone =
                      stream.accent === 'primary'
                        ? 'text-primary bg-primary/10'
                        : stream.accent === 'secondary'
                          ? 'text-secondary bg-secondary/10'
                          : 'text-tertiary bg-tertiary/10';

                    return (
                      <div
                        key={stream.id}
                        className={`p-2.5 rounded bg-surface-container border ${borderTone} flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm`}
                      >
                        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 mt-1.5 sm:mt-0 ${dotTone}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="font-mono text-[11px] leading-[16px] text-on-surface font-semibold truncate">
                              {stream.agentName}
                            </div>
                            <div className="text-[11px] leading-[16px] text-on-surface-variant">
                              {stream.task}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded whitespace-nowrap ${badgeTone}`}
                          >
                            {stream.statusLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleModule(stream.moduleId)}
                            aria-label={`${isDeployed ? 'Retirer' : 'Déployer'} ${stream.agentName}`}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              isDeployed
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface-container-high text-on-surface-variant hover:text-primary border border-outline-variant/60'
                            }`}
                          >
                            {isDeployed ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>Actif</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Déployer</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Telemetry Mini Graph */}
                <div className="mt-3.5 p-2.5 rounded bg-surface-container-low border border-primary/10">
                  <div className="flex justify-between items-center mb-1.5 text-[10px] font-mono text-on-surface-variant">
                    <span>TÉLÉMÉTRIE : DÉBIT DU BUS MARKETPLACE (24H)</span>
                    <span className="text-primary font-medium tabular-nums">
                      {activeDomain.efficiencyDelta}
                    </span>
                  </div>
                  <svg
                    className="w-full h-16 text-primary"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 400 64"
                    aria-hidden="true"
                  >
                    <path d={activeDomain.sparklineFill} fill="currentColor" fillOpacity="0.12" />
                    <path
                      d={activeDomain.sparklinePath}
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              {/* Terminal Dispatch Buffer */}
              <div className="relative z-10 bg-surface-container-lowest p-2.5 rounded border border-outline-variant font-mono text-[11px] leading-[16px] text-on-surface-variant flex items-center justify-between gap-2">
                <div className="truncate">
                  <span className="text-secondary">aspace::dispatch&gt;</span>{' '}
                  <span>{activeDomain.terminalLine}</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenConsole}
                  className="text-[10px] text-primary hover:underline shrink-0 cursor-pointer"
                >
                  Console →
                </button>
              </div>
            </div>

            {/* Col 3: Universal Bridge Grid (3 cols) */}
            <div className="lg:col-span-3 bg-surface-container-low p-3.5 border-t lg:border-t-0 lg:border-l border-primary/10 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-outline-variant/30">
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-secondary font-semibold">
                    Pont Universel
                  </span>
                  <span className="font-mono text-[10px] text-primary tabular-nums">24/24 UP</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  {BRIDGE_STATUS_NODES.map((node) => (
                    <div
                      key={node.name}
                      className="p-2 rounded bg-surface-container flex items-center justify-between border border-outline-variant/25"
                    >
                      <span className="truncate text-on-surface">{node.name}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ml-1 ${
                          node.tone === 'primary' ? 'bg-primary' : 'bg-secondary'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-2.5 rounded bg-surface-container border border-primary/15">
                <div className="font-mono text-[10px] text-secondary font-semibold uppercase tracking-wider">
                  Synchro Zéro-Dérive
                </div>
                <p className="text-[11px] leading-[16px] text-on-surface-variant mt-1">
                  Le schéma ontologique unifié garantit une synchronisation bidirectionnelle avec
                  atomicité certifiée sur toute la marketplace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
