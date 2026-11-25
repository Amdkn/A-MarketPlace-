import { useEffect, useState } from 'react';
import { ConsoleDrawer } from './components/ConsoleDrawer';
import { DemoModal } from './components/DemoModal';
import { FactoryAndModules } from './components/FactoryAndModules';
import { Header } from './components/Header';
import { HeroControlPlane } from './components/HeroControlPlane';
import { PricingAndCta } from './components/PricingAndCta';
import { ProblemAndArchitecture } from './components/ProblemAndArchitecture';
import { WorkforceBridgeSpatial } from './components/WorkforceBridgeSpatial';
import type { BillingCycle, BlueprintSpec, PricingTier } from './data/marketplaceData';
import { mergeBlueprintModules, toggleModuleId } from './utils/marketplace';

const STORAGE_KEY = 'aspace_marketplace_deployed_modules_v1';

function loadInitialModules(): string[] {
  if (typeof window === 'undefined') return ['finance', 'sales'];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return ['finance', 'sales'];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return ['finance', 'sales'];
}

export default function App() {
  const [activeDomainId, setActiveDomainId] = useState<string>('finance');
  const [deployedModuleIds, setDeployedModuleIds] = useState<string[]>(loadInitialModules);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [consoleOpen, setConsoleOpen] = useState<boolean>(false);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);
  const [demoPlan, setDemoPlan] = useState<string>('Professionnel');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(deployedModuleIds));
    } catch {
      // Ignore storage write errors
    }
  }, [deployedModuleIds]);

  const handleToggleModule = (moduleId: string) => {
    setDeployedModuleIds((prev) => toggleModuleId(prev, moduleId));
  };

  const handleDeployBlueprint = (blueprint: BlueprintSpec) => {
    setDeployedModuleIds((prev) => mergeBlueprintModules(prev, blueprint.moduleIds));
    setConsoleOpen(true);
  };

  const handleOpenDemo = (plan?: string) => {
    setDemoPlan(plan ?? 'Professionnel');
    setDemoModalOpen(true);
  };

  const handleSelectPlan = (tier: PricingTier) => {
    if (tier.id === 'enterprise') {
      handleOpenDemo('Entreprise Core');
    } else {
      handleOpenDemo(tier.name);
    }
  };

  const handleSelectDomainAndScroll = (domainId: string) => {
    setActiveDomainId(domainId);
    const el = document.getElementById('control-plane');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface font-sans">
      <Header
        deployedCount={deployedModuleIds.length}
        onOpenConsole={() => setConsoleOpen(true)}
        onOpenDemo={handleOpenDemo}
      />

      <main className="w-full bg-surface-container-lowest">
        <div className="flex flex-col w-full text-on-surface">
          <HeroControlPlane
            activeDomainId={activeDomainId}
            onSelectDomain={setActiveDomainId}
            deployedModuleIds={deployedModuleIds}
            onToggleModule={handleToggleModule}
            onOpenConsole={() => setConsoleOpen(true)}
            onOpenDemo={handleOpenDemo}
          />

          <ProblemAndArchitecture onSelectDomainAndScroll={handleSelectDomainAndScroll} />

          <FactoryAndModules
            deployedModuleIds={deployedModuleIds}
            onToggleModule={handleToggleModule}
            onDeployBlueprint={handleDeployBlueprint}
          />

          <WorkforceBridgeSpatial onOpenConsole={() => setConsoleOpen(true)} />

          <PricingAndCta
            billingCycle={billingCycle}
            onChangeBillingCycle={setBillingCycle}
            onSelectPlan={handleSelectPlan}
            onOpenConsole={() => setConsoleOpen(true)}
            onOpenDemo={handleOpenDemo}
          />
        </div>
      </main>

      <ConsoleDrawer
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        deployedModuleIds={deployedModuleIds}
        billingCycle={billingCycle}
        onChangeBillingCycle={setBillingCycle}
        onToggleModule={handleToggleModule}
        onClearModules={() => setDeployedModuleIds([])}
        onOpenDemo={handleOpenDemo}
      />

      <DemoModal
        open={demoModalOpen}
        initialPlan={demoPlan}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
