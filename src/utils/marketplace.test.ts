import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRIDGE_ADAPTER_CATEGORIES,
  DEPARTMENT_MODULES,
} from '../data/marketplaceData';
import {
  computePlanPrice,
  computeStackSummary,
  filterAdapterCategories,
  formatEuroPrice,
  mergeBlueprintModules,
  toggleModuleId,
  validateDemoForm,
} from './marketplace';

test('computePlanPrice applies 20% discount for annual billing and preserves custom tier', () => {
  assert.equal(computePlanPrice(490, 'monthly'), 490);
  assert.equal(computePlanPrice(490, 'annual'), 392);
  assert.equal(computePlanPrice(1890, 'annual'), 1512);
  assert.equal(computePlanPrice(null, 'annual'), null);
});

test('formatEuroPrice formats thousands with French spacing and custom label', () => {
  assert.equal(formatEuroPrice(490), '490 €');
  assert.equal(formatEuroPrice(1890), '1 890 €');
  assert.equal(formatEuroPrice(null), 'Sur mesure');
});

test('toggleModuleId adds and removes module ids without duplicates', () => {
  const added = toggleModuleId(['finance'], 'sales');
  assert.deepEqual(added, ['finance', 'sales']);
  const removed = toggleModuleId(added, 'finance');
  assert.deepEqual(removed, ['sales']);
});

test('mergeBlueprintModules unions blueprint modules without duplicating existing ids', () => {
  const merged = mergeBlueprintModules(['finance', 'hr'], ['finance', 'sales', 'marketing']);
  assert.deepEqual(merged, ['finance', 'hr', 'sales', 'marketing']);
});

test('computeStackSummary sums selected modules and calculates annual savings', () => {
  const monthly = computeStackSummary(['finance', 'sales'], DEPARTMENT_MODULES, 'monthly');
  assert.equal(monthly.modules.length, 2);
  assert.equal(monthly.monthlySubtotal, 530);
  assert.equal(monthly.effectiveMonthlyTotal, 530);
  assert.equal(monthly.annualSavings, 0);

  const annual = computeStackSummary(['finance', 'sales'], DEPARTMENT_MODULES, 'annual');
  assert.equal(annual.effectiveMonthlyTotal, 424);
  assert.equal(annual.annualSavings, (530 - 424) * 12);
});

test('validateDemoForm rejects empty and malformed inputs and accepts valid data', () => {
  const emptyRes = validateDemoForm({
    fullName: '',
    email: 'invalid-email',
    company: '',
    plan: 'Professionnel',
    notes: '',
  });
  assert.equal(emptyRes.valid, false);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.company);

  const validRes = validateDemoForm({
    fullName: 'Camille Laurent',
    email: 'camille@atelier-nord.fr',
    company: 'Atelier Nord SAS',
    plan: 'Professionnel',
    notes: 'Déploiement 5 espaces',
  });
  assert.equal(validRes.valid, true);
  assert.deepEqual(validRes.errors, {});
});

test('filterAdapterCategories narrows adapters by name or protocol', () => {
  const stripeOnly = filterAdapterCategories(BRIDGE_ADAPTER_CATEGORIES, 'stripe');
  assert.equal(stripeOnly.length, 1);
  assert.equal(stripeOnly[0].adapters.length, 1);
  assert.equal(stripeOnly[0].adapters[0].name, 'Stripe');

  const all = filterAdapterCategories(BRIDGE_ADAPTER_CATEGORIES, '');
  assert.equal(all.length, BRIDGE_ADAPTER_CATEGORIES.length);
});
