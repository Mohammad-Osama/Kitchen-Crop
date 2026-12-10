import type { PlantRecord } from './types';

export const CARROT_GUIDE: PlantRecord = {
  id: 'plant-carrot',
  category: 'VEGETABLE',
  imageUrl: '/images/carrot-top/step-5.jpg',
  status: 'PUBLISHED',
  translations: {
    en: {
      locale: 'en',
      slug: 'carrot',
      name: 'Carrot',
      summary:
        'Regrow crisp, feathery carrot greens indoors using only the leftover crown slice and a shallow dish of water.',
    },
    ar: {
      locale: 'ar',
      slug: 'جزر',
      name: 'جزر',
      summary:
        'أعد إنبات أوراق الجزر الخضراء الطازجة داخل المنزل باستخدام الجزء العلوي المتبقي وصحن ماء ضحل فقط.',
    },
  },
  guides: [
    {
      id: 'guide-carrot-crown-dish',
      startingPart: 'ROOT_TOP',
      growingSpaces: ['KITCHEN_COUNTER', 'WINDOWSILL'],
      containerType: 'SHALLOW_DISH',
      equipment: ['KNIFE', 'CLEAN_WATER'],
      difficulty: 'EASY',
      daysMin: 12,
      daysMax: 14,
      status: 'PUBLISHED',
      translations: {
        en: {
          locale: 'en',
          slug: 'carrot-leafy-crown-regrowth',
          title: 'Leafy Crown Regrowth',
          intro:
            'When you cook with whole carrots, the top 2.5 cm crown still holds active growth buds. Resting it cut-side down in a thin film of water prompts fresh green stems and fine roots—no pot or soil needed.',
          outcomeNote:
            'This method regrows fresh, edible carrot tops (great as an herb garnish or pesto), not a new underground orange root.',
        },
        ar: {
          locale: 'ar',
          slug: 'إعادة-إنبات-أوراق-رأس-الجزر',
          title: 'إعادة إنبات الأوراق من رأس الجزر',
          intro:
            'عند تقطيع الجزر الكامل، يحتفظ الجزء العلوي (نحو 2.5 سم) ببراعم نمو نشطة. وضعه على جهة القطع داخل طبقة رقيقة من الماء يحفّز نمو سيقان خضراء طازجة وجذور دقيقة دون الحاجة إلى تربة أو أصيص.',
          outcomeNote:
            'تُنتج هذه الطريقة أوراق جزر خضراء طازجة صالحة للأكل (ممتازة للسلطات أو التزيين)، ولا تُكوّن جذر جزر برتقالياً جديداً.',
        },
      },
      steps: [
        {
          id: 'carrot-top-step-1',
          stepNumber: 1,
          dayStart: 1,
          dayEnd: null,
          imageUrl: '/images/carrot-top/step-1.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-1.jpg',
          translations: {
            en: {
              locale: 'en',
              title: 'Slice a clean 2.5 cm carrot crown',
              whatYouSee:
                'A firm, fresh carrot with a flat orange cross-section just below the stem base, plus any older leaves trimmed back to about 1 cm.',
              whatToDo:
                'Cut straight across the top 2.5 cm of a firm carrot. Trim away long wilted stems so only short green stubs remain at the crown center.',
              tip: 'Pick a carrot that still feels crisp—dried or rubbery tops take much longer to wake up.',
            },
            ar: {
              locale: 'ar',
              title: 'اقطع رأس جزر نظيفاً بسمك 2.5 سم',
              whatYouSee:
                'قطعة جزر طازجة ومتماسكة بمقطع عرضي مستوٍ أسفل قاعدة الأوراق، مع تقليم الأوراق القديمة إلى نحو 1 سم.',
              whatToDo:
                'اقطع الجزء العلوي من جزرة متماسكة بسمك 2.5 سم بشكل مستقيم. تخلص من السيقان الذابلة الطويلة واترك بقايا خضراء قصيرة في المنتصف.',
              tip: 'اختر جزرة طازجة ومتماسكة؛ فالرؤوس الجافة أو اللينة تستغرق وقتاً أطول للإنبات.',
            },
          },
        },
        {
          id: 'carrot-top-step-2',
          stepNumber: 2,
          dayStart: 1,
          dayEnd: null,
          imageUrl: '/images/carrot-top/step-2.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-2.jpg',
          translations: {
            en: {
              locale: 'en',
              title: 'Set cut-side down in shallow water',
              whatYouSee:
                'The orange crown sits flat in the dish with clear water reaching roughly halfway up its orange sides while the top shoulder stays dry in open air.',
              whatToDo:
                'Pour clean room-temperature water into your saucer until it covers the bottom half of the carrot piece. Place the dish beside a bright window or counter out of harsh midday heat.',
              tip: 'Never submerge the crown completely underwater—keeping the top edge exposed prevents mushy rot.',
            },
            ar: {
              locale: 'ar',
              title: 'ضع القطعة في صحن ماء ضحل',
              whatYouSee:
                'يستقر رأس الجزر على جهة القطع داخل الصحن بحيث يغطي الماء الصافي نحو نصف ارتفاعه بينما يبقى السطح العلوي جافاً في الهواء.',
              whatToDo:
                'اسكب ماءً نظيفاً بدرجة حرارة الغرفة في الصحن ليغمر النصف السفلي من القطعة فقط. ضع الصحن قرب نافذة مضيئة بعيداً عن شمس الظهيرة القاسية.',
              tip: 'لا تغمر الرأس بالكامل تحت الماء أبداً؛ فبقاء الحافة العلوية مكشوفة يمنع التعفن.',
            },
          },
        },
        {
          id: 'carrot-top-step-3',
          stepNumber: 3,
          dayStart: 3,
          dayEnd: 5,
          imageUrl: '/images/carrot-top/step-3.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-3.jpg',
          translations: {
            en: {
              locale: 'en',
              title: 'Watch new pale-green shoots emerge',
              whatYouSee:
                'Tiny, bright pale-green feathery shoots (1–2 cm tall) push upward from the center of the crown, and the water remains clear.',
              whatToDo:
                'Empty and refill the dish with fresh water every 1 to 2 days. Gently rinse the bottom of the carrot crown if it feels slightly slick.',
            },
            ar: {
              locale: 'ar',
              title: 'راقب ظهور براعم خضراء فاتحة جديدة',
              whatYouSee:
                'تبدأ براعم ريشية خضراء فاتحة صغيرة (بطول 1–2 سم) بالبروز إلى الأعلى من مركز الرأس، ويبقى الماء صافياً.',
              whatToDo:
                'فرّغ الصحن وأعد تعبئته بماء عذب كل يوم إلى يومين. اشطف الجزء السفلي من الجزر بلطف إذا لاحظت أي ملمس لزج.',
            },
          },
        },
        {
          id: 'carrot-top-step-4',
          stepNumber: 4,
          dayStart: 7,
          dayEnd: 9,
          imageUrl: '/images/carrot-top/step-4.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-4.jpg',
          translations: {
            en: {
              locale: 'en',
              title: 'Fern-like stems and fine water roots appear',
              whatYouSee:
                'Defined, vibrant green fern-like leaves reach 6–8 cm tall while thin, hair-like white roots fan out from the submerged base.',
              whatToDo:
                'Keep topping up the shallow water level as the plant drinks faster, rotating the dish a quarter-turn each morning so stems grow upright toward the light.',
            },
            ar: {
              locale: 'ar',
              title: 'ظهور أوراق ريشية واضحة وجذور مائية دقيقة',
              whatYouSee:
                'تمتد أوراق خضراء زاهية شبيهة بالسراخس بطول 6–8 سم مع تفرع جذور بيضاء دقيقة من القاعدة المغمورة.',
              whatToDo:
                'حافظ على تعويض الماء المتبخر باستمرار، وأدر الصحن ربع دورة كل صباح لتنمو السيقان بشكل مستقيم نحو الضوء.',
            },
          },
        },
        {
          id: 'carrot-top-step-5',
          stepNumber: 5,
          dayStart: 12,
          dayEnd: 14,
          imageUrl: '/images/carrot-top/step-5.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-5.jpg',
          translations: {
            en: {
              locale: 'en',
              title: 'Full leafy greens ready to snip or keep',
              whatYouSee:
                'A dense, upright cluster of rich green carrot foliage (12–15 cm tall) anchored by healthy white water roots inside the saucer.',
              whatToDo:
                'Snip outer sprigs as needed for soups, salads, or herb sauces—or gently move the rooted crown into a small indoor or balcony pot of damp potting mix if you want it to last longer.',
            },
            ar: {
              locale: 'ar',
              title: 'باقة أوراق كثيفة جاهزة للقص أو النقل',
              whatYouSee:
                'مجموعة كثيفة ومستقيمة من أوراق الجزر الخضراء الغنية (بطول 12–15 سم) مثبتة بجذور بيضاء صحية داخل الصحن.',
              whatToDo:
                'قص السيقان الخارجية حسب الحاجة للسلطات أو الشوربات، أو انقل الرأس المجذّر برفق إلى أصيص صغير للداخل أو الشرفة يحتوي على تربة رطبة ليدوم لفترة أطول.',
            },
          },
        },
      ],
    },
  ],
};

export const PLANTS_CATALOG: PlantRecord[] = [CARROT_GUIDE];
