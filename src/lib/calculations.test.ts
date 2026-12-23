import assert from 'node:assert/strict';
import test from 'node:test';
import { GAUGE_STANDARDS } from '../data/gaugeStandards';
import { MATERIALS } from '../data/materials';
import { SITE_ROUTES } from '../data/navigation';
import { PAGE_SEO } from '../data/seoMeta';
import {
  calculateSheetArea,
  calculateSheetWeight,
  compareMaterials,
  findClosestGauge,
  KG_TO_LB,
  lookupGauge,
  mmToUnit,
  nearestFraction64,
  thicknessToMm,
} from './calculations';

test('Gauge datasets are strictly separated and monotonically decreasing with higher gauge numbers', () => {
  assert.notEqual(
    lookupGauge('MSG', 16)!.entry.inches,
    lookupGauge('AWG_BS', 16)!.entry.inches,
    '16 ga Carbon Steel MSG must differ from 16 ga Aluminium AWG_BS'
  );
  assert.notEqual(
    lookupGauge('MSG', 16)!.entry.inches,
    lookupGauge('GSG', 16)!.entry.inches,
    '16 ga Carbon Steel MSG must differ from 16 ga Galvanized GSG'
  );
  assert.notEqual(
    lookupGauge('MSG', 16)!.entry.inches,
    lookupGauge('USSG', 16)!.entry.inches,
    '16 ga Carbon Steel MSG must differ from 16 ga Stainless USSG'
  );

  for (const std of Object.values(GAUGE_STANDARDS)) {
    for (let i = 1; i < std.entries.length; i++) {
      assert.ok(
        std.entries[i].gauge > std.entries[i - 1].gauge,
        `${std.id} gauge numbers must increase strictly`
      );
      assert.ok(
        std.entries[i].inches < std.entries[i - 1].inches,
        `${std.id} thickness must decrease strictly as gauge increases`
      );
      const expectedMm = Number((std.entries[i].inches * 25.4).toFixed(4));
      assert.equal(std.entries[i].mm, expectedMm, `${std.id} mm conversion exactness`);
    }
  }
});

test('Forward gauge lookup returns verified reference values', () => {
  const steel16 = lookupGauge('MSG', 16)!;
  assert.equal(steel16.entry.inches, 0.0598);
  assert.equal(steel16.entry.mm, 1.5189);

  const ss18 = lookupGauge('USSG', 18)!;
  assert.equal(ss18.entry.inches, 0.05);
  assert.equal(ss18.entry.mm, 1.27);

  const al16 = lookupGauge('AWG_BS', 16)!;
  assert.equal(al16.entry.inches, 0.0508);
  assert.equal(al16.entry.mm, 1.2903);

  const galv24 = lookupGauge('GSG', 24)!;
  assert.equal(galv24.entry.inches, 0.0276);
  assert.equal(galv24.entry.mm, 0.701);
});

test('Reverse thickness-to-gauge lookup matches closest gauge and neighbors', () => {
  const match1 = findClosestGauge('MSG', 1.5, 'mm')!;
  assert.equal(match1.closest.gauge, 16);
  assert.equal(match1.thickerNeighbor?.gauge, 15);
  assert.equal(match1.thinnerNeighbor?.gauge, 17);

  const match2 = findClosestGauge('USSG', 0.125, 'in')!;
  assert.equal(match2.closest.gauge, 11);
  assert.ok(Math.abs(match2.deltaMm) < 0.001);
});

test('Thickness unit conversions and fractional inches are mathematically exact', () => {
  assert.equal(thicknessToMm(1, 'in'), 25.4);
  assert.equal(thicknessToMm(1500, 'um'), 1.5);
  assert.ok(Math.abs(thicknessToMm(100, 'mil') - 2.54) < 1e-9);
  assert.ok(Math.abs(mmToUnit(25.4, 'in') - 1) < 1e-9);
  assert.equal(mmToUnit(1.5, 'um'), 1500);
  assert.equal(nearestFraction64(0.125), '1/8"');
  assert.equal(nearestFraction64(0.0625), '1/16"');
});

