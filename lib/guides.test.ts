import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCompletionStats,
  countPlantsByCategory,
  countPlantsByContainer,
  countPlantsByGrowingSpace,
  countPlantsByStartingParts,
  filterPlants,
  formatDurationLabel,
  formatStepDayRange,
  getActiveGuide,
  getAllPlants,
  getEquipmentItems,
  getGuideCoverImage,
  getPlantBySlug,
  getStagingAssets,
} from './guides';

test('getAllPlants returns the published carrot starter catalog', () => {
  const plants = getAllPlants();
  assert.equal(plants.length, 1);
  assert.equal(plants[0].slug, 'carrot');
  assert.equal(plants[0].category, 'VEGETABLE');
});

test('filterPlants filters by category, startingParts, growingSpace, and containerType', () => {
  const plants = getAllPlants();
  assert.equal(filterPlants(plants, {}).length, 1);
  assert.equal(filterPlants(plants, { category: 'VEGETABLE' }).length, 1);
  assert.equal(filterPlants(plants, { category: 'FRUIT' }).length, 0);
  assert.equal(
    filterPlants(plants, {
      startingParts: ['ROOT_TOP'],
      growingSpace: 'KITCHEN_COUNTER',
      containerType: 'SHALLOW_DISH',
    }).length,
    1
  );
  assert.equal(filterPlants(plants, { growingSpace: 'BALCONY' }).length, 0);
  assert.equal(filterPlants(plants, { startingParts: ['SEED', 'PIT'] }).length, 0);
  assert.equal(filterPlants(plants, { containerType: 'WATER_JAR' }).length, 0);

  assert.equal(countPlantsByCategory(plants, 'VEGETABLE'), 1);
  assert.equal(countPlantsByCategory(plants, 'HERB'), 0);
  assert.equal(countPlantsByStartingParts(plants, ['ROOT_TOP']), 1);
  assert.equal(countPlantsByStartingParts(plants, ['SEED', 'PIT']), 0);
  assert.equal(countPlantsByGrowingSpace(plants, 'WINDOWSILL'), 1);
  assert.equal(countPlantsByGrowingSpace(plants, 'BALCONY'), 0);
  assert.equal(countPlantsByContainer(plants, 'SHALLOW_DISH'), 1);
  assert.equal(countPlantsByContainer(plants, 'SMALL_POT'), 0);
});

test('getPlantBySlug and getActiveGuide resolve carrot guide and fallback cover to last step', () => {
  const carrot = getPlantBySlug('carrot');
  assert.ok(carrot);
  assert.equal(carrot.name, 'Carrot');
  assert.equal(getPlantBySlug('unknown-plant'), undefined);

  const guide = getActiveGuide(carrot);
  assert.ok(guide);
  assert.equal(guide.slug, 'carrot-leafy-crown-regrowth');
  assert.equal(getActiveGuide(carrot, 'missing')?.slug, 'carrot-leafy-crown-regrowth');
  assert.equal(getGuideCoverImage(guide, carrot), '/images/carrot-top/step-5.jpg');
});

test('formatStepDayRange and formatDurationLabel format single days and ranges cleanly', () => {
  assert.equal(formatStepDayRange(1, null), 'Day 1');
  assert.equal(formatStepDayRange(3, 5), 'Days 3–5');
  assert.equal(formatDurationLabel(12, 14), '12–14 days');
  assert.equal(formatDurationLabel(10, null), '10 days');
});

test('getEquipmentItems maps finalized equipment enum values in order', () => {
  const items = getEquipmentItems(['KNIFE', 'CLEAN_WATER']);
  assert.equal(items.length, 2);
  assert.equal(items[0].id, 'KNIFE');
  assert.equal(items[1].id, 'CLEAN_WATER');
});

test('calculateCompletionStats deduplicates and clamps step counts', () => {
  assert.deepEqual(calculateCompletionStats([], 5), {
    completedCount: 0,
    totalCount: 5,
    percentage: 0,
  });

  assert.deepEqual(calculateCompletionStats(['s1', 's1', 's2', 's3'], 5), {
    completedCount: 3,
    totalCount: 5,
    percentage: 60,
  });

  assert.deepEqual(calculateCompletionStats(['s1', 's2', 's3', 's4', 's5', 's6'], 5), {
    completedCount: 5,
    totalCount: 5,
    percentage: 100,
  });
});

test('getStagingAssets lists all 5 carrot step assets', () => {
  const assets = getStagingAssets();
  assert.equal(assets.length, 5);
  assert.equal(assets[0].cloudinaryTarget, 'plants/carrot/carrot-top/step-1.jpg');
  assert.equal(assets[4].cloudinaryTarget, 'plants/carrot/carrot-top/step-5.jpg');
});
