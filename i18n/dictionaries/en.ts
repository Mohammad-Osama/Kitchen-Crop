import type { TranslationDictionary } from './types';

export const enDictionary: TranslationDictionary = {
  meta: {
    siteTitle: 'Kitchen Crop · Homegrown Scraps, Seeds & Small Pot Guides',
    siteDescription:
      'Visual step-by-step guides for growing everyday kitchen scraps, seeds, cuttings, and small indoor or balcony pots at home.',
    homeTitle: 'Kitchen Crop · Homegrown Scraps, Seeds & Small Pot Guides',
    homeDescription:
      'Clear photo-led steps for starting produce in shallow dishes, water jars, damp paper towels, and compact indoor or balcony pots.',
    plantTitleTemplate: '{plant} · {guide} | Kitchen Crop',
  },
  nav: {
    primaryAriaLabel: 'Primary navigation',
    browseGuides: 'Browse Guides',
    carrotSample: 'Carrot Sample',
    switchLanguageAriaLabel: 'Switch language',
  },
  home: {
    eyebrow: 'HOMEGROWN GUIDES · COUNTERS, WINDOWSILLS & BALCONY POTS',
    headline: 'Grow everyday scraps, seeds, and small pots at home.',
    subheadline:
      'Clear photo-led steps for starting produce in shallow dishes, water jars, damp paper towels, and compact indoor or balcony pots.',
    mosaicAlts: {
      carrot: 'Carrot',
      waterJar: 'Water Jar',
      smallPot: 'Small Pot',
    },
    filters: {
      categoryLabel: 'Plant Category',
      spaceLabel: 'Where You Grow',
      reset: 'Reset filters',
    },
    startingPartSection: {
      heading: 'Browse by Starting Part',
      subtitle: 'Pick the part you have in hand to filter matching guides.',
      tileSubtitleLive: '{count} guide · {examples}',
      tileSubtitleSoon: 'Upcoming · {examples}',
    },
    containerSection: {
      heading: 'Browse by Container',
      subtitle:
        'Filter by shallow dish, glass jar, damp paper towel, or small indoor and balcony pots.',
      guideCountSingle: '{count} guide',
      guideCountPlural: '{count} guides',
      upcoming: 'Upcoming',
    },
    resultsSection: {
      defaultHeading: 'Start With Carrot',
      filteredHeading: 'Matching Guides',
      whereItGrows: 'Where it grows:',
      openCarouselCta: 'Open Step Carousel',
      emptyMessage:
        'No guides match that filter yet—reset to view the Carrot guide.',
      emptyResetCta: 'Show Carrot Guide',
    },
  },
  guide: {
    breadcrumbAriaLabel: 'Breadcrumb',
    allGuides: 'All Guides',
    whatToExpect: 'What to expect:',
    whatYouNeed: 'What you need:',
    whereItGrows: 'Where it grows:',
    stepOfTotal: 'Step {current} of {total} · {dayRange}',
    completedOfTotal: '{done} of {total} steps marked done',
    progressAriaLabel: 'Guide progress',
    stepSelectorAriaLabel: 'Step selector',
    stepTabPrefix: 'Step {number} · {dayRange}',
    previousStepAriaLabel: 'Previous step',
    nextStepAriaLabel: 'Next step',
    whatYouSee: 'What you will see',
    whatToDo: 'What to do',
    tipLabel: 'Tip:',
    markStepDone: 'Mark step {step} done',
    stepCompleted: 'Step {step} completed',
    resetChecklist: 'Reset',
    daySingle: 'Day {day}',
    dayRange: 'Days {start}–{end}',
    durationSingle: '{min} days',
    durationRange: '{min}–{max} days',
  },
  footer: {
    tagline:
      'Practical homegrown guides for kitchen scraps, seeds, and small indoor or balcony pots.',
    browseGuides: 'Browse Guides',
    carrotGuide: 'Carrot Guide',
  },
  devAssets: {
    backToCarrot: 'Back to Carrot Top Guide',
    eyebrow: 'Asset Review & Download',
    heading: 'Carrot Top Staging Images',
    description:
      'Inspect each 3:2 generated photo and download the original files directly before uploading them into your Cloudinary folder structure.',
    copyPath: 'Copy path',
    copied: 'Copied',
    downloadImage: 'Download Image',
  },
};