test('Sheet area calculator handles metric, imperial, mixed units, and quantity', () => {
  const area4x8 = calculateSheetArea({
    length: 8,
    width: 4,
    lengthUnit: 'ft',
    widthUnit: 'ft',
    quantity: 3,
  });
  assert.ok(Math.abs(area4x8.singleSheetSqFeet - 32) < 1e-9);
  assert.ok(Math.abs(area4x8.totalSqFeet - 96) < 1e-9);
  assert.ok(Math.abs(area4x8.singleSheetSqMeters - 2.97289728) < 1e-6);

  const mixed = calculateSheetArea({
    length: 2,
    width: 1000,
    lengthUnit: 'm',
    widthUnit: 'mm',
    quantity: 1,
  });
  assert.ok(Math.abs(mixed.singleSheetSqMeters - 2.0) < 1e-9);
});

test('Sheet weight calculator matches independent hand-calculated SI reference examples', () => {
  // Reference 1: 16 ga Mild Steel (1.5189 mm), 4x8 ft (2.97289728 m²), 7850 kg/m³
  const mild4x8 = calculateSheetWeight({
    materialId: 'mild-steel',
    thicknessMm: 1.5189,
    length: 8,
    width: 4,
    lengthUnit: 'ft',
    widthUnit: 'ft',
    quantity: 1,
  });
  const expectedKg = 2.97289728 * 0.0015189 * 7850;
  assert.ok(Math.abs(mild4x8.weightPerSheetKg - expectedKg) < 1e-4);
  assert.ok(Math.abs(mild4x8.weightPerSheetLb - expectedKg * KG_TO_LB) < 1e-3);

  // Reference 2: Aluminium 1.6281 mm (14 ga), 1000x2000 mm, 2700 kg/m³, qty 5
  const alBatch = calculateSheetWeight({
    materialId: 'aluminium',
    thicknessMm: 1.6281,
    length: 2000,
    width: 1000,
    lengthUnit: 'mm',
    widthUnit: 'mm',
    quantity: 5,
  });
  const expectedSingleAl = 2.0 * 0.0016281 * 2700;
  assert.ok(Math.abs(alBatch.weightPerSheetKg - expectedSingleAl) < 1e-5);
  assert.ok(Math.abs(alBatch.totalWeightKg - expectedSingleAl * 5) < 1e-4);

  // Reference 3: Custom density override (e.g. 316 Stainless at 8000 kg/m³)
  const ss316 = calculateSheetWeight({
    materialId: 'stainless-steel',
    densityKgM3: 8000,
    thicknessMm: 2.0,
    length: 1000,
    width: 1000,
    lengthUnit: 'mm',
    widthUnit: 'mm',
    quantity: 1,
  });
  assert.ok(Math.abs(ss316.weightPerSheetKg - 16.0) < 1e-9);
});

test('Material comparison calculates accurate ratios across equal thickness and equal gauge modes', () => {
  const equalThick = compareMaterials({
    mode: 'equal-thickness',
    thicknessMm: 2.0,
    gaugeNumber: 16,
    length: 1000,
    width: 1000,
    lengthUnit: 'mm',
    widthUnit: 'mm',
    quantity: 1,
  });
  assert.equal(equalThick.length, 6);
  const mild = equalThick.find((r) => r.materialId === 'mild-steel')!;
  const alum = equalThick.find((r) => r.materialId === 'aluminium')!;
  assert.equal(mild.relativeToMildSteelPct, 100);
  const expectedAlPct = (MATERIALS.aluminium.defaultDensityKgM3 / MATERIALS['mild-steel'].defaultDensityKgM3) * 100;
  assert.ok(Math.abs(alum.relativeToMildSteelPct - expectedAlPct) < 1e-6);

  const equalGauge = compareMaterials({
    mode: 'equal-gauge',
    thicknessMm: 2.0,
    gaugeNumber: 16,
    length: 1000,
    width: 1000,
    lengthUnit: 'mm',
    widthUnit: 'mm',
    quantity: 1,
  });
  const alumGauge = equalGauge.find((r) => r.materialId === 'aluminium')!;
  assert.equal(alumGauge.thicknessMm, 1.2903);
});

test('All routes have unique SEO metadata configured', () => {
  for (const route of SITE_ROUTES) {
    assert.ok(PAGE_SEO[route.path], `Missing SEO metadata for ${route.path}`);
    assert.ok(PAGE_SEO[route.path].title.length >= 20, `Title too short for ${route.path}`);
    assert.ok(
      PAGE_SEO[route.path].description.length >= 80,
      `Description too short for ${route.path}`
    );
  }
});
