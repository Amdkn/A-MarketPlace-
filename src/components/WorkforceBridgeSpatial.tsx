import { useState } from 'react';
import {
  Bot,
  Brain,
  CheckCircle2,
  Cpu,
  CreditCard,
  Database,
  ExternalLink,
  MessageSquare,
  PenTool,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Terminal,
  User,
  Zap,
} from 'lucide-react';
import {
  BRIDGE_ADAPTER_CATEGORIES,
  SPATIAL_TOWERS,
  type BridgeAdapterCategory,
} from '../data/marketplaceData';
import { filterAdapterCategories } from '../utils/marketplace';

interface WorkforceBridgeSpatialProps {
  onOpenConsole: () => void;
}

function AdapterCategoryIcon({ iconKey }: { iconKey: BridgeAdapterCategory['iconKey'] }) {
  const cls = 'w-4 h-4 text-on-surface-variant';
  switch (iconKey) {
    case 'forum':
      return <MessageSquare className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'payments':
      return <CreditCard className={cls} />;
    case 'database':
      return <Database className={cls} />;
  }
}

export function WorkforceBridgeSpatial({ onOpenConsole }: WorkforceBridgeSpatialProps) {
  const [missionStage, setMissionStage] = useState<number>(3); // 1..4
  const [adapterQuery, setAdapterQuery] = useState('');
  const [selectedAdapter, setSelectedAdapter] = useState<{
    name: string;
    latency: string;
    protocol: string;
  }>({
    name: 'Stripe',
    latency: '13ms',
    protocol: 'Signed Webhooks',
  });
  const [selectedTowerId, setSelectedTowerId] = useState<string>('tower-b');

  const filteredCategories = filterAdapterCategories(BRIDGE_ADAPTER_CATEGORIES, adapterQuery);
  const selectedTower =
    SPATIAL_TOWERS.find((t) => t.id === selectedTowerId) ?? SPATIAL_TOWERS[1];

  const missionSteps = [
    {
      label: 'VALIDATION HUMAINE',
      title: 'Signature Direction',
      desc: 'Budget 50 000 $ débloqué par passkey cryptographique.',
      tone: 'primary' as const,
      progress: missionStage >= 1 ? 100 : 20,
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
    {
      label: 'AGENT 1 • RECHERCHE',
      title: 'Scoring Comptes',
      desc: '1 240 comptes ICP qualifiés et synchronisés depuis le CRM.',
      tone: 'secondary' as const,
      progress: missionStage >= 2 ? 100 : 45,
      icon: <Search className="w-3.5 h-3.5" />,
    },
    {
      label: 'AGENT 2 • SYNTHÈSE',
      title: 'Production d’Actifs',
      desc: '12 études de cas ciblées compilées et validées sur Aspace.',
      tone: 'tertiary' as const,
      progress: missionStage >= 4 ? 100 : missionStage === 3 ? 82 : 30,
      icon: <PenTool className="w-3.5 h-3.5" />,
    },
    {
      label: 'AGENT 3 • AUDIT',
      title: 'Verrou Conformité',
      desc: 'Vérification RGPD, clauses SLA et journalisation immuable.',
      tone: 'neutral' as const,
      progress: missionStage >= 4 ? 100 : 35,
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
  ];

  const handleAdvanceMission = () => {
    setMissionStage((prev) => (prev >= 4 ? 1 : prev + 1));
  };

  return (
    <>
      {/* SECTION 07: HUMAN + AI WORKFORCE COORDINATION */}
      <section id="workforce" className="w-full px-4 md:px-6 py-12 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="font-mono text-[10px] text-secondary uppercase tracking-[0.08em] font-semibold">
              LE NOUVEAU MODÈLE OPÉRATOIRE
            </span>
            <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
              Les Humains Dirigent. Les Agents Exécutent. Aspace Coordonne.
            </h2>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-2">
              Le jugement humain amplifié par la vélocité synthétique. Permissions cryptographiques
              granulaires, journaux d&apos;audit transparents et périmètres de délégation maîtrisés.
            </p>
          </div>

          {/* Coordination Triangle */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-8">
            <div className="p-5 rounded bg-surface-container border border-primary/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-primary mb-2">
                  <User className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    GOUVERNANCE STRATÉGIQUE
                  </span>
                </div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                  Équipes Humaines
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                  Définissent les objectifs, allouent les budgets, valident les SOP sensibles,
                  arbitrent les exceptions et détiennent les clés de signature finale.
                </p>
              </div>
              <div className="mt-4 font-mono text-[11px] text-primary">
                Arbitrage • Vision • Gouvernance
              </div>
            </div>

            <div className="p-5 rounded bg-surface-container border border-secondary/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-secondary mb-2">
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    COUCHE D&apos;ORCHESTRATION
                  </span>
                </div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                  Runtime Aspace OS
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                  Environnements isolés, mémoire vectorielle persistante, machines à états
                  déterministes et traçabilité cryptographique de chaque mission.
                </p>
              </div>
              <div className="mt-4 font-mono text-[11px] text-secondary">
                Zéro-Dérive • Escrow • Dispatch Temps Réel
              </div>
            </div>

            <div className="p-5 rounded bg-surface-container border border-tertiary/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-tertiary mb-2">
                  <Bot className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    EXÉCUTION AUTONOME
                  </span>
                </div>
                <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface">
                  Agents Spécialistes IA
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant mt-2">
                  Clusters d&apos;exécution continus 24/7. Ils recherchent, rédigent, testent,
                  analysent et synchronisent l&apos;ensemble de vos outils connectés.
                </p>
              </div>
              <div className="mt-4 font-mono text-[11px] text-tertiary">
                Scale 24/7 • Zéro Fatigue • Déterministe
              </div>
            </div>
          </div>

          {/* Live Mission Execution Simulation Frame */}
          <div className="p-5 rounded-lg bg-surface-container-high border border-primary/20">
            <div className="flex flex-wrap items-center justify-between pb-3 border-b border-outline-variant/30 gap-2">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase text-on-surface">
                  Mission en Cours : Déploiement Pack Expansion Entreprise Q3
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] text-primary tabular-nums">
                  MISSION_ID #ASP-882109
                </span>
                <button
                  type="button"
                  onClick={handleAdvanceMission}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container border border-primary/25 font-mono text-[10px] text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  {missionStage >= 4 ? (
                    <>
                      <RotateCcw className="w-3 h-3" />
                      <span>Rejouer</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>Valider Étape {missionStage + 1}/4</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mt-4">
              {missionSteps.map((step) => {
                const borderClass =
                  step.tone === 'primary'
                    ? 'border-primary/25'
                    : step.tone === 'secondary'
                      ? 'border-secondary/25'
                      : step.tone === 'tertiary'
                        ? 'border-tertiary/25'
                        : 'border-outline-variant';
                const labelTone =
                  step.tone === 'primary'
                    ? 'text-primary'
                    : step.tone === 'secondary'
                      ? 'text-secondary'
                      : step.tone === 'tertiary'
                        ? 'text-tertiary'
                        : 'text-on-surface-variant';
                const barTone =
                  step.tone === 'primary'
                    ? 'bg-primary'
                    : step.tone === 'secondary'
                      ? 'bg-secondary'
                      : step.tone === 'tertiary'
                        ? 'bg-tertiary'
                        : 'bg-primary';

                return (
                  <div
                    key={step.label}
                    className={`p-3 rounded bg-surface-container border ${borderClass}`}
                  >
                    <div
                      className={`flex items-center justify-between text-[10px] font-mono mb-1 ${labelTone}`}
                    >
                      <span>{step.label}</span>
                      {step.icon}
                    </div>
                    <div className="font-mono text-[12px] font-semibold text-on-surface">
                      {step.title}
                    </div>
                    <div className="text-[11px] leading-[16px] text-on-surface-variant mt-1">
                      {step.desc}
                    </div>
                    <div className="w-full bg-surface-container-lowest h-1.5 rounded-full overflow-hidden mt-3">
                      <div
                        className={`${barTone} h-full transition-all duration-300`}
                        style={{ width: `${step.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: ASPACE BRIDGE / 24+ ADAPTERS */}
      <section id="integrations" className="w-full px-4 md:px-6 py-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
                PONT PROTOCOLE UNIVERSEL
              </span>
              <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
                Vos Outils. Vos Modèles. Votre Infrastructure. Connectés.
              </h2>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-md">
              Aucune refonte lourde. Aspace crée un maillage protocolaire intelligent sur vos outils
              existants avec une latence de synchronisation inférieure à 18ms.
            </p>
          </div>

          {/* Live Telemetry Banner + Quick Search */}
          <div className="p-3 rounded bg-surface-container-lowest border border-primary/20 flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                <span className="text-on-surface font-semibold tabular-nums">
                  284 102 Événements API Routés Aujourd&apos;hui
                </span>
              </div>
              <span className="text-on-surface-variant">
                Latence Moyenne : <strong className="text-primary tabular-nums">18ms</strong>
              </span>
              <span className="text-on-surface-variant">
                Fiabilité : <strong className="text-secondary tabular-nums">100,00 %</strong>
              </span>
              <span className="text-on-surface-variant hidden xl:inline">
                Enclave : <strong className="text-tertiary">mTLS + AES-256</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="bridge-filter" className="sr-only">
                Filtrer les connecteurs Aspace Bridge
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-outline absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="bridge-filter"
                  type="text"
                  value={adapterQuery}
                  onChange={(e) => setAdapterQuery(e.target.value)}
                  placeholder="Filtrer un connecteur (Stripe, Slack...)"
                  className="w-full sm:w-64 pl-8 pr-3 py-1.5 rounded bg-surface-container border border-outline-variant/60 text-[11px] font-mono text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary"
                />
              </div>
            </div>
          </div>

          {/* Selected Adapter Inspector Strip */}
          <div className="mb-4 px-3.5 py-2 rounded bg-surface-container border border-secondary/20 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="text-secondary">bridge::inspect&gt;</span>
              <span className="text-on-surface font-semibold">{selectedAdapter.name}</span>
              <span className="text-outline">•</span>
              <span>Protocole : {selectedAdapter.protocol}</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="text-primary">Latence : {selectedAdapter.latency}</span>
              <span className="text-tertiary">Statut : CERTIFIÉ</span>
            </div>
          </div>

          {/* 6 Adapter Categories */}
          {filteredCategories.length === 0 ? (
            <div className="p-8 rounded bg-surface-container border border-outline-variant text-center font-mono text-[12px] text-on-surface-variant">
              Aucun connecteur trouvé pour « {adapterQuery} ».{' '}
              <button
                type="button"
                onClick={() => setAdapterQuery('')}
                className="text-primary underline ml-2 cursor-pointer"
              >
                Réinitialiser le filtre
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredCategories.map((category) => {
                const titleTone =
                  category.accent === 'primary'
                    ? 'text-primary'
                    : category.accent === 'secondary'
                      ? 'text-secondary'
                      : 'text-tertiary';
                const hoverBorder =
                  category.accent === 'primary'
                    ? 'hover:border-primary/35'
                    : category.accent === 'secondary'
                      ? 'hover:border-secondary/35'
                      : 'hover:border-tertiary/35';

                return (
                  <div
                    key={category.id}
                    className={`p-4 rounded bg-surface-container border border-outline-variant ${hoverBorder} transition-all`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-mono text-[11px] font-semibold ${titleTone}`}>
                        {category.title}
                      </span>
                      <AdapterCategoryIcon iconKey={category.iconKey} />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {category.adapters.map((adapter) => {
                        const isPicked = selectedAdapter.name === adapter.name;
                        return (
                          <button
                            key={adapter.name}
                            type="button"
                            onClick={() => setSelectedAdapter(adapter)}
                            className={`px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                              isPicked
                                ? 'bg-primary text-on-primary font-semibold'
                                : 'bg-surface-container-high text-on-surface hover:text-primary'
                            }`}
                          >
                            {adapter.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 09: THE SPATIAL CAMPUS TWIN */}
      <section id="spatial" className="w-full px-4 md:px-6 py-12 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[10px] text-primary uppercase tracking-[0.08em] font-semibold">
                LE CONTINUUM SPATIAL
              </span>
              <h2 className="text-[26px] md:text-[32px] leading-[34px] md:leading-[40px] tracking-[-0.025em] font-bold text-on-surface mt-1.5 text-balance">
                Donnez à Votre Entreprise Un Lieu Pour Exister.
              </h2>
            </div>
            <p className="text-[14px] leading-[20px] text-on-surface-variant max-w-md">
              Au-delà des tableaux plats. Pilotez votre marketplace comme un jumeau numérique vivant
              où départements, agents autonomes et opérations temps réel prennent présence spatiale.
            </p>
          </div>

          {/* 3-Tier Continuum */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            <div className="p-4 rounded bg-surface-container border border-outline-variant">
              <span className="font-mono text-[10px] text-primary uppercase">
                NIVEAU 1 • CONTRÔLE RAPIDE
              </span>
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                Le Tableau de Bord Web
              </h3>
              <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1.5">
                Télémétrie instantanée, métriques haute densité, overrides SOP rapides et actions de
                gouvernance en un clic.
              </p>
            </div>

            <div className="p-4 rounded bg-surface-container border border-outline-variant">
              <span className="font-mono text-[10px] text-secondary uppercase">
                NIVEAU 2 • TRAVAIL PROFOND
              </span>
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                Le Bureau Natif Desktop
              </h3>
              <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1.5">
                Harnais local ultra-rapide, raccourcis clavier zéro latence, pilotage multi-écrans
                et file de missions hors-ligne.
              </p>
            </div>

            <div className="p-4 rounded bg-surface-container border border-primary/30 bg-gradient-to-br from-surface-container via-surface-container to-primary/5">
              <span className="font-mono text-[10px] text-tertiary uppercase">
                NIVEAU 3 • JUMEAU IMMERSIF
              </span>
              <h3 className="text-[18px] leading-[26px] font-semibold text-on-surface mt-1">
                Le Campus Spatial Aspace
              </h3>
              <p className="text-[12px] leading-[18px] text-on-surface-variant mt-1.5">
                Visualisation isométrique de votre campus d&apos;entreprise, tours de départements,
                flux d&apos;agents en direct et salles d&apos;équipe.
              </p>
            </div>
          </div>

          {/* Spatial Visualization Frame */}
          <div className="w-full min-h-[320px] rounded-lg bg-surface-container-high border border-primary/20 relative overflow-hidden flex flex-col justify-between p-4 shadow-[0_12px_32px_rgba(0,0,0,0.6)] biome-spatial-grid">
            {/* Crosshair Corner Markers from DESIGN.md */}
            <span
              className="absolute top-2 left-2.5 font-mono text-[11px] text-primary/40 pointer-events-none select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute top-2 right-2.5 font-mono text-[11px] text-primary/40 pointer-events-none select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute bottom-2 left-2.5 font-mono text-[11px] text-primary/40 pointer-events-none select-none"
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="absolute bottom-2 right-2.5 font-mono text-[11px] text-primary/40 pointer-events-none select-none"
              aria-hidden="true"
            >
              +
            </span>

            {/* HUD Top */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-surface-container-lowest/85 backdrop-blur border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                <span className="font-mono text-[10px] text-primary uppercase">
                  CAMPUS_EN_LIGNE // LAT 48.8566 LONG 2.3522
                </span>
              </div>
              <div className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                Occupation :{' '}
                <strong className="text-on-surface">42 Humains / 118 Agents Actifs</strong>
              </div>
            </div>

            {/* Isometric Campus Nodes */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto w-full my-6 text-center">
              {SPATIAL_TOWERS.map((tower) => {
                const isSelected = tower.id === selectedTower.id;
                const borderClass =
                  tower.accent === 'primary'
                    ? isSelected
                      ? 'border-primary shadow-[0_0_24px_rgba(78,222,163,0.22)]'
                      : 'border-primary/30'
                    : tower.accent === 'secondary'
                      ? isSelected
                        ? 'border-secondary shadow-[0_0_24px_rgba(79,219,200,0.22)]'
                        : 'border-secondary/30'
                      : isSelected
                        ? 'border-tertiary shadow-[0_0_24px_rgba(145,219,42,0.22)]'
                        : 'border-tertiary/30';
                const labelTone =
                  tower.accent === 'primary'
                    ? 'text-primary'
                    : tower.accent === 'secondary'
                      ? 'text-secondary'
                      : 'text-tertiary';

                return (
                  <button
                    key={tower.id}
                    type="button"
                    onClick={() => setSelectedTowerId(tower.id)}
                    className={`p-3.5 rounded bg-surface-container-lowest/90 backdrop-blur border ${borderClass} shadow-lg transition-all cursor-pointer ${
                      tower.elevated ? 'sm:-translate-y-2' : ''
                    }`}
                  >
                    <div className={`font-mono text-[10px] ${labelTone}`}>{tower.code}</div>
                    <div className="font-mono text-[12px] font-semibold text-on-surface mt-0.5">
                      {tower.name}
                    </div>
                    <div className="text-[11px] text-on-surface-variant mt-0.5">
                      {tower.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Tower Live Readout */}
            <div className="relative z-10 mb-3 px-3 py-2 rounded bg-surface-container-lowest/85 border border-outline-variant/60 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
              <span className="text-on-surface">
                <strong className="text-primary">{selectedTower.name}</strong> —{' '}
                {selectedTower.activeWorkflow}
              </span>
              <span className="text-secondary">
                {selectedTower.humans} Humains · {selectedTower.agents} Agents ·{' '}
                {selectedTower.throughput}
              </span>
            </div>

            {/* HUD Footer */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-on-surface-variant">
              <span>PROTOCOLE SPATIAL : WebGL 2.0 / Maillage Temps Réel Actif</span>
              <button
                type="button"
                onClick={onOpenConsole}
                className="text-secondary hover:underline inline-flex items-center gap-1 font-semibold cursor-pointer"
              >
                <span>Ouvrir la Console Interactive</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
