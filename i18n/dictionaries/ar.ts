import type { TranslationDictionary } from './types';

export const arDictionary: TranslationDictionary = {
  meta: {
    siteTitle: 'Kitchen Crop · أدلة الزراعة المنزلية من البذور والبقايا والأصص الصغيرة',
    siteDescription:
      'أدلة مصورة خطوة بخطوة لإنبات بقايا الخضار والفواكه والبذور والعقل في المنزل باستخدام أدوات بسيطة أو أصص صغيرة للشرفة والداخل.',
    homeTitle: 'Kitchen Crop · أدلة الزراعة المنزلية من البذور والبقايا والأصص الصغيرة',
    homeDescription:
      'خطوات واضحة بالصور للبدء باستخدام صحن ماء ضحل، أو مرطبان زجاجي، أو منديل رطب، أو أصيص صغير على النافذة أو الشرفة.',
    plantTitleTemplate: '{plant} · {guide} | Kitchen Crop',
  },
  nav: {
    primaryAriaLabel: 'التنقل الرئيسي',
    browseGuides: 'تصفح الأدلة',
    carrotSample: 'دليل الجزر',
    switchLanguageAriaLabel: 'تغيير اللغة',
  },
  home: {
    eyebrow: 'أدلة منزلية · طاولة المطبخ، عتبة النافذة، وأصص الشرفة',
    headline: 'ازرع بقايا المطبخ والبذور والأصص الصغيرة في منزلك.',
    subheadline:
      'خطوات مصورة سهلة للبدء في صحن ضحل أو مرطبان ماء أو منديل رطب أو أصيص صغير في الغرفة أو الشرفة.',
    mosaicAlts: {
      carrot: 'جزر',
      waterJar: 'مرطبان ماء',
      smallPot: 'أصيص صغير',
    },
    filters: {
      categoryLabel: 'تصنيف النبات',
      spaceLabel: 'مكان الزراعة',
      reset: 'إعادة ضبط التصفية',
    },
    startingPartSection: {
      heading: 'تصفح حسب الجزء الذي تبدأ منه',
      subtitle: 'اختر الجزء المتوفر لديك لتصفية الأدلة المناسبة.',
      tileSubtitleLive: '{count} دليل · {examples}',
      tileSubtitleSoon: 'قريباً · {examples}',
    },
    containerSection: {
      heading: 'تصفح حسب الوعاء المستخدم',
      subtitle:
        'اختر بين صحن ضحل أو مرطبان ماء أو منديل رطب أو أصيص صغير للداخل والشرفة.',
      guideCountSingle: '{count} دليل',
      guideCountPlural: '{count} أدلة',
      upcoming: 'قريباً',
    },
    resultsSection: {
      defaultHeading: 'ابدأ بدليل الجزر',
      filteredHeading: 'الأدلة المطابقة',
      whereItGrows: 'أين ينمو:',
      openCarouselCta: 'افتح خطوات الدليل',
      emptyMessage:
        'لا توجد أدلة مطابقة لهذه التصفية حالياً — أعد الضبط لعرض دليل الجزر.',
      emptyResetCta: 'عرض دليل الجزر',
    },
  },
  guide: {
    breadcrumbAriaLabel: 'مسار الصفحة',
    allGuides: 'كل الأدلة',
    whatToExpect: 'ماذا تتوقع:',
    whatYouNeed: 'ما ستحتاجه:',
    whereItGrows: 'أين ينمو:',
    stepOfTotal: 'الخطوة {current} من {total} · {dayRange}',
    completedOfTotal: 'تم إنجاز {done} من {total} خطوات',
    progressAriaLabel: 'نسبة التقدم في الدليل',
    stepSelectorAriaLabel: 'اختيار الخطوة',
    stepTabPrefix: 'خطوة {number} · {dayRange}',
    previousStepAriaLabel: 'الخطوة السابقة',
    nextStepAriaLabel: 'الخطوة التالية',
    whatYouSee: 'ما ستلاحظه',
    whatToDo: 'ما يجب فعله',
    tipLabel: 'نصيحة:',
    markStepDone: 'تحديد الخطوة {step} كمكتملة',
    stepCompleted: 'اكتملت الخطوة {step}',
    resetChecklist: 'إعادة ضبط',
    daySingle: 'اليوم {day}',
    dayRange: 'الأيام {start}–{end}',
    durationSingle: '{min} يوم',
    durationRange: '{min}–{max} يوم',
  },
  footer: {
    tagline:
      'أدلة عملية لزراعة بقايا الطعام والبذور والأصص الصغيرة داخل المنزل وعلى الشرفة.',
    browseGuides: 'تصفح الأدلة',
    carrotGuide: 'دليل الجزر',
  },
  devAssets: {
    backToCarrot: 'العودة إلى دليل الجزر',
    eyebrow: 'مراجعة الصور وتحميلها',
    heading: 'صور دليل رأس الجزر',
    description:
      'راجع كل صورة بنسبة 3:2 وحمّل الملفات الأصلية قبل رفعها إلى مجلدات Cloudinary.',
    copyPath: 'نسخ المسار',
    copied: 'تم النسخ',
    downloadImage: 'تحميل الصورة',
  },
};
