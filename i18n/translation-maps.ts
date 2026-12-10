import type { AppLocale } from '@/i18n/config';
import type {
  ContainerType,
  Difficulty,
  Equipment,
  GrowingSpace,
  PlantCategory,
  StartingPart,
  VisualStartingPartTile,
} from '@/data/guides/types';

export const PLANT_CATEGORY_MAP = new Map<
  PlantCategory,
  Record<AppLocale, { label: string }>
>([
  ['VEGETABLE', { en: { label: 'Vegetables' }, ar: { label: 'خضروات' } }],
  ['FRUIT', { en: { label: 'Fruits' }, ar: { label: 'فواكه' } }],
  ['HERB', { en: { label: 'Herbs' }, ar: { label: 'أعشاب' } }],
]);

export const STARTING_PART_MAP = new Map<
  StartingPart,
  Record<AppLocale, { label: string }>
>([
  ['SEED', { en: { label: 'Seed' }, ar: { label: 'بذرة' } }],
  ['PIT', { en: { label: 'Pit' }, ar: { label: 'نواة' } }],
  ['ROOT_TOP', { en: { label: 'Root Top' }, ar: { label: 'رأس الجذر' } }],
  ['STALK_BASE', { en: { label: 'Stalk Base' }, ar: { label: 'قاعدة الساق' } }],
  ['BULB', { en: { label: 'Bulb' }, ar: { label: 'بصلة' } }],
  ['TUBER', { en: { label: 'Tuber' }, ar: { label: 'درنة' } }],
  ['STEM_CUTTING', { en: { label: 'Stem Cutting' }, ar: { label: 'عقلة ساق' } }],
  ['LEAF', { en: { label: 'Leaf' }, ar: { label: 'ورقة' } }],
]);

export const GROWING_SPACE_MAP = new Map<
  GrowingSpace,
  Record<AppLocale, { label: string }>
>([
  ['KITCHEN_COUNTER', { en: { label: 'Kitchen Counter' }, ar: { label: 'طاولة المطبخ' } }],
  ['WINDOWSILL', { en: { label: 'Windowsill' }, ar: { label: 'عتبة النافذة' } }],
  ['INDOORS', { en: { label: 'Indoor Spot' }, ar: { label: 'مكان داخلي' } }],
  ['BALCONY', { en: { label: 'Balcony' }, ar: { label: 'الشرفة' } }],
]);

export const CONTAINER_MAP = new Map<
  ContainerType,
  Record<AppLocale, { label: string; note: string }>
>([
  [
    'SHALLOW_DISH',
    {
      en: {
        label: 'Shallow Dish',
        note: 'A saucer or small bowl holding 1–2 cm of water for cut crowns and stalk bases.',
      },
      ar: {
        label: 'صحن ضحل',
        note: 'صحن أو طبق صغير يحتوي على 1–2 سم من الماء لرؤوس الجذور والسيقان.',
      },
    },
  ],
  [
    'WATER_JAR',
    {
      en: {
        label: 'Water Jar',
        note: 'A clean glass or jar for rooting herb stems, bulbs, and suspended pits.',
      },
      ar: {
        label: 'مرطبان ماء',
        note: 'كوب أو مرطبان زجاجي نظيف لتجذير الأعشاب والأبصال والنوى المعلقة.',
      },
    },
  ],
  [
    'DAMP_TOWEL_POUCH',
    {
      en: {
        label: 'Damp Towel Pouch',
        note: 'A folded moist towel in a pouch to wake up citrus, date, or fruit seeds.',
      },
      ar: {
        label: 'منديل رطب في كيس',
        note: 'منديل مبلل مطوي داخل كيس لتحفيز إنبات بذور الحمضيات والتمر.',
      },
    },
  ],
  [
    'SMALL_POT',
    {
      en: {
        label: 'Small & Balcony Pots',
        note: 'Compact windowsill pots or deeper balcony containers with drainage.',
      },
      ar: {
        label: 'أصص صغيرة وللشرفة',
        note: 'أصص مدمجة للنافذة أو أصص أعمق للشرفة مع فتحات تصريف.',
      },
    },
  ],
  [
    'DEEP_POT',
    {
      en: {
        label: 'Deep Pot',
        note: 'A taller container with drainage holes for deeper roots on a bright balcony or indoor spot.',
      },
      ar: {
        label: 'أصيص عميق',
        note: 'أصيص أعمق بفتحات تصريف للجذور الممتدة في الشرفة أو قرب نافذة مشمسة.',
      },
    },
  ],
]);

export const EQUIPMENT_MAP = new Map<
  Equipment,
  Record<AppLocale, { label: string }>
>([
  ['KNIFE', { en: { label: 'Clean kitchen knife' }, ar: { label: 'سكين مطبخ نظيف' } }],
  ['CLEAN_WATER', { en: { label: 'Fresh tap water' }, ar: { label: 'ماء صنبور نظيف' } }],
  ['POTTING_MIX', { en: { label: 'Loose potting mix' }, ar: { label: 'تربة زراعة خفيفة' } }],
  ['PAPER_TOWEL', { en: { label: 'Plain paper towel' }, ar: { label: 'منديل ورقي عادي' } }],
  ['ZIP_BAG', { en: { label: 'Resealable zip pouch' }, ar: { label: 'كيس قابل للإغلاق' } }],
  ['TOOTHPICKS', { en: { label: 'Wooden toothpicks' }, ar: { label: 'أعواد أسنان خشبية' } }],
  ['SPRAY_BOTTLE', { en: { label: 'Water spray bottle' }, ar: { label: 'بخاخ ماء' } }],
  ['DRAINAGE_SAUCER', { en: { label: 'Drip saucer' }, ar: { label: 'صحن لتصريف الماء' } }],
]);

export const DIFFICULTY_MAP = new Map<
  Difficulty,
  Record<AppLocale, { label: string }>
>([
  ['EASY', { en: { label: 'Easy' }, ar: { label: 'سهل' } }],
  ['MEDIUM', { en: { label: 'Medium' }, ar: { label: 'متوسط' } }],
  ['HARD', { en: { label: 'Hard' }, ar: { label: 'متقدم' } }],
]);

export const STARTING_PART_TILE_MAP = new Map<
  VisualStartingPartTile['id'],
  Record<AppLocale, { label: string; examples: string }>
>([
  [
    'root-tops',
    {
      en: { label: 'Root Tops', examples: 'Carrot, Beet, Turnip' },
      ar: { label: 'رؤوس الجذور', examples: 'الجزر، الشمندر، اللفت' },
    },
  ],
  [
    'seeds-pits',
    {
      en: { label: 'Seeds & Pits', examples: 'Citrus, Avocado, Date' },
      ar: { label: 'البذور والنوى', examples: 'الحمضيات، الأفوكادو، التمر' },
    },
  ],
  [
    'bulbs-stalks-tubers',
    {
      en: { label: 'Bulbs, Stalks & Tubers', examples: 'Scallion, Garlic, Potato' },
      ar: { label: 'الأبصال والسيقان والدرنات', examples: 'البصل الأخضر، الثوم، البطاطس' },
    },
  ],
  [
    'cuttings-leaves',
    {
      en: { label: 'Cuttings & Leaves', examples: 'Mint, Basil, Rosemary' },
      ar: { label: 'العقل والأوراق', examples: 'النعناع، الريحان، إكليل الجبل' },
    },
  ],
]);
