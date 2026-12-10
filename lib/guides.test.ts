import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTAINER_MAP,
  DIFFICULTY_MAP,
  EQUIPMENT_MAP,
  GROWING_SPACE_MAP,
  PLANT_CATEGORY_MAP,
  STARTING_PART_TILE_MAP,
} from '../i18n/translation-maps';
import {
  BRAND_NAME,
  LOCALE_META,
  resolveLocaleSwitchPath,
} from '../i18n/config';
import { getPathname } from '../i18n/navigation';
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
  getGuideCoverImage,
  getPlantBySlug,
  getStagingAssets,
} from './guides';

test('getAllPlants returns published carrot plant with localized English & Arabic translations', () => {
  const plants = getAllPlants();
  assert.equal(plants.length, 1);
  assert.equal(plants[0].category, 'VEGETABLE');
  assert.equal(plants[0].translations.en.slug, 'carrot');
  assert.equal(plants[0].translations.ar.slug, 'جزر');
});

test('filterPlants and counters filter cleanly across categories, parts, spaces, and containers', () => {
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

test('getPlantBySlug resolves English and Arabic (raw or encoded) slugs strictly per locale', () => {
  const carrotEn = getPlantBySlug('carrot', 'en');
  assert.ok(carrotEn);
  assert.equal(carrotEn.translations.en.name, 'Carrot');
  assert.equal(getPlantBySlug('جزر', 'en'), undefined);

  const carrotAr = getPlantBySlug('جزر', 'ar');
  assert.ok(carrotAr);
  assert.equal(carrotAr.translations.ar.name, 'جزر');
  assert.equal(getPlantBySlug(encodeURIComponent('جزر'), 'ar')?.id, carrotAr.id);

  const guide = getActiveGuide(carrotAr, undefined, 'ar');
  assert.ok(guide);
  assert.equal(guide.translations.en.slug, 'carrot-leafy-crown-regrowth');
  assert.equal(guide.translations.ar.slug, 'إعادة-إنبات-أوراق-رأس-الجزر');
  assert.equal(getGuideCoverImage(guide, carrotAr), '/images/carrot-top/step-5.jpg');
});

test('formatStepDayRange and formatDurationLabel localize days in en and ar', () => {
  assert.equal(formatStepDayRange(1, null, 'en'), 'Day 1');
  assert.equal(formatStepDayRange(3, 5, 'en'), 'Days 3–5');
  assert.equal(formatDurationLabel(12, 14, 'en'), '12–14 days');
  assert.equal(formatDurationLabel(10, null, 'en'), '10 days');

  assert.equal(formatStepDayRange(1, null, 'ar'), 'اليوم 1');
  assert.equal(formatStepDayRange(3, 5, 'ar'), 'الأيام 3–5');
  assert.equal(formatDurationLabel(12, 14, 'ar'), '12–14 يوم');
});

test('direct enum Maps resolve localized label, note, and examples directly without wrapper functions', () => {
  assert.equal(BRAND_NAME, 'Kitchen Crop');
  assert.equal(PLANT_CATEGORY_MAP.get('VEGETABLE')?.en.label, 'Vegetables');
  assert.equal(PLANT_CATEGORY_MAP.get('VEGETABLE')?.ar.label, 'خضروات');
  assert.equal(GROWING_SPACE_MAP.get('BALCONY')?.ar.label, 'الشرفة');
  assert.equal(CONTAINER_MAP.get('SHALLOW_DISH')?.ar.label, 'صحن ضحل');
  assert.ok(CONTAINER_MAP.get('SHALLOW_DISH')?.ar.note.includes('ماء'));
  assert.equal(EQUIPMENT_MAP.get('KNIFE')?.ar.label, 'سكين مطبخ نظيف');
  assert.equal(DIFFICULTY_MAP.get('EASY')?.ar.label, 'سهل');
  assert.equal(STARTING_PART_TILE_MAP.get('root-tops')?.ar.label, 'رؤوس الجذور');
});

test('localized next-intl pathnames translate full URL segments and resolve locale switching cleanly', () => {
  assert.equal(LOCALE_META.en.dir, 'ltr');
  assert.equal(LOCALE_META.ar.dir, 'rtl');

  const enPlantPath = getPathname({
    locale: 'en',
    href: { pathname: '/plants/[slug]', params: { slug: 'carrot' } },
  });
  const arPlantPath = getPathname({
    locale: 'ar',
    href: { pathname: '/plants/[slug]', params: { slug: 'جزر' } },
  });

  assert.equal(enPlantPath, '/en/plants/carrot');
  assert.equal(decodeURIComponent(arPlantPath), '/ar/نباتات/جزر');

  assert.equal(
    resolveLocaleSwitchPath({
      targetLocale: 'ar',
      currentLocale: 'en',
      currentPathname: enPlantPath,
      alternateHref: `https://example.com${arPlantPath}`,
    }),
    arPlantPath
  );

  assert.equal(
    resolveLocaleSwitchPath({
      targetLocale: 'en',
      currentLocale: 'ar',
      currentPathname: arPlantPath,
      currentSearch: '?step=2',
      alternateHref: null,
    }),
    `${arPlantPath.replace(/^\/ar/, '/en')}?step=2`
  );
});

test('calculateCompletionStats and getStagingAssets remain accurate across locales', () => {
  assert.deepEqual(calculateCompletionStats(['s1', 's1', 's2', 's3'], 5), {
    completedCount: 3,
    totalCount: 5,
    percentage: 60,
  });

  const enAssets = getStagingAssets('en');
  assert.equal(enAssets.length, 5);
  assert.equal(enAssets[0].downloadName, 'carrot-leafy-crown-regrowth-step-1.jpg');

  const arAssets = getStagingAssets('ar');
  assert.equal(arAssets.length, 5);
  assert.equal(arAssets[0].downloadName, 'إعادة-إنبات-أوراق-رأس-الجزر-step-1.jpg');
});
