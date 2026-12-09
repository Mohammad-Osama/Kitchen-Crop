import type { PlantRecord } from './types';

export const CARROT_GUIDE: PlantRecord = {
  id: 'plant-carrot',
  slug: 'carrot',
  name: 'Carrot',
  category: 'VEGETABLE',
  summary:
    'Regrow crisp, feathery carrot greens indoors using only the leftover crown slice and a shallow dish of water.',
  imageUrl: '/images/carrot-top/step-5.jpg',
  status: 'PUBLISHED',
  guides: [
    {
      id: 'guide-carrot-crown-dish',
      slug: 'carrot-leafy-crown-regrowth',
      title: 'Leafy Crown Regrowth',
      startingPart: 'ROOT_TOP',
      growingSpaces: ['KITCHEN_COUNTER', 'WINDOWSILL'],
      containerType: 'SHALLOW_DISH',
      equipment: ['KNIFE', 'CLEAN_WATER'],
      difficulty: 'EASY',
      daysMin: 12,
      daysMax: 14,
      status: 'PUBLISHED',
      intro:
        'When you cook with whole carrots, the top 2.5 cm crown still holds active growth buds. Resting it cut-side down in a thin film of water prompts fresh green stems and fine roots—no pot or soil needed.',
      outcomeNote:
        'This method regrows fresh, edible carrot tops (great as an herb garnish or pesto), not a new underground orange root.',
      steps: [
        {
          id: 'carrot-top-step-1',
          stepNumber: 1,
          dayStart: 1,
          dayEnd: null,
          title: 'Slice a clean 2.5 cm carrot crown',
          imageUrl: '/images/carrot-top/step-1.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-1.jpg',
          whatYouSee:
            'A firm, fresh carrot with a flat orange cross-section just below the stem base, plus any older leaves trimmed back to about 1 cm.',
          whatToDo:
            'Cut straight across the top 2.5 cm of a firm carrot. Trim away long wilted stems so only short green stubs remain at the crown center.',
          tip: 'Pick a carrot that still feels crisp—dried or rubbery tops take much longer to wake up.',
        },
        {
          id: 'carrot-top-step-2',
          stepNumber: 2,
          dayStart: 1,
          dayEnd: null,
          title: 'Set cut-side down in shallow water',
          imageUrl: '/images/carrot-top/step-2.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-2.jpg',
          whatYouSee:
            'The orange crown sits flat in the dish with clear water reaching roughly halfway up its orange sides while the top shoulder stays dry in open air.',
          whatToDo:
            'Pour clean room-temperature water into your saucer until it covers the bottom half of the carrot piece. Place the dish beside a bright window or counter out of harsh midday heat.',
          tip: 'Never submerge the crown completely underwater—keeping the top edge exposed prevents mushy rot.',
        },
        {
          id: 'carrot-top-step-3',
          stepNumber: 3,
          dayStart: 3,
          dayEnd: 5,
          title: 'Watch new pale-green shoots emerge',
          imageUrl: '/images/carrot-top/step-3.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-3.jpg',
          whatYouSee:
            'Tiny, bright pale-green feathery shoots (1–2 cm tall) push upward from the center of the crown, and the water remains clear.',
          whatToDo:
            'Empty and refill the dish with fresh water every 1 to 2 days. Gently rinse the bottom of the carrot crown if it feels slightly slick.',
        },
        {
          id: 'carrot-top-step-4',
          stepNumber: 4,
          dayStart: 7,
          dayEnd: 9,
          title: 'Fern-like stems and fine water roots appear',
          imageUrl: '/images/carrot-top/step-4.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-4.jpg',
          whatYouSee:
            'Defined, vibrant green fern-like leaves reach 6–8 cm tall while thin, hair-like white roots fan out from the submerged base.',
          whatToDo:
            'Keep topping up the shallow water level as the plant drinks faster, rotating the dish a quarter-turn each morning so stems grow upright toward the light.',
        },
        {
          id: 'carrot-top-step-5',
          stepNumber: 5,
          dayStart: 12,
          dayEnd: 14,
          title: 'Full leafy greens ready to snip or keep',
          imageUrl: '/images/carrot-top/step-5.jpg',
          cloudinaryPath: 'plants/carrot/carrot-top/step-5.jpg',
          whatYouSee:
            'A dense, upright cluster of rich green carrot foliage (12–15 cm tall) anchored by healthy white water roots inside the saucer.',
          whatToDo:
            'Snip outer sprigs as needed for soups, salads, or herb sauces—or gently move the rooted crown into a small indoor or balcony pot of damp potting mix if you want it to last longer.',
        },
      ],
    },
  ],
};

export const PLANTS_CATALOG: PlantRecord[] = [CARROT_GUIDE];
