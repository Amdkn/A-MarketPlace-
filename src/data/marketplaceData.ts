export type BillingCycle = 'monthly' | 'annual';

export interface MarketplaceModule {
  id: string;
  name: string;
  domainId: string;
  aiRatio: string;
  description: string;
  footerTag: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  monthlyPrice: number;
  iconKey:
    | 'campaign'
    | 'trending'
    | 'payments'
    | 'badge'
    | 'shield'
    | 'inventory'
    | 'terminal'
    | 'forum';
}

export interface DomainStreamItem {
  id: string;
  agentName: string;
  role: string;
  task: string;
  statusLabel: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  moduleId: string;
}

export interface ControlPlaneDomain {
  id: string;
  name: string;
  status: string;
  statusTone: 'primary' | 'secondary' | 'tertiary' | 'muted';
  iconKey:
    | 'finance'
    | 'gtm'
    | 'talent'
    | 'legal'
    | 'it'
    | 'logistics'
    | 'rd'
    | 'support';
  opsPerSec: string;
  efficiencyDelta: string;
  latencyMs: string;
  allocation: {
    synthetic: number;
    human: number;
    mesh: number;
  };
  terminalLine: string;
  sparklinePath: string;
  sparklineFill: string;
  streams: DomainStreamItem[];
}

export interface BlueprintSpec {
  id: 'saas' | 'agency' | 'ecommerce' | 'consulting';
  tabLabel: string;
  specVersion: string;
  title: string;
  description: string;
  provisioningTime: string;
  prebuiltModules: string;
  agentRatio: string;
  moduleIds: string[];
  yaml: string;
}

export interface PricingTier {
  id: 'basic' | 'pro' | 'plus' | 'platform';
  code: string;
  name: string;
  monthlyPrice: number | null;
  priceSuffix: string;
  description: string;
  featured?: boolean;
  badge?: string;
  accent: 'primary' | 'secondary' | 'neutral';
  ctaLabel: string;
  features: { label: string; included: boolean }[];
}

export interface BridgeAdapterCategory {
  id: string;
  title: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  iconKey: 'forum' | 'terminal' | 'brain' | 'cpu' | 'payments' | 'database';
  adapters: { name: string; latency: string; protocol: string }[];
}

export interface SpatialTower {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  elevated?: boolean;
  humans: number;
  agents: number;
  activeWorkflow: string;
  throughput: string;
}

