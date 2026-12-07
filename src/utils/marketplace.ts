import type { BillingCycle, MarketplaceModule } from '../data/marketplaceData';

export const ANNUAL_DISCOUNT_RATE = 0; // grille Drive : annuel = 12 × mensuel

export function computePlanPrice(
  monthlyPrice: number | null,
  cycle: BillingCycle,
): number | null {
  if (monthlyPrice === null) return null;
  if (cycle === 'annual') {
    return monthlyPrice * 12;
  }
  return monthlyPrice;
}

export function formatEuroPrice(amount: number | null): string {
  if (amount === null) return 'Sur devis';
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} $`;
}

export function toggleModuleId(currentIds: string[], moduleId: string): string[] {
  if (currentIds.includes(moduleId)) {
    return currentIds.filter((id) => id !== moduleId);
  }
  return [...currentIds, moduleId];
}

export function mergeBlueprintModules(
  currentIds: string[],
  blueprintModuleIds: string[],
): string[] {
  const set = new Set(currentIds);
  for (const id of blueprintModuleIds) {
    set.add(id);
  }
  return Array.from(set);
}

export function computeStackSummary(
  deployedIds: string[],
  catalog: MarketplaceModule[],
  cycle: BillingCycle,
): {
  modules: MarketplaceModule[];
  monthlySubtotal: number;
  effectiveMonthlyTotal: number;
  annualSavings: number;
} {
  const idSet = new Set(deployedIds);
  const modules = catalog.filter((m) => idSet.has(m.id));
  const monthlySubtotal = modules.reduce((sum, item) => sum + item.monthlyPrice, 0);
  const effectiveMonthlyTotal =
    cycle === 'annual'
      ? Math.round(monthlySubtotal * (1 - ANNUAL_DISCOUNT_RATE))
      : monthlySubtotal;
  const annualSavings =
    cycle === 'annual' ? (monthlySubtotal - effectiveMonthlyTotal) * 12 : 0;

  return {
    modules,
    monthlySubtotal,
    effectiveMonthlyTotal,
    annualSavings,
  };
}

export interface DemoFormInput {
  fullName: string;
  email: string;
  company: string;
  plan: string;
  notes: string;
}

export interface DemoFormValidation {
  valid: boolean;
  errors: Partial<Record<keyof DemoFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateDemoForm(input: DemoFormInput): DemoFormValidation {
  const errors: Partial<Record<keyof DemoFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Veuillez saisir votre nom complet (2 caractères minimum).';
  }

  if (!input.email.trim()) {
    errors.email = 'Veuillez saisir votre adresse e-mail professionnelle.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Format d’adresse e-mail invalide (ex. nom@entreprise.fr).';
  }

  if (!input.company.trim() || input.company.trim().length < 2) {
    errors.company = 'Veuillez indiquer le nom de votre organisation.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterAdapterCategories<
  T extends { title: string; adapters: { name: string; protocol: string }[] },
>(categories: T[], query: string): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return categories;
  return categories
    .map((category) => {
      const titleMatches = category.title.toLowerCase().includes(trimmed);
      const matchingAdapters = titleMatches
        ? category.adapters
        : category.adapters.filter(
            (adapter) =>
              adapter.name.toLowerCase().includes(trimmed) ||
              adapter.protocol.toLowerCase().includes(trimmed),
          );
      return {
        ...category,
        adapters: matchingAdapters,
      };
    })
    .filter((category) => category.adapters.length > 0);
}
