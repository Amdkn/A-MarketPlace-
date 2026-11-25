import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Copy,
  CreditCard,
  GitGraph,
  Megaphone,
  MessageSquare,
  Package,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import {
  ASSEMBLY_STEPS,
  BLUEPRINTS,
  DEPARTMENT_MODULES,
  type BlueprintSpec,
  type MarketplaceModule,
} from '../data/marketplaceData';

interface FactoryAndModulesProps {
  deployedModuleIds: string[];
  onToggleModule: (moduleId: string) => void;
  onDeployBlueprint: (blueprint: BlueprintSpec) => void;
}

function ModuleIcon({
  iconKey,
  accent,
}: {
  iconKey: MarketplaceModule['iconKey'];
  accent: MarketplaceModule['accent'];
}) {
  const tone =
    accent === 'primary'
      ? 'text-primary'
      : accent === 'secondary'
        ? 'text-secondary'
        : 'text-tertiary';
  const cls = `w-5 h-5 ${tone}`;

  switch (iconKey) {
    case 'campaign':
      return <Megaphone className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    case 'payments':
      return <CreditCard className={cls} />;
    case 'badge':
      return <BadgeCheck className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'inventory':
      return <Package className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'forum':
      return <MessageSquare className={cls} />;
  }
}

function renderYamlLine(line: string, index: number) {
  if (line.trim().startsWith('#')) {
    return (
      <div key={index} className="text-secondary">
        {line}
      </div>
    );
  }
  const commentIdx = line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const colonIdx = codePart.indexOf(':');
  if (colonIdx > -1) {
    const keyPart = codePart.slice(0, colonIdx + 1);
    const valPart = codePart.slice(colonIdx + 1);
    const indentLen = keyPart.length - keyPart.trimStart().length;
    const keyColor =
      indentLen === 0 ? 'text-primary' : indentLen <= 4 ? 'text-secondary' : 'text-tertiary';
    return (
      <div key={index}>
        <span className={keyColor}>{keyPart}</span>
        <span className="text-on-surface-variant">{valPart}</span>
        {commentPart && <span className="text-outline">{commentPart}</span>}
      </div>
    );
  }

  return (
    <div key={index} className="text-on-surface-variant">
      {line}
    </div>
  );
}

