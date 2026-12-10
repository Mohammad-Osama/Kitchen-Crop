export type TranslationDictionary = {
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    plantTitleTemplate: string;
  };
  nav: {
    primaryAriaLabel: string;
    browseGuides: string;
    carrotSample: string;
    switchLanguageAriaLabel: string;
  };
  home: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    mosaicAlts: {
      carrot: string;
      waterJar: string;
      smallPot: string;
    };
    filters: {
      categoryLabel: string;
      spaceLabel: string;
      reset: string;
    };
    startingPartSection: {
      heading: string;
      subtitle: string;
      tileSubtitleLive: string;
      tileSubtitleSoon: string;
    };
    containerSection: {
      heading: string;
      subtitle: string;
      guideCountSingle: string;
      guideCountPlural: string;
      upcoming: string;
    };
    resultsSection: {
      defaultHeading: string;
      filteredHeading: string;
      whereItGrows: string;
      openCarouselCta: string;
      emptyMessage: string;
      emptyResetCta: string;
    };
  };
  guide: {
    breadcrumbAriaLabel: string;
    allGuides: string;
    whatToExpect: string;
    whatYouNeed: string;
    whereItGrows: string;
    stepOfTotal: string;
    completedOfTotal: string;
    progressAriaLabel: string;
    stepSelectorAriaLabel: string;
    stepTabPrefix: string;
    previousStepAriaLabel: string;
    nextStepAriaLabel: string;
    whatYouSee: string;
    whatToDo: string;
    tipLabel: string;
    markStepDone: string;
    stepCompleted: string;
    resetChecklist: string;
    daySingle: string;
    dayRange: string;
    durationSingle: string;
    durationRange: string;
  };
  footer: {
    tagline: string;
    browseGuides: string;
    carrotGuide: string;
  };
  devAssets: {
    backToCarrot: string;
    eyebrow: string;
    heading: string;
    description: string;
    copyPath: string;
    copied: string;
    downloadImage: string;
  };
};