export const CONTROL_PLANE_DOMAINS: ControlPlaneDomain[] = [
  {
    id: 'finance',
    name: 'Finance & Trésorerie',
    status: '98% NOMINAL',
    statusTone: 'tertiary',
    iconKey: 'finance',
    opsPerSec: '14 290 ops/sec',
    efficiencyDelta: '+18,4 % efficacité',
    latencyMs: '14ms latence',
    allocation: { synthetic: 45, human: 30, mesh: 25 },
    terminalLine:
      'SOP_EXEC: aspace.finance.reconcile routé vers 4 modules certifiés. Latence 12ms. Statut : 200 OK.',
    sparklinePath:
      'M0 45 C40 48, 60 20, 100 28 C140 36, 170 12, 210 18 C250 24, 280 40, 320 22 C360 8, 380 14, 400 10',
    sparklineFill:
      'M0 45 C40 48, 60 20, 100 28 C140 36, 170 12, 210 18 C250 24, 280 40, 320 22 C360 8, 380 14, 400 10 L400 64 L0 64 Z',
    streams: [
      {
        id: 'fin-1',
        agentName: 'Module Kepler // Auditeur Finance',
        role: 'Audit continu',
        task: 'Rapprochement grand livre Stripe Settlement #TX-9021 vérifié',
        statusLabel: 'Actif • 92 %',
        accent: 'primary',
        moduleId: 'finance',
      },
      {
        id: 'fin-2',
        agentName: 'Module Turing // Synthèse Facturation',
        role: 'Facturation IA',
        task: 'Validation automatique des flux multi-devises EUR/USD lot #1042',
        statusLabel: 'Approuvé',
        accent: 'secondary',
        moduleId: 'product-it',
      },
      {
        id: 'fin-3',
        agentName: 'Module Ada // Escrow Conformité',
        role: 'Gouvernance',
        task: 'SOP 04-B : Preuve SOC2 générée et signée cryptographiquement',
        statusLabel: 'Escrow Humain',
        accent: 'tertiary',
        moduleId: 'legal',
      },
    ],
  },
  {
    id: 'gtm',
    name: 'Croissance & GTM',
    status: 'ACTIF',
    statusTone: 'secondary',
    iconKey: 'gtm',
    opsPerSec: '19 840 ops/sec',
    efficiencyDelta: '+26,1 % conversion',
    latencyMs: '11ms latence',
    allocation: { synthetic: 60, human: 20, mesh: 20 },
    terminalLine:
      'SOP_EXEC: aspace.gtm.lead_ingest enrichi via HubSpot + LinkedIn Bridge. 1 240 comptes qualifiés. 200 OK.',
    sparklinePath:
      'M0 50 C50 42, 80 34, 130 22 C180 15, 220 28, 270 14 C310 8, 355 12, 400 6',
    sparklineFill:
      'M0 50 C50 42, 80 34, 130 22 C180 15, 220 28, 270 14 C310 8, 355 12, 400 6 L400 64 L0 64 Z',
    streams: [
      {
        id: 'gtm-1',
        agentName: 'Module Orion // Enrichissement ICP',
        role: 'Prospection',
        task: 'Scoring temps réel sur 1 240 comptes cibles et synchronisation CRM',
        statusLabel: 'En cours • 88 %',
        accent: 'primary',
        moduleId: 'sales',
      },
      {
        id: 'gtm-2',
        agentName: 'Module Pulse // Studio Campagnes',
        role: 'Acquisition',
        task: 'Déclinaison multicanale de 14 variantes publicitaires validées',
        statusLabel: 'Publié',
        accent: 'secondary',
        moduleId: 'marketing',
      },
      {
        id: 'gtm-3',
        agentName: 'Module Verif // Garde-fou Marque',
        role: 'Conformité',
        task: 'Contrôle ton éditorial et conformité RGPD sur séquences sortantes',
        statusLabel: 'Validé',
        accent: 'tertiary',
        moduleId: 'legal',
      },
    ],
  },
  {
    id: 'talent',
    name: 'Talents & RH',
    status: 'VEILLE',
    statusTone: 'muted',
    iconKey: 'talent',
    opsPerSec: '4 120 ops/sec',
    efficiencyDelta: '+14,0 % rétention',
    latencyMs: '16ms latence',
    allocation: { synthetic: 35, human: 45, mesh: 20 },
    terminalLine:
      'SOP_EXEC: aspace.hr.onboarding_track synchronisé avec Google Workspace & Slack. 8 parcours actifs.',
    sparklinePath:
      'M0 44 C60 40, 110 38, 160 30 C210 26, 270 32, 330 20 C365 16, 385 18, 400 15',
    sparklineFill:
      'M0 44 C60 40, 110 38, 160 30 C210 26, 270 32, 330 20 C365 16, 385 18, 400 15 L400 64 L0 64 Z',
    streams: [
      {
        id: 'hr-1',
        agentName: 'Module Talent // Pré-qualification',
        role: 'Recrutement',
        task: 'Analyse technique de 64 dossiers candidats ingénierie cloud',
        statusLabel: 'Actif • 79 %',
        accent: 'primary',
        moduleId: 'hr',
      },
      {
        id: 'hr-2',
        agentName: 'Module Track // Onboarding Auto',
        role: 'Intégration',
        task: 'Provisionnement des accès SSO, dépôts GitHub et contrats signés',
        statusLabel: 'Synchronisé',
        accent: 'secondary',
        moduleId: 'hr',
      },
      {
        id: 'hr-3',
        agentName: 'Module Ada // Validation Contrats',
        role: 'Juridique RH',
        task: 'Vérification des clauses NDA et signatures électroniques qualifiées',
        statusLabel: 'Escrow Humain',
        accent: 'tertiary',
        moduleId: 'legal',
      },
    ],
  },
  {
    id: 'legal',
    name: 'Juridique & Escrow',
    status: 'SYNCHRO',
    statusTone: 'primary',
    iconKey: 'legal',
    opsPerSec: '6 850 ops/sec',
    efficiencyDelta: '100 % traçabilité',
    latencyMs: '13ms latence',
    allocation: { synthetic: 50, human: 35, mesh: 15 },
    terminalLine:
      'SOP_EXEC: aspace.legal.contract_redline signé avec empreinte SHA-256. 0 divergence détectée.',
    sparklinePath:
      'M0 38 C50 36, 95 28, 150 26 C210 24, 260 18, 320 16 C360 14, 380 12, 400 12',
    sparklineFill:
      'M0 38 C50 36, 95 28, 150 26 C210 24, 260 18, 320 16 C360 14, 380 12, 400 12 L400 64 L0 64 Z',
    streams: [
      {
        id: 'leg-1',
        agentName: 'Module Lex // Analyse MSA & DPA',
        role: 'Revue juridique',
        task: 'Détection automatique des clauses de responsabilité sur contrat #882',
        statusLabel: 'Actif • 96 %',
        accent: 'primary',
        moduleId: 'legal',
      },
      {
        id: 'leg-2',
        agentName: 'Module Vault // Preuves SOC2',
        role: 'Audit permanent',
        task: 'Collecte horodatée des journaux d’accès et rotations de clés',
        statusLabel: 'Certifié',
        accent: 'secondary',
        moduleId: 'legal',
      },
      {
        id: 'leg-3',
        agentName: 'Module Sign // Escrow Exécutif',
        role: 'Signature',
        task: 'Validation double-clé requise pour engagement > 25 000 $',
        statusLabel: 'En attente VP',
        accent: 'tertiary',
        moduleId: 'finance',
      },
    ],
  },
  {
    id: 'it',
    name: 'Infra & DevOps',
    status: 'EXÉCUTION',
    statusTone: 'tertiary',
    iconKey: 'it',
    opsPerSec: '22 410 ops/sec',
    efficiencyDelta: '-31 % coût cloud',
    latencyMs: '9ms latence',
    allocation: { synthetic: 65, human: 15, mesh: 20 },
    terminalLine:
      'SOP_EXEC: aspace.infra.autoscale ajusté sur cluster EU-West. Latence P99 : 9,4ms. Statut : 200 OK.',
    sparklinePath:
      'M0 48 C45 30, 90 36, 140 20 C190 14, 240 22, 300 10 C345 6, 375 9, 400 7',
    sparklineFill:
      'M0 48 C45 30, 90 36, 140 20 C190 14, 240 22, 300 10 C345 6, 375 9, 400 7 L400 64 L0 64 Z',
    streams: [
      {
        id: 'it-1',
        agentName: 'Module Forge // Audit PR Sécurité',
        role: 'DevSecOps',
        task: 'Refactoring sécurité et couverture tests sur Pull Request #1042',
        statusLabel: 'PR Approuvée',
        accent: 'secondary',
        moduleId: 'product-it',
      },
      {
        id: 'it-2',
        agentName: 'Module FinOps // Optimisation Cloud',
        role: 'Coûts AWS/GCP',
        task: 'Réallocation des nœuds GPU inactifs : économie estimée 4 200 $/mois',
        statusLabel: 'Actif • 94 %',
        accent: 'primary',
        moduleId: 'product-it',
      },
      {
        id: 'it-3',
        agentName: 'Module Sentinel // Auto-Remédiation',
        role: 'Fiabilité SRE',
        task: 'Bascule préventive de réplica PostgreSQL sans coupure de service',
        statusLabel: 'Nominal',
        accent: 'tertiary',
        moduleId: 'operations',
      },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistique & Flux',
    status: 'STANDBY',
    statusTone: 'muted',
    iconKey: 'logistics',
    opsPerSec: '9 310 ops/sec',
    efficiencyDelta: '+22,5 % vitesse',
    latencyMs: '15ms latence',
    allocation: { synthetic: 70, human: 10, mesh: 20 },
    terminalLine:
      'SOP_EXEC: aspace.supply.replenish synchronisé avec 14 entrepôts partenaires. SLA 99,7 %.',
    sparklinePath:
      'M0 42 C55 46, 100 32, 160 28 C210 24, 275 30, 325 18 C365 14, 385 16, 400 12',
    sparklineFill:
      'M0 42 C55 46, 100 32, 160 28 C210 24, 275 30, 325 18 C365 14, 385 16, 400 12 L400 64 L0 64 Z',
    streams: [
      {
        id: 'log-1',
        agentName: 'Module Dispatch // Réappro Auto',
        role: 'Stocks',
        task: 'Déclenchement des bons de commande fournisseurs seuil critique J-5',
        statusLabel: 'Actif • 91 %',
        accent: 'primary',
        moduleId: 'operations',
      },
      {
        id: 'log-2',
        agentName: 'Module Transit // Suivi SLA',
        role: 'Transporteurs',
        task: 'Recalcul dynamique des fenêtres de livraison sur 380 expéditions',
        statusLabel: 'En flux',
        accent: 'secondary',
        moduleId: 'operations',
      },
      {
        id: 'log-3',
        agentName: 'Module Quality // Contrôle Factures',
        role: 'Audit Fret',
        task: 'Vérification des écarts tarifaires transporteurs lot hebdomadaire',
        statusLabel: 'Validé',
        accent: 'tertiary',
        moduleId: 'finance',
      },
    ],
  },
  {
    id: 'rd',
    name: 'R&D & Code',
    status: 'COMPILE',
    statusTone: 'secondary',
    iconKey: 'rd',
    opsPerSec: '16 740 ops/sec',
    efficiencyDelta: '3,4x vélocité',
    latencyMs: '12ms latence',
    allocation: { synthetic: 55, human: 25, mesh: 20 },
    terminalLine:
      'SOP_EXEC: aspace.rd.spec_compiler a généré 18 tests de non-régression. Build vert en 14s.',
    sparklinePath:
      'M0 46 C40 40, 85 24, 135 28 C185 32, 235 12, 295 16 C345 18, 375 10, 400 8',
    sparklineFill:
      'M0 46 C40 40, 85 24, 135 28 C185 32, 235 12, 295 16 C345 18, 375 10, 400 8 L400 64 L0 64 Z',
    streams: [
      {
        id: 'rd-1',
        agentName: 'Module Synth // Générateur SDK',
        role: 'Ingénierie',
        task: 'Mise à jour automatique des schémas OpenAPI et SDK TypeScript',
        statusLabel: 'Compilé',
        accent: 'secondary',
        moduleId: 'product-it',
      },
      {
        id: 'rd-2',
        agentName: 'Module QA // Suite Non-Régression',
        role: 'Tests E2E',
        task: 'Exécution de 412 scénarios déterministes avant déploiement prod',
        statusLabel: 'Actif • 97 %',
        accent: 'primary',
        moduleId: 'product-it',
      },
      {
        id: 'rd-3',
        agentName: 'Module Docs // Base de Connaissances',
        role: 'Documentation',
        task: 'Indexation vectorielle des notes de version v4.2 sur la marketplace',
        statusLabel: 'Synchronisé',
        accent: 'tertiary',
        moduleId: 'support',
      },
    ],
  },
  {
    id: 'support',
    name: 'Support Client',
    status: 'EN LIGNE',
    statusTone: 'primary',
    iconKey: 'support',
    opsPerSec: '11 520 ops/sec',
    efficiencyDelta: '94 % CSAT',
    latencyMs: '10ms latence',
    allocation: { synthetic: 62, human: 23, mesh: 15 },
    terminalLine:
      'SOP_EXEC: aspace.cx.triage résout 84 % des tickets N1 en < 30s avec escalade contexte complet.',
    sparklinePath:
      'M0 40 C50 34, 95 26, 150 22 C205 18, 255 24, 315 14 C360 9, 385 11, 400 8',
    sparklineFill:
      'M0 40 C50 34, 95 26, 150 22 C205 18, 255 24, 315 14 C360 9, 385 11, 400 8 L400 64 L0 64 Z',
    streams: [
      {
        id: 'sup-1',
        agentName: 'Module Copilote // Assistance 24/7',
        role: 'Résolution N1/N2',
        task: 'Traitement temps réel de 184 demandes techniques multilingues',
        statusLabel: 'Actif • 95 %',
        accent: 'primary',
        moduleId: 'support',
      },
      {
        id: 'sup-2',
        agentName: 'Module Radar // Prévention Churn',
        role: 'Succès Client',
        task: 'Alerte proactive déclenchée sur 3 comptes grands comptes',
        statusLabel: 'Prioritaire',
        accent: 'secondary',
        moduleId: 'support',
      },
      {
        id: 'sup-3',
        agentName: 'Module Bridge // Sync Linear & Slack',
        role: 'Escalade Produit',
        task: 'Création automatique des tickets reproduits avec traces complètes',
        statusLabel: 'Connecté',
        accent: 'tertiary',
        moduleId: 'product-it',
      },
    ],
  },
];

export const BRIDGE_STATUS_NODES = [
  { name: 'Slack Bot', tone: 'primary' as const },
  { name: 'GitHub CI', tone: 'primary' as const },
  { name: 'Stripe Core', tone: 'primary' as const },
  { name: 'OpenAI LLM', tone: 'secondary' as const },
  { name: 'Anthropic', tone: 'secondary' as const },
  { name: 'Linear Sync', tone: 'primary' as const },
  { name: 'Supabase DB', tone: 'primary' as const },
  { name: 'n8n Webhook', tone: 'primary' as const },
];

export const FAILURE_POINTS = [
  {
    code: '01 // LATENCE',
    title: 'Silos de Connaissances & Amnésie',
    description:
      'Documents dispersés dans Notion, décisions perdues dans Slack, réalités financières piégées dans des ERP isolés.',
    iconKey: 'cloudOff' as const,
  },
  {
    code: '02 // ISOLATION',
    title: 'Départements Déconnectés',
    description:
      'Le Marketing optimise des métriques que le Produit ne peut absorber, tandis que la Finance calcule la marge en silo.',
    iconKey: 'split' as const,
  },
  {
    code: '03 // FRICTION',
    title: 'Opérations Manuelles Répétitives',
    description:
      'Vos meilleurs profils techniques et créatifs perdent 60 % de leur bande passante à copier-coller des paramètres entre outils.',
    iconKey: 'syncProblem' as const,
  },
  {
    code: '04 // DÉRIVE',
    title: 'IA Fantôme Non Coordonnée',
    description:
      'Des bots isolés agissent sans garde-fous, promettent des engagements non validés et exposent vos données sans gouvernance.',
    iconKey: 'bot' as const,
  },
  {
    code: '05 // OPACITÉ',
    title: 'Aucune Observabilité Unifiée',
    description:
      'La direction ne dispose d’aucun tableau de vérité unique pour le coût par résultat, la vélocité ou le statut des missions.',
    iconKey: 'eyeOff' as const,
  },
  {
    code: '06 // STAGNATION',
    title: 'Incapacité à Répliquer',
    description:
      'Chaque nouvelle offre, filiale ou espace client impose de reconstruire tout l’échafaudage opérationnel depuis zéro.',
    iconKey: 'copy' as const,
  },
];

export const BEFORE_AFTER_ROWS = {
  before: [
    { label: 'Prolifération SaaS (42 abonnements isolés)', metric: '18 400 $/mois perdus' },
    { label: 'Latence de changement de contexte', metric: '4,2 h / collaborateur / j' },
    { label: 'Gouvernance des déploiements IA', metric: 'Aucun garde-fou central' },
    { label: 'Rétention du savoir opérationnel', metric: 'Disparaît aux départs' },
  ],
  after: [
    {
      label: 'Catalogue Modulaire & Ontologie Unifiée',
      metric: 'Référentiel unique instantané',
      tone: 'primary' as const,
    },
    {
      label: 'Orchestration Autonome des Espaces',
      metric: '85 % exécution automatisée',
      tone: 'secondary' as const,
    },
    {
      label: 'Gouvernance Cryptographique & Escrow',
      metric: '100 % ops critiques validées',
      tone: 'tertiary' as const,
    },
    {
      label: 'Export de Blueprints Réplicables',
      metric: 'Nouvel espace en 15 min',
      tone: 'primary' as const,
    },
  ],
};

export const ARCHITECTURE_LAYERS = [
  {
    layer: 'COUCHE 01 // REGISTRY',
    title: 'Noyau Catalogue Aspace',
    description:
      'Moteur d’ontologie, cartographie des dépendances, isolation multi-locataires et certification cryptographique des modules.',
    metaLeft: 'Graphe Ontologique',
    metaRight: 'v4.2.0-core',
    accent: 'primary' as const,
    iconKey: 'database' as const,
  },
  {
    layer: 'COUCHE 02 // FACTORY',
    title: 'Studio d’Assemblage',
    description:
      'Canevas visuel pour concevoir, valider, assembler et exporter vos espaces métier directement sous forme d’infrastructure-as-code.',
    metaLeft: 'Assembleur Visuel',
    metaRight: 'Schéma YAML / JSON',
    accent: 'secondary' as const,
    iconKey: 'factory' as const,
  },
  {
    layer: 'COUCHE 03 // RUNTIME',
    title: 'Runtime Workforce IA',
    description:
      'Protocole multi-agents avec délégation hiérarchique, mémoire persistante et portes d’approbation humaine vérifiables.',
    metaLeft: 'Harnais d’Agents',
    metaRight: 'LangGraph + Bus Natif',
    accent: 'tertiary' as const,
    iconKey: 'hub' as const,
  },
  {
    layer: 'COUCHE 04 // PROTOCOL',
    title: 'Aspace Universal Bridge',
    description:
      'Bus bidirectionnel unifiant plus de 24 connecteurs entreprise, modèles IA, bases relationnelles et webhooks métier.',
    metaLeft: 'Connexion Universelle',
    metaRight: 'Latence < 15ms',
    accent: 'primary' as const,
    iconKey: 'cable' as const,
  },
  {
    layer: 'COUCHE 05 // EXECUTION',
    title: 'Moteur d’Exécution SOP',
    description:
      'Pipelines de procédures standardisées, files de missions prioritaires, déclencheurs temps réel et runners haute concurrence.',
    metaLeft: 'Exécuteur SOP',
    metaRight: 'Zéro Paquet Perdu',
    accent: 'secondary' as const,
    iconKey: 'rocket' as const,
  },
  {
    layer: 'COUCHE 06 // OBSERVABILITY',
    title: 'Centre de Commande',
    description:
      'Tableau de bord exécutif haute densité, plafonds de budget tokens, économie unitaire par espace et registre d’audit SOC2.',
    metaLeft: 'Audit & Télémétrie',
    metaRight: '100 % Immuable',
    accent: 'tertiary' as const,
    iconKey: 'stats' as const,
  },
];

export const CAPABILITY_MARKETS = [
  {
    code: 'MKT-01 // COMMERCE',
    title: 'Commerce Marketplace',
    description:
      'Exécution livrée, prouvée, sans recruter : campagnes de croissance et mises en conformité standardisées, facturées uniquement à la preuve validée.',
    cta: 'Commander une exécution',
    accent: 'primary' as const,
    targetDomain: 'gtm',
    iconKey: 'chart' as const,
  },
  {
    code: 'MKT-02 // ENTREPRISE',
    title: 'Enterprise Marketplace',
    description:
      'Votre entreprise en boîte (E-Myth) : blueprint 10 couches, SOP automatisées et tableau de bord financier. En création clé en main, l’entreprise et son IP vous appartiennent.',
    cta: 'Assembler votre entreprise',
    accent: 'secondary' as const,
    targetDomain: 'finance',
    iconKey: 'building' as const,
  },
  {
    code: 'MKT-03 // AGENTS',
    title: 'Agent & Capability Marketplace',
    description:
      'Une équipe d’agents qui travaille dès aujourd’hui : exécutants, managers et un agent par département, mesurés au coût par résultat vérifié.',
    cta: 'Déployer vos agents',
    accent: 'tertiary' as const,
    targetDomain: 'talent',
    iconKey: 'users' as const,
  },
  {
    code: 'MKT-04 // INFRASTRUCTURE',
    title: 'Infrastructure Marketplace',
    description:
      'L’infrastructure IA souveraine, sans DevOps : hébergement, base de données, intégrations et modèles locaux avec bascule multi-fournisseurs.',
    cta: 'Tout connecter',
    accent: 'primary' as const,
    targetDomain: 'it',
    iconKey: 'network' as const,
  },
  {
    code: 'MKT-05 // SAVOIR & IP',
    title: 'Knowledge & IP Marketplace',
    description:
      'Votre savoir-faire devient un actif vendable : SOP, bases de connaissances et offres packagées, licenciées, génératrices de royalties.',
    cta: 'Packager votre savoir',
    accent: 'secondary' as const,
    targetDomain: 'rd',
    iconKey: 'code' as const,
  },
  {
    code: 'MKT-06 // CAPITAL & RÉSEAU',
    title: 'Capital & Partnership Network',
    description:
      'Les bons partenaires, le bon deal flow : mises en relation qualifiées et pipeline de partenariats géré, via des partenaires agréés pour le capital.',
    cta: 'Rejoindre le réseau',
    accent: 'tertiary' as const,
    targetDomain: 'logistics',
    iconKey: 'workflow' as const,
  },
];

export const ASSEMBLY_STEPS = [
  {
    step: 'ÉTAPE 01',
    title: 'Définir l’Espace',
    description: 'Charte, objectifs, limites budgétaires et responsables.',
    foot: '• Charte verrouillée',
    accent: 'primary' as const,
  },
  {
    step: 'ÉTAPE 02',
    title: 'Choisir les Modules',
    description: 'Sélectionnez des packs certifiés sur Aspace Marketplace.',
    foot: '• Topologie mappée',
    accent: 'primary' as const,
  },
  {
    step: 'ÉTAPE 03',
    title: 'Connecter les Outils',
    description: 'Liez APIs, bases de données et secrets chiffrés.',
    foot: '• Bridge synchronisé',
    accent: 'secondary' as const,
  },
  {
    step: 'ÉTAPE 04',
    title: 'Déployer les SOP',
    description: 'Activez règles vérifiées et seuils de validation.',
    foot: '• Garde-fous actifs',
    accent: 'secondary' as const,
  },
  {
    step: 'ÉTAPE 05',
    title: 'Opérer en Direct',
    description: 'Métriques temps réel, journaux d’audit et missions.',
    foot: '• Télémétrie live',
    accent: 'tertiary' as const,
  },
  {
    step: 'ÉTAPE 06',
    title: 'Répliquer & Publier',
    description: 'Exportez vos blueprints versionnés en code.',
    foot: '• Export Git natif',
    accent: 'tertiary' as const,
  },
];

export const BLUEPRINTS: BlueprintSpec[] = [
  {
    id: 'saas',
    tabLabel: 'Entreprise SaaS B2B',
    specVersion: 'BLUEPRINT SPEC v2.4',
    title: 'Topologie SaaS B2B Core',
    description:
      'Inclut boucles d’acquisition GTM, ponts d’audit Stripe, collecteurs de preuves SOC2 automatisés et revues PR continues.',
    provisioningTime: '112 secondes',
    prebuiltModules: '48 modules',
    agentRatio: '75 % IA / 25 % Humain',
    moduleIds: ['marketing', 'sales', 'finance', 'product-it'],
    yaml: `# Définition Blueprint Aspace (YAML)
space: aspace.saas.b2b_core
version: 4.2.1-prod
gouvernance_cle: "did:key:z6Mku..." # Clé Exécutive Humaine
modules_marketplace:
  - id: revenue_ops
    equipe:
      - module_ref: "kepler-audit-v4"
        role: "Auditeur Finance"
        plafond_depense: 50000.00
      - module_ref: "orion-gtm-ai"
        limite_debit: "100/min"
    connecteurs: ["hubspot", "stripe", "slack_alerts"]
    seuil_escrow: "10 000 $" # Validation Humaine Obligatoire`,
  },
  {
    id: 'agency',
    tabLabel: 'Agence Autonome',
    specVersion: 'BLUEPRINT SPEC v3.1',
    title: 'Studio Agence Multi-Clients',
    description:
      'Provisionne un espace isolé par client avec agents créatifs, suivi de rentabilité projet, facturation jalonnée et portail livrables.',
    provisioningTime: '84 secondes',
    prebuiltModules: '32 modules',
    agentRatio: '80 % IA / 20 % Humain',
    moduleIds: ['marketing', 'sales', 'support'],
    yaml: `# Définition Blueprint Aspace (YAML)
space: aspace.agency.autonomous_studio
version: 4.2.1-prod
isolation: "strict-per-client-enclave"
modules_marketplace:
  - id: client_delivery_pod
    equipe:
      - module_ref: "pulse-creative-v3"
        role: "Production Campagnes"
        validation_client: true
      - module_ref: "kepler-billing"
        cycle: "jalons-automatises"
    connecteurs: ["notion", "figma_bridge", "stripe", "slack"]
    seuil_escrow: "5 000 $" # Approbation Directeur de Clientèle`,
  },
  {
    id: 'ecommerce',
    tabLabel: 'Opérations E-Commerce',
    specVersion: 'BLUEPRINT SPEC v2.9',
    title: 'Moteur Retail & Supply Unifié',
    description:
      'Synchronise catalogue Shopify, réapprovisionnement prédictif, service client 24/7 multilingue et réconciliation paiements.',
    provisioningTime: '96 secondes',
    prebuiltModules: '41 modules',
    agentRatio: '88 % IA / 12 % Humain',
    moduleIds: ['operations', 'marketing', 'finance', 'support'],
    yaml: `# Définition Blueprint Aspace (YAML)
space: aspace.commerce.unified_retail
version: 4.2.1-prod
flux_temps_reel: "shopify-webhook-mesh"
modules_marketplace:
  - id: supply_and_cx
    equipe:
      - module_ref: "dispatch-supply-v4"
        role: "Réapprovisionnement"
        seuil_rupture: "5_jours"
      - module_ref: "copilote-cx-247"
        langues: ["fr", "en", "de", "es"]
    connecteurs: ["shopify", "stripe", "zendesk", "postgres"]
    seuil_escrow: "15 000 $" # Bon de Commande Fournisseur`,
  },
  {
    id: 'consulting',
    tabLabel: 'Cabinet Conseil',
    specVersion: 'BLUEPRINT SPEC v2.2',
    title: 'Espace Conseil & Audit Souverain',
    description:
      'Base de connaissances chiffrée par mission, synthèse documentaire sourcée, suivi des temps et contrôle de conformité RGPD.',
    provisioningTime: '75 secondes',
    prebuiltModules: '29 modules',
    agentRatio: '65 % IA / 35 % Humain',
    moduleIds: ['legal', 'finance', 'hr'],
    yaml: `# Définition Blueprint Aspace (YAML)
space: aspace.consulting.sovereign_unit
version: 4.2.1-prod
enclave_rgpd: "eu-paris-tier4"
modules_marketplace:
  - id: advisory_desk
    equipe:
      - module_ref: "lex-audit-v4"
        role: "Analyse Contractuelle"
        citations_obligatoires: true
      - module_ref: "memoire-vectorielle"
        retention: "zero-training"
    connecteurs: ["microsoft365", "snowflake", "pinecone"]
    seuil_escrow: "Validation Associé" # Double Signature`,
  },
];

export const DEPARTMENT_MODULES: MarketplaceModule[] = [
  {
    id: 'marketing',
    name: 'CAP-02 · Growth & Distribution',
    domainId: 'gtm',
    aiRatio: '85 % IA • 15 % HUM',
    description:
      'Boucles SEO autonomes, synthèse éditoriale, optimisation publicitaire multicanale et génération d’actifs de marque.',
    footerTag: '3 agents actifs',
    accent: 'primary',
    monthlyPrice: 25,
    iconKey: 'campaign',
  },
  {
    id: 'sales',
    name: 'CAP-08 · Sales & Partnerships',
    domainId: 'gtm',
    aiRatio: '70 % IA • 30 % HUM',
    description:
      'Recherche comptes clés, agents de qualification, synchronisation CRM continue et scoring de probabilité de closing.',
    footerTag: '4 agents actifs',
    accent: 'secondary',
    monthlyPrice: 25,
    iconKey: 'trending',
  },
  {
    id: 'finance',
    name: 'CAP-07 · Finance & Capital',
    domainId: 'finance',
    aiRatio: '90 % IA • 10 % HUM',
    description:
      'Audit continu du grand livre, facturation clients/fournisseurs automatisée, prévision de trésorerie et détection d’anomalies.',
    footerTag: 'Kepler Core',
    accent: 'tertiary',
    monthlyPrice: 25,
    iconKey: 'payments',
  },
  {
    id: 'hr',
    name: 'CAP-03 · People & Talent',
    domainId: 'talent',
    aiRatio: '60 % IA • 40 % HUM',
    description:
      'Pré-sélection de profils, vérification technique, génération automatisée de contrats et parcours d’onboarding guidés.',
    footerTag: 'Talent Loop',
    accent: 'primary',
    monthlyPrice: 25,
    iconKey: 'badge',
  },
  {
    id: 'legal',
    name: 'CAP-04 · Legal & Trust',
    domainId: 'legal',
    aiRatio: '80 % IA • 20 % HUM',
    description:
      'Collecte continue de preuves SOC2, scoring des risques fournisseurs, révision de contrats et coffre-fort NDA.',
    footerTag: 'Escrow Prêt',
    accent: 'secondary',
    monthlyPrice: 25,
    iconKey: 'shield',
  },
  {
    id: 'operations',
    name: 'CAP-06 · Operations & Delivery',
    domainId: 'logistics',
    aiRatio: '95 % IA • 05 % HUM',
    description:
      'Exécution SOP multi-plateformes, réapprovisionnement automatisé, vérification SLA partenaires et suivi logistique.',
    footerTag: 'Dispatch Net',
    accent: 'tertiary',
    monthlyPrice: 25,
    iconKey: 'inventory',
  },
  {
    id: 'product-it',
    name: 'CAP-05 · Tech & Intelligence',
    domainId: 'it',
    aiRatio: '80 % IA • 20 % HUM',
    description:
      'Triage autonome des tickets, génération de tests de reproduction, réduction des coûts AWS/GCP et documentation continue.',
    footerTag: 'Lien CI/CD',
    accent: 'primary',
    monthlyPrice: 25,
    iconKey: 'terminal',
  },
  {
    id: 'support',
    name: 'CAP-01 · Product & IP',
    domainId: 'support',
    aiRatio: '85 % IA • 15 % HUM',
    description:
      'Copilote technique client 24/7, alertes précoces de risque de churn, parcours d’activation et escalades contextualisées.',
    footerTag: 'Support Mesh',
    accent: 'secondary',
    monthlyPrice: 25,
    iconKey: 'forum',
  },
];

export const BRIDGE_ADAPTER_CATEGORIES: BridgeAdapterCategory[] = [
  {
    id: 'productivity',
    title: '1. Productivité & Espaces',
    accent: 'primary',
    iconKey: 'forum',
    adapters: [
      { name: 'Slack', latency: '11ms', protocol: 'Events API + mTLS' },
      { name: 'Google Workspace', latency: '16ms', protocol: 'OAuth2 + Push' },
      { name: 'Microsoft 365', latency: '19ms', protocol: 'Graph Webhooks' },
      { name: 'Notion', latency: '21ms', protocol: 'REST Sync v2' },
    ],
  },
  {
    id: 'dev-cloud',
    title: '2. Développeurs & Cloud Infra',
    accent: 'secondary',
    iconKey: 'terminal',
    adapters: [
      { name: 'GitHub CI', latency: '9ms', protocol: 'GitHub App Webhook' },
      { name: 'GitLab', latency: '14ms', protocol: 'Pipeline Bus' },
      { name: 'AWS Mesh', latency: '8ms', protocol: 'PrivateLink gRPC' },
      { name: 'Vercel', latency: '12ms', protocol: 'Edge Deploy Hook' },
      { name: 'Supabase', latency: '10ms', protocol: 'Realtime Logical Rep' },
    ],
  },
  {
    id: 'ai-models',
    title: '3. Modèles IA & Fournisseurs',
    accent: 'tertiary',
    iconKey: 'brain',
    adapters: [
      { name: 'OpenAI GPT-4o', latency: '14ms', protocol: 'Streaming Gateway' },
      { name: 'Claude 3.5 Sonnet', latency: '15ms', protocol: 'Anthropic Enclave' },
      { name: 'Gemini 2.5 Pro', latency: '11ms', protocol: 'Vertex Private VPC' },
      { name: 'Mistral Large', latency: '12ms', protocol: 'EU Sovereign API' },
    ],
  },
  {
    id: 'agent-harness',
    title: '4. Harnais & Moteurs d’Agents',
    accent: 'primary',
    iconKey: 'cpu',
    adapters: [
      { name: 'LangGraph', latency: '7ms', protocol: 'Native State Bus' },
      { name: 'CrewAI', latency: '13ms', protocol: 'Task Mesh' },
      { name: 'AutoGen', latency: '15ms', protocol: 'Actor Runtime' },
      { name: 'LlamaIndex', latency: '11ms', protocol: 'RAG Pipeline' },
      { name: 'Python Natif', latency: '5ms', protocol: 'WASM / Sandbox' },
    ],
  },
  {
    id: 'commerce',
    title: '5. Commerce & Engagement',
    accent: 'secondary',
    iconKey: 'payments',
    adapters: [
      { name: 'Stripe', latency: '13ms', protocol: 'Signed Webhooks' },
      { name: 'Shopify', latency: '17ms', protocol: 'Storefront + Admin' },
      { name: 'HubSpot CRM', latency: '18ms', protocol: 'Bi-directional Sync' },
      { name: 'Salesforce', latency: '22ms', protocol: 'Bulk + Streaming' },
    ],
  },
  {
    id: 'data',
    title: '6. Données & Bases Vectorielles',
    accent: 'tertiary',
    iconKey: 'database',
    adapters: [
      { name: 'PostgreSQL', latency: '6ms', protocol: 'CDC Logical Stream' },
      { name: 'Snowflake', latency: '19ms', protocol: 'Zero-Copy Share' },
      { name: 'Pinecone', latency: '10ms', protocol: 'gRPC Vector Index' },
      { name: 'Redis Vector', latency: '4ms', protocol: 'In-Memory Cluster' },
    ],
  },
];

export const SPATIAL_TOWERS: SpatialTower[] = [
  {
    id: 'tower-a',
    code: 'TOUR A',
    name: 'Pavillon Croissance',
    subtitle: '24 Agents Actifs en Flux',
    accent: 'primary',
    humans: 12,
    agents: 24,
    activeWorkflow: 'Enrichissement ICP + Campagnes Multi-Marchés',
    throughput: '6 420 ops/min',
  },
  {
    id: 'tower-b',
    code: 'TOUR B • CENTRAL',
    name: 'Noyau Exécutif & Escrow',
    subtitle: 'Chambre de Gouvernance Humaine',
    accent: 'secondary',
    elevated: true,
    humans: 16,
    agents: 42,
    activeWorkflow: 'Validation Budgets > 10k $ & Audit SOC2 Temps Réel',
    throughput: '100 % signatures vérifiées',
  },
  {
    id: 'tower-c',
    code: 'TOUR C',
    name: 'Forge Logicielle R&D',
    subtitle: 'Compilation & Tests Automatisés',
    accent: 'tertiary',
    humans: 14,
    agents: 52,
    activeWorkflow: 'Publication Modules Aspace + Tests Non-Régression',
    throughput: '412 builds/jour',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    code: '01 // DÉMARRER',
    name: 'Basic',
    monthlyPrice: 25,
    priceSuffix: '/ mois',
    description: 'Pour l’indépendant qui fait son premier pas : accès aux 6 offres et un premier résultat livré chaque mois.',
    accent: 'neutral',
    ctaLabel: 'Démarrer en Basic',
    features: [
      { label: 'Accès aux 6 offres de la marketplace', included: true },
      { label: '1 commande d’exécution standard / mois', included: true },
      { label: '1 agent exécutant pré-configuré', included: true },
      { label: '1 blueprint d’entreprise modèle à cloner', included: true },
      { label: 'Tableau de bord Control Tower (lecture)', included: true },
      { label: 'Agents par département & SLA 24 h', included: false },
    ],
  },
  {
    id: 'pro',
    code: '02 // DÉLÉGUER',
    name: 'Pro',
    monthlyPrice: 125,
    priceSuffix: '/ mois',
    description: 'Pour la petite entreprise qui délègue l’exécution : blueprint personnalisé, SOP automatisées, équipe d’agents supervisée.',
    featured: true,
    badge: 'LE PLUS CHOISI',
    accent: 'primary',
    ctaLabel: 'Passer en Pro',
    features: [
      { label: '5 commandes d’exécution / mois · SLA 72 h', included: true },
      { label: 'Blueprint personnalisé 10 couches', included: true },
      { label: '5 SOP automatisées + dashboard finance', included: true },
      { label: '3 agents exécutants + 1 agent manager', included: true },
      { label: 'Base de données dédiée + 3 intégrations', included: true },
      { label: '3 mises en relation qualifiées / trimestre', included: true },
    ],
  },
  {
    id: 'plus',
    code: '03 // OPÉRER LES 8 DÉPARTEMENTS',
    name: 'Plus · Souverain',
    monthlyPrice: 625,
    priceSuffix: '/ mois',
    description: 'Pour l’entreprise qui veut ses 8 départements opérés, sur une infrastructure souveraine sans verrouillage.',
    accent: 'secondary',
    ctaLabel: 'Opérer en Souverain',
    features: [
      { label: 'Jusqu’à 20 commandes / mois · SLA 24 h', included: true },
      { label: '8 agents, un par département, certifiés', included: true },
      { label: 'Parcours entreprise STG-01 → STG-04 accompagné', included: true },
      { label: 'Infra souveraine : modèles locaux + bascule', included: true },
      { label: 'Packaging IP complet + droit de revente', included: true },
      { label: 'Pipeline de partenariats géré', included: true },
    ],
  },
  {
    id: 'platform',
    code: '04 // CRÉER VOTRE PLATEFORME',
    name: 'Platform Creation',
    monthlyPrice: null,
    priceSuffix: '/ sur devis',
    description: 'Pour l’organisation qui veut sa propre plateforme ou une entreprise clé en main dont elle détient l’IP.',
    accent: 'neutral',
    ctaLabel: 'Demander un devis',
    features: [
      { label: 'Marketplace en marque blanche', included: true },
      { label: 'Entreprise clé en main, IP transférée au client', included: true },
      { label: 'Catalogue d’agents et de rôles propriétaire', included: true },
      { label: 'Infrastructure dédiée', included: true },
      { label: 'Programme partenaires / syndication', included: true },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: '1. Plateforme',
    links: [
      { label: 'Vue d’ensemble', href: '#control-plane' },
      { label: 'Studio d’Assemblage', href: '#factory' },
      { label: 'Workforce IA', href: '#workforce' },
      { label: 'Aspace Bridge', href: '#integrations' },
      { label: 'Campus Spatial', href: '#spatial' },
      { label: 'Noyau Core v4.2', href: '#architecture' },
    ],
  },
  {
    title: '2. Marketplace',
    links: [
      { label: 'Marchés de Capacités', href: '#ecosysteme' },
      { label: 'Modules à la Demande', href: '#modules' },
      { label: 'Espaces Prêts à l’Emploi', href: '#modules' },
      { label: '24+ Connecteurs', href: '#integrations' },
      { label: 'Blueprints Certifiés', href: '#factory' },
    ],
  },
  {
    title: '3. Solutions',
    links: [
      { label: 'Startups & Scale-ups', href: '#factory' },
      { label: 'Agences Autonomes', href: '#factory' },
      { label: 'PME & ETI Modernes', href: '#tarifs' },
      { label: 'Grands Comptes', href: '#tarifs' },
    ],
  },
  {
    title: '4. Ressources',
    links: [
      { label: 'Plan d’Architecture', href: '#architecture' },
      { label: 'Spécifications API', href: '#integrations' },
      { label: 'Télémétrie Système', href: '#control-plane' },
      { label: 'Livre Blanc', href: '#architecture' },
      { label: 'Communauté Opérateurs', href: '#ecosysteme' },
    ],
  },
  {
    title: '5. Entreprise',
    links: [
      { label: 'À propos d’Aspace', href: '#control-plane' },
      { label: 'Manifeste Produit', href: '#probleme' },
      { label: 'Sécurité & SOC2', href: '#tarifs' },
      { label: 'Déploiement Entreprise', href: '#tarifs' },
    ],
  },
  {
    title: '6. Légal & Runtime',
    links: [
      { label: 'Confidentialité RGPD', href: '#tarifs' },
      { label: 'Conditions d’Exécution', href: '#tarifs' },
      { label: 'Journaux d’Audit', href: '#control-plane' },
      { label: 'SLA Entreprise', href: '#tarifs' },
    ],
  },
];