export function FactoryAndModules({
  deployedModuleIds,
  onToggleModule,
  onDeployBlueprint,
}: FactoryAndModulesProps) {
  const [activeBlueprintId, setActiveBlueprintId] = useState<BlueprintSpec['id']>('saas');
  const [copiedYaml, setCopiedYaml] = useState(false);

  const activeBlueprint =
    BLUEPRINTS.find((bp) => bp.id === activeBlueprintId) ?? BLUEPRINTS[0];

  const handleCopyYaml = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(activeBlueprint.yaml).catch(() => {});
    }
    setCopiedYaml(true);
    window.setTimeout(() => setCopiedYaml(false), 1800);
  };

  return (
    <>
      {/* SECTION 05: DOMAIN FACTORY / BLUEPRINTS */}
      <section id="factory" className="w-full px-4 md:px-6 py-12 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
              L&apos;ATELIER DÉTERMINISTE
            </span>
            <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
              Ne Gérez Plus Seulement Vos Outils. Assemblez Votre Structure.
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-2">
              Modélisez votre organisation avec une précision logicielle. Assemblez vos modules
              Aspace, assignez vos agents, vérifiez les règles de conformité et exportez des
              modèles reproductibles.
            </p>
          </div>

          {/* 6-Step Visual Assembly Workflow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 mb-8">
            {ASSEMBLY_STEPS.map((item) => {
              const borderTone =
                item.accent === 'primary'
                  ? 'border-primary/20'
                  : item.accent === 'secondary'
                    ? 'border-secondary/20'
                    : 'border-tertiary/20';
              const textTone =
                item.accent === 'primary'
                  ? 'text-primary'
                  : item.accent === 'secondary'
                    ? 'text-secondary'
                    : 'text-tertiary';

              return (
                <div
                  key={item.step}
                  className={`p-3 rounded bg-surface-container border ${borderTone} flex flex-col justify-between`}
                >
                  <div>
                    <span className={`font-mono text-[10px] font-bold ${textTone}`}>
                      {item.step}
                    </span>
                    <h3 className="font-mono text-[12px] font-semibold text-on-surface mt-1">
                      {item.title}
                    </h3>
                    <p className="text-[11px] leading-[16px] text-on-surface-variant mt-1">
                      {item.description}
                    </p>
                  </div>
                  <div className={`mt-2.5 font-mono text-[10px] ${textTone}`}>{item.foot}</div>
                </div>
              );
            })}
          </div>

          {/* Interactive Blueprint Schema Selector */}
          <div className="p-5 rounded-lg bg-surface-container-high border border-primary/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <GitGraph className="w-4 h-4 text-primary" aria-hidden="true" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-on-surface">
                  Schémas Blueprint Aspace Factory
                </span>
              </div>

              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Modèles de Blueprint Aspace"
                className="inline-flex flex-wrap p-1 rounded bg-surface-container-lowest border border-outline-variant font-mono text-[10px] gap-1"
              >
                {BLUEPRINTS.map((bp) => {
                  const isActive = bp.id === activeBlueprint.id;
                  return (
                    <button
                      key={bp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveBlueprintId(bp.id)}
                      className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {bp.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Schema Preview Output */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
              <div className="p-4 rounded bg-surface-container-lowest border border-primary/15 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] text-primary uppercase">
                    {activeBlueprint.specVersion}
                  </span>
                  <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                    {activeBlueprint.title}
                  </h3>
                  <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1.5">
                    {activeBlueprint.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-outline-variant/30 space-y-1.5 text-[11px] font-mono text-on-surface-variant tabular-nums">
                  <div className="flex justify-between">
                    <span>Provisionnement :</span>
                    <span className="text-primary">{activeBlueprint.provisioningTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Modules inclus :</span>
                    <span className="text-secondary">{activeBlueprint.prebuiltModules}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ratio par défaut :</span>
                    <span className="text-tertiary">{activeBlueprint.agentRatio}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 p-4 rounded bg-surface-container-lowest border border-outline-variant font-mono text-[11px] overflow-x-auto relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-outline uppercase tracking-wider">
                    aspace-blueprint.yaml
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyYaml}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container border border-outline-variant/50 text-[10px] text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    {copiedYaml ? (
                      <>
                        <Check className="w-3 h-3 text-primary" />
                        <span className="text-primary">Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copier YAML</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="leading-[1.65] whitespace-pre">
                  <code>
                    {activeBlueprint.yaml
                      .split('\n')
                      .map((line, index) => renderYamlLine(line, index))}
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-on-surface-variant">
                Ce blueprint ajoute automatiquement{' '}
                <strong className="text-primary">{activeBlueprint.moduleIds.length} modules</strong>{' '}
                dans votre console Aspace.
              </span>
              <button
                type="button"
                onClick={() => onDeployBlueprint(activeBlueprint)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary text-on-primary font-mono text-[11px] font-semibold hover:bg-primary-fixed transition-colors cursor-pointer"
              >
                <span>Déployer le Blueprint « {activeBlueprint.tabLabel} »</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: PRE-ENGINEERED MARKETPLACE MODULES */}
      <section id="modules" className="w-full px-4 md:px-6 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
                ESPACES &amp; DÉPARTEMENTS À LA DEMANDE
              </span>
              <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
                Votre Prochain Département Est Déjà Prêt sur Aspace.
              </h2>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-lg">
              Pourquoi recruter et intégrer en silo pendant 6 mois ? Sélectionnez, configurez et
              déployez des départements opérationnels éprouvés en moins de 10 minutes.
            </p>
          </div>

          {/* 5-Step Lifecycle Ribbon */}
          <div className="p-3 rounded bg-surface-container border border-primary/15 flex flex-wrap items-center justify-between gap-2 mb-6 font-mono text-[10px]">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                1
              </span>
              Choisir un Blueprint
            </div>
            <span className="text-outline hidden sm:inline">→</span>
            <div className="flex items-center gap-2 text-secondary font-semibold">
              <span className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                2
              </span>
              Configurer les Règles
            </div>
            <span className="text-outline hidden sm:inline">→</span>
            <div className="flex items-center gap-2 text-tertiary font-semibold">
              <span className="w-5 h-5 rounded-full bg-tertiary/20 flex items-center justify-center">
                3
              </span>
              Connecter les APIs
            </div>
            <span className="text-outline hidden sm:inline">→</span>
            <div className="flex items-center gap-2 text-primary font-semibold">
              <span className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                4
              </span>
              Déployer l&apos;Équipe
            </div>
            <span className="text-outline hidden sm:inline">→</span>
            <div className="flex items-center gap-2 text-secondary font-semibold">
              <span className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                5
              </span>
              Observer &amp; Optimiser
            </div>
          </div>

          {/* 8 Pre-Engineered Department Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DEPARTMENT_MODULES.map((mod) => {
              const isDeployed = deployedModuleIds.includes(mod.id);
              const toneColor =
                mod.accent === 'primary'
                  ? 'text-primary'
                  : mod.accent === 'secondary'
                    ? 'text-secondary'
                    : 'text-tertiary';
              const hoverBorder = isDeployed
                ? 'border-primary/60 shadow-[0_0_20px_rgba(78,222,163,0.12)]'
                : mod.accent === 'primary'
                  ? 'border-outline-variant hover:border-primary/40'
                  : mod.accent === 'secondary'
                    ? 'border-outline-variant hover:border-secondary/40'
                    : 'border-outline-variant hover:border-tertiary/40';

              return (
                <div
                  key={mod.id}
                  className={`p-4 rounded bg-surface-container-lowest border ${hoverBorder} transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <ModuleIcon iconKey={mod.iconKey} accent={mod.accent} />
                      <span className={`font-mono text-[10px] ${toneColor}`}>{mod.aiRatio}</span>
                    </div>
                    <h3 className="text-[17px] leading-[24px] font-semibold text-on-surface">
                      {mod.name}
                    </h3>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1.5">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-outline-variant/30 flex justify-between items-center gap-2">
                    <span className="font-mono text-[10px] text-secondary">
                      {mod.footerTag} · <span className="tabular-nums">{mod.monthlyPrice} €/m</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleModule(mod.id)}
                      aria-label={`${isDeployed ? 'Retirer' : 'Déployer'} ${mod.name}`}
                      className={`font-mono text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isDeployed
                          ? 'px-2 py-0.5 rounded bg-primary/15 text-primary'
                          : `${toneColor} hover:underline`
                      }`}
                    >
                      {isDeployed ? 'Déployé ✓' : 'Déployer →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
