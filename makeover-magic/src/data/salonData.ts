import {
  AccessoryOption,
  CharacterProfile,
  ColorSwatch,
  EyelinerOption,
  HairStyleOption,
  MakeoverLook,
  MascaraOption,
  SalonReward,
} from '../types/game';

export const SALON_REWARDS: SalonReward[] = [
  {
    id: 'rose-gold-kit',
    title: 'Rose Gold Glow Kit',
    description: 'Unlocks Rose Gold Dew highlighter & Rose Gold Foil shadow.',
    requiredStars: 3,
    badgeColor: '#F472B6',
  },
  {
    id: 'starlight-gems-kit',
    title: 'Starlight Crystal Kit',
    description: 'Unlocks Starlight cheek gems & Crystal Drop earrings.',
    requiredStars: 6,
    badgeColor: '#F59E0B',
  },
  {
    id: 'royal-butterfly-set',
    title: 'Butterfly Crown Set',
    description: 'Unlocks Butterfly hair clips & Braided Crown hairstyle.',
    requiredStars: 10,
    badgeColor: '#A855F7',
  },
  {
    id: 'emerald-velvet-kit',
    title: 'Emerald Velvet Kit',
    description: 'Unlocks Emerald Jewel shadow, Emerald Drops & Berry Glaze lip.',
    requiredStars: 15,
    badgeColor: '#10B981',
  },
  {
    id: 'diamond-princess-set',
    title: 'Diamond Princess Set',
    description: 'Unlocks Diamond Tiara & Lilac Prism highlighter.',
    requiredStars: 22,
    badgeColor: '#EC4899',
  },
  {
    id: 'royal-runway-kit',
    title: 'Royal Runway Kit',
    description: 'Unlocks Twin Braids hairstyle & Sparkle Rose lipstick.',
    requiredStars: 30,
    badgeColor: '#8B5CF6',
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'aria',
    level: 1,
    name: 'Aria',
    heritage: 'European',
    themeTitle: 'Rosewater Daydream',
    vibeNote: 'Loves soft petal pinks, glossy lips, and dreamy waves.',
    skinBase: '#FCE0D2',
    skinShadow: '#EFC3AF',
    skinHighlight: '#FFF1EA',
    naturalLip: '#E59B95',
    naturalLipLine: '#C97B76',
    eyeColorOuter: '#4D7C5F',
    eyeColorInner: '#84B082',
    browColor: '#5B3A29',
    defaultHairstyle: 'sleek',
    defaultHaircolor: 'chestnut',
    defaultFoundation: 'porcelain',
    outfitPrimary: '#F9A8D4',
    outfitAccent: '#FDF2F8',
    faceShape: 'heart',
    eyeShape: 'doe',
    hasFreckles: true,
    goals: [
      {
        id: 'aria-base',
        label: 'Apply Foundation & Blush',
        check: (l) => Boolean(l.foundation && l.blush),
      },
      {
        id: 'aria-lip',
        label: 'Use Petal Pink or Rose Lip',
        check: (l) =>
          l.lipstick === 'bubblegum' ||
          l.lipstick === 'rose-nude' ||
          l.lipstick === 'hot-magenta',
      },
      {
        id: 'aria-style',
        label: 'Style Dream Waves or Ribbon/Tiara',
        check: (l) =>
          l.hairstyle === 'waves' ||
          l.headwear === 'bow' ||
          l.headwear === 'tiara',
      },
    ],
  },
  {
    id: 'maya',
    level: 2,
    name: 'Maya',
    heritage: 'Latina',
    themeTitle: 'Golden Hour Glow',
    vibeNote: 'Shines in warm peach shimmer, winged liner, and gold hoops.',
    skinBase: '#DBA17B',
    skinShadow: '#C2845E',
    skinHighlight: '#F0BC99',
    naturalLip: '#B97164',
    naturalLipLine: '#99574B',
    eyeColorOuter: '#5D3A1A',
    eyeColorInner: '#A86D38',
    browColor: '#362115',
    defaultHairstyle: 'ponytail',
    defaultHaircolor: 'raven',
    defaultFoundation: 'honey',
    outfitPrimary: '#FDBA74',
    outfitAccent: '#FFF7ED',
    faceShape: 'oval',
    eyeShape: 'almond',
    hasBeautyMark: true,
    goals: [
      {
        id: 'maya-glow',
        label: 'Add Highlighter & Peach/Coral Blush',
        check: (l) =>
          Boolean(l.highlighter) &&
          (l.blush === 'peach' || l.blush === 'coral' || l.blush === 'terracotta'),
      },
      {
        id: 'maya-eyes',
        label: 'Apply Winged Eyeliner & Mascara',
        check: (l) => Boolean(l.eyeliner && l.mascara),
      },
      {
        id: 'maya-hoops',
        label: 'Pair with Gold Hoops or Star Drops',
        check: (l) => l.earrings === 'hoops' || l.earrings === 'stars',
      },
    ],
  },
  {
    id: 'zoe',
    level: 3,
    name: 'Zoe',
    heritage: 'Afro-Caribbean',
    themeTitle: 'Berry Velvet Chic',
    vibeNote: 'Rocks jewel-toned lids, berry velvet lips, and glamorous curls.',
    skinBase: '#8F563E',
    skinShadow: '#713F2B',
    skinHighlight: '#AF7258',
    naturalLip: '#8A4E4C',
    naturalLipLine: '#693635',
    eyeColorOuter: '#3B234A',
    eyeColorInner: '#6D4585',
    browColor: '#241410',
    defaultHairstyle: 'curls',
    defaultHaircolor: 'raven',
    defaultFoundation: 'espresso',
    outfitPrimary: '#DDD6FE',
    outfitAccent: '#F5F3FF',
    faceShape: 'sculpted',
    eyeShape: 'doe',
    goals: [
      {
        id: 'zoe-eyes',
        label: 'Wear Plum or Lilac Eyeshadow',
        check: (l) =>
          l.eyeshadow === 'plum' ||
          l.eyeshadow === 'lavender' ||
          l.eyeshadow === 'emerald-jewel',
      },
      {
        id: 'zoe-lip',
        label: 'Apply Berry Velvet or Plum Wine Lip',
        check: (l) =>
          l.lipstick === 'berry-velvet' ||
          l.lipstick === 'plum-wine' ||
          l.lipstick === 'berry-glaze',
      },
      {
        id: 'zoe-acc',
        label: 'Add Face Gems or Statement Necklace',
        check: (l) => Boolean(l.facegems || l.necklace),
      },
    ],
  },
  {
    id: 'hana',
    level: 4,
    name: 'Hana',
    heritage: 'East Asian',
    themeTitle: 'Sakura Silk',
    vibeNote: 'Adorns coral-peach blush, crisp cat eyeliner, and a Parisian bob.',
    skinBase: '#F7DBC8',
    skinShadow: '#E4C1AA',
    skinHighlight: '#FFF0E6',
    naturalLip: '#DC8E8D',
    naturalLipLine: '#BE6E6E',
    eyeColorOuter: '#2E1F1B',
    eyeColorInner: '#63453B',
    browColor: '#2A1D1B',
    defaultHairstyle: 'bob',
    defaultHaircolor: 'raven',
    defaultFoundation: 'ivory',
    outfitPrimary: '#A7F3D0',
    outfitAccent: '#ECFDF5',
    faceShape: 'heart',
    eyeShape: 'graceful',
    goals: [
      {
        id: 'hana-liner',
        label: 'Draw Cat Eye or Classic Eyeliner',
        check: (l) => l.eyeliner === 'cat-black' || l.eyeliner === 'classic-black',
      },
      {
        id: 'hana-blush',
        label: 'Add Soft Blush & Highlighter',
        check: (l) => Boolean(l.blush && l.highlighter),
      },
      {
        id: 'hana-hair',
        label: 'Style Hair Clips or Pastel Hair Dye',
        check: (l) =>
          Boolean(l.headwear) ||
          l.haircolor === 'strawberry' ||
          l.haircolor === 'lavender-hair',
      },
    ],
  },
  {
    id: 'priya',
    level: 5,
    name: 'Priya',
    heritage: 'South Asian',
    themeTitle: 'Lotus Shimmer',
    vibeNote: 'Glows with champagne gold lids, dramatic lashes, and warm rose lips.',
    skinBase: '#BD815A',
    skinShadow: '#9F6440',
    skinHighlight: '#D49A74',
    naturalLip: '#A35C58',
    naturalLipLine: '#80413E',
    eyeColorOuter: '#321E15',
    eyeColorInner: '#734A34',
    browColor: '#221512',
    defaultHairstyle: 'waves',
    defaultHaircolor: 'raven',
    defaultFoundation: 'caramel',
    outfitPrimary: '#FDE047',
    outfitAccent: '#FEFCE8',
    faceShape: 'oval',
    eyeShape: 'almond',
    hasBindi: true,
    goals: [
      {
        id: 'priya-shadow',
        label: 'Apply Champagne Gold or Sunset Shadow',
        check: (l) =>
          l.eyeshadow === 'champagne' ||
          l.eyeshadow === 'sunset' ||
          l.eyeshadow === 'rose-gold-foil',
      },
      {
        id: 'priya-lashes',
        label: 'Sculpt Brows & Dramatic Mascara',
        check: (l) => Boolean(l.brows && l.mascara),
      },
      {
        id: 'priya-jewelry',
        label: 'Add Earrings & Necklace',
        check: (l) => Boolean(l.earrings && l.necklace),
      },
    ],
  },
  {
    id: 'layla',
    level: 6,
    name: 'Layla',
    heritage: 'Middle Eastern',
    themeTitle: 'Desert Rose',
    vibeNote: 'Loves smoky plum shadow, sharp winged liner, and pearl drops.',
    skinBase: '#E3B694',
    skinShadow: '#C79775',
    skinHighlight: '#F4CEB2',
    naturalLip: '#BE7A77',
    naturalLipLine: '#9E5B58',
    eyeColorOuter: '#2F5E4E',
    eyeColorInner: '#6EA88A',
    browColor: '#2D1D19',
    defaultHairstyle: 'waves',
    defaultHaircolor: 'chestnut',
    defaultFoundation: 'olive',
    outfitPrimary: '#FBCFE8',
    outfitAccent: '#FFF1F2',
    faceShape: 'sculpted',
    eyeShape: 'cat',
    goals: [
      {
        id: 'layla-brows',
        label: 'Define Brows & Winged Liner',
        check: (l) => Boolean(l.brows && l.eyeliner),
      },
      {
        id: 'layla-lip',
        label: 'Wear Mauve Rose or Classic Ruby Lip',
        check: (l) =>
          l.lipstick === 'rose-nude' ||
          l.lipstick === 'ruby' ||
          l.lipstick === 'chai-latte',
      },
      {
        id: 'layla-pearls',
        label: 'Wear Pearl Drops or Pearl Strand',
        check: (l) =>
          l.earrings === 'pearls' ||
          l.earrings === 'crystal-drops' ||
          l.necklace === 'pearl-strand',
      },
    ],
  },
  {
    id: 'nadia',
    level: 7,
    name: 'Nadia',
    heritage: 'West African',
    themeTitle: 'Midnight Orchid',
    vibeNote: 'Shimmers in sunset bronze lids, ruby gloss, and bold space buns.',
    skinBase: '#693B29',
    skinShadow: '#4D281A',
    skinHighlight: '#85523D',
    naturalLip: '#6E3839',
    naturalLipLine: '#502425',
    eyeColorOuter: '#241712',
    eyeColorInner: '#593B2B',
    browColor: '#190F0C',
    defaultHairstyle: 'buns',
    defaultHaircolor: 'raven',
    defaultFoundation: 'ebony',
    outfitPrimary: '#F9A8D4',
    outfitAccent: '#FDF2F8',
    faceShape: 'oval',
    eyeShape: 'cat',
    goals: [
      {
        id: 'nadia-radiance',
        label: 'Apply Foundation, Blush & Highlighter',
        check: (l) => Boolean(l.foundation && l.blush && l.highlighter),
      },
      {
        id: 'nadia-glam',
        label: 'Add Eyeshadow, Mascara & Lip Gloss',
        check: (l) => Boolean(l.eyeshadow && l.mascara && l.lipstick),
      },
      {
        id: 'nadia-crown',
        label: 'Add Face Gems & Headwear',
        check: (l) => Boolean(l.facegems && l.headwear),
      },
    ],
  },
  {
    id: 'sofia',
    level: 8,
    name: 'Sofia',
    heritage: 'Mediterranean',
    themeTitle: 'Terracotta Sunset',
    vibeNote: 'Loves warm terracotta cheeks, copper bronze lids, and half-up waves.',
    skinBase: '#E5B28E',
    skinShadow: '#C7926D',
    skinHighlight: '#F6CCA9',
    naturalLip: '#C77A74',
    naturalLipLine: '#A65D58',
    eyeColorOuter: '#4C6B3C',
    eyeColorInner: '#8FB06E',
    browColor: '#3B251B',
    defaultHairstyle: 'half-up',
    defaultHaircolor: 'chestnut',
    defaultFoundation: 'olive',
    outfitPrimary: '#FDBA74',
    outfitAccent: '#FFF7ED',
    faceShape: 'sculpted',
    eyeShape: 'almond',
    goals: [
      {
        id: 'sofia-cheek',
        label: 'Use Terracotta or Apricot Blush',
        check: (l) => l.blush === 'terracotta' || l.blush === 'apricot-glow',
      },
      {
        id: 'sofia-eyes',
        label: 'Apply Copper Bronze or Sunset Shadow',
        check: (l) => l.eyeshadow === 'copper-bronze' || l.eyeshadow === 'sunset',
      },
      {
        id: 'sofia-lip',
        label: 'Wear Cinnamon Spice or Coral Kiss Lip',
        check: (l) => l.lipstick === 'cinnamon-spice' || l.lipstick === 'coral-kiss',
      },
    ],
  },
  {
    id: 'mei',
    level: 9,
    name: 'Mei',
    heritage: 'East Asian',
    themeTitle: 'Jade Blossom',
    vibeNote: 'Adorns crisp sapphire or classic liner, pearl pins, and crimson gloss.',
    skinBase: '#F9E1D0',
    skinShadow: '#E6C6B1',
    skinHighlight: '#FFF3EB',
    naturalLip: '#DF8E8E',
    naturalLipLine: '#BE6E6E',
    eyeColorOuter: '#241815',
    eyeColorInner: '#543A33',
    browColor: '#221818',
    defaultHairstyle: 'sleek',
    defaultHaircolor: 'raven',
    defaultFoundation: 'porcelain',
    outfitPrimary: '#6EE7B7',
    outfitAccent: '#ECFDF5',
    faceShape: 'oval',
    eyeShape: 'graceful',
    goals: [
      {
        id: 'mei-liner',
        label: 'Add Cat Eye or Sapphire Eyeliner',
        check: (l) => l.eyeliner === 'cat-black' || l.eyeliner === 'ocean-wing',
      },
      {
        id: 'mei-lip',
        label: 'Apply Classic Ruby or Velvet Crimson Lip',
        check: (l) => l.lipstick === 'ruby' || l.lipstick === 'velvet-crimson',
      },
      {
        id: 'mei-acc',
        label: 'Pair with Pearl Clips & Pearl Strand',
        check: (l) => l.headwear === 'clips' || l.necklace === 'pearl-strand',
      },
    ],
  },
  {
    id: 'amara',
    level: 10,
    name: 'Amara',
    heritage: 'East African',
    themeTitle: 'Savannah Gold',
    vibeNote: 'Radiates with sunlit bronze highlighter, gold hoops, and glossy plum.',
    skinBase: '#7D4832',
    skinShadow: '#5F3220',
    skinHighlight: '#9A6047',
    naturalLip: '#7B4041',
    naturalLipLine: '#5D2C2D',
    eyeColorOuter: '#331F16',
    eyeColorInner: '#704730',
    browColor: '#1E120E',
    defaultHairstyle: 'ponytail',
    defaultHaircolor: 'raven',
    defaultFoundation: 'espresso',
    outfitPrimary: '#FDE047',
    outfitAccent: '#FEFCE8',
    faceShape: 'heart',
    eyeShape: 'doe',
    goals: [
      {
        id: 'amara-glow',
        label: 'Apply Sunlit Bronze or Champagne Highlighter',
        check: (l) =>
          l.highlighter === 'sunlit-bronze' || l.highlighter === 'champagne-beam',
      },
      {
        id: 'amara-lip',
        label: 'Wear Plum Wine or Blackberry Lip',
        check: (l) =>
          l.lipstick === 'plum-wine' || l.lipstick === 'blackberry-crush',
      },
      {
        id: 'amara-gold',
        label: 'Add Gold Hoops & Gold Heart Necklace',
        check: (l) => l.earrings === 'hoops' && l.necklace === 'gold-heart',
      },
    ],
  },
  {
    id: 'elena',
    level: 11,
    name: 'Elena',
    heritage: 'Nordic',
    themeTitle: 'Aurora Frost',
    vibeNote: 'Sparkles in silver frost shadow, cotton candy blush, and icy highlights.',
    skinBase: '#FDE6DE',
    skinShadow: '#EBC8BE',
    skinHighlight: '#FFF5F1',
    naturalLip: '#E59FA2',
    naturalLipLine: '#C67E82',
    eyeColorOuter: '#2563EB',
    eyeColorInner: '#7DD3FC',
    browColor: '#8B6846',
    defaultHairstyle: 'waves',
    defaultHaircolor: 'honey',
    defaultFoundation: 'porcelain',
    outfitPrimary: '#BAE6FD',
    outfitAccent: '#F0F9FF',
    faceShape: 'heart',
    eyeShape: 'almond',
    hasFreckles: true,
    goals: [
      {
        id: 'elena-ice',
        label: 'Apply Silver Frost or Dreamy Sky Shadow',
        check: (l) => l.eyeshadow === 'silver-frost' || l.eyeshadow === 'sky',
      },
      {
        id: 'elena-cheek',
        label: 'Use Cotton Candy Blush & Pearl Frost Glow',
        check: (l) =>
          l.blush === 'cotton-candy' && l.highlighter === 'pearl-frost',
      },
      {
        id: 'elena-hair',
        label: 'Style Side Sweep or Tiara',
        check: (l) =>
          l.hairstyle === 'side-sweep' ||
          l.headwear === 'tiara' ||
          l.headwear === 'diamond-tiara',
      },
    ],
  },
  {
    id: 'camila',
    level: 12,
    name: 'Camila',
    heritage: 'Afro-Latina',
    themeTitle: 'Tropical Coral',
    vibeNote: 'Dazzles in coral bloom shadow, berry glaze lips, and bouncy curls.',
    skinBase: '#AD704D',
    skinShadow: '#8F5636',
    skinHighlight: '#C98A65',
    naturalLip: '#995452',
    naturalLipLine: '#793A39',
    eyeColorOuter: '#395A42',
    eyeColorInner: '#789C6D',
    browColor: '#241612',
    defaultHairstyle: 'curls',
    defaultHaircolor: 'chestnut',
    defaultFoundation: 'caramel',
    outfitPrimary: '#FDA4AF',
    outfitAccent: '#FFF1F2',
    faceShape: 'oval',
    eyeShape: 'cat',
    hasBeautyMark: true,
    goals: [
      {
        id: 'camila-coral',
        label: 'Wear Coral Crush Blush & Coral Bloom Shadow',
        check: (l) =>
          l.blush === 'coral' &&
          (l.eyeshadow === 'coral-bloom' || l.eyeshadow === 'sunset'),
      },
      {
        id: 'camila-lip',
        label: 'Apply Sunset Coral or Candy Apple Lip',
        check: (l) =>
          l.lipstick === 'sunset-coral' || l.lipstick === 'candy-apple',
      },
      {
        id: 'camila-flair',
        label: 'Add Flower Crown & Cheek Hearts/Gems',
        check: (l) => l.headwear === 'flowers' && Boolean(l.facegems),
      },
    ],
  },
];

export const FOUNDATION_SHADES: ColorSwatch[] = [
  { id: 'porcelain', name: 'Porcelain Silk', color: '#FDE8DE', secondaryColor: '#FFF5F0' },
  { id: 'ivory', name: 'Warm Ivory', color: '#FAD5C0', secondaryColor: '#FFECE0' },
  { id: 'olive', name: 'Golden Olive', color: '#E3B892', secondaryColor: '#F3CFAF' },
  { id: 'honey', name: 'Honey Glow', color: '#D79D76', secondaryColor: '#EBB896' },
  { id: 'caramel', name: 'Caramel Satin', color: '#BA7953', secondaryColor: '#D69974' },
  { id: 'espresso', name: 'Velvet Espresso', color: '#8A5038', secondaryColor: '#A86D53' },
  { id: 'ebony', name: 'Rich Ebony', color: '#643726', secondaryColor: '#824E3A' },
];

export const BLUSH_SHADES: ColorSwatch[] = [
  { id: 'petal', name: 'Petal Pink', color: '#F472B6' },
  { id: 'peach', name: 'Peach Sorbet', color: '#FB923C' },
  { id: 'rosewood', name: 'Rosewood', color: '#E11D48' },
  { id: 'coral', name: 'Coral Crush', color: '#F87171' },
  { id: 'terracotta', name: 'Sunlit Terracotta', color: '#C2593F' },
  { id: 'cotton-candy', name: 'Cotton Candy', color: '#F9A8D4' },
  { id: 'apricot-glow', name: 'Apricot Glow', color: '#FDBA74' },
  { id: 'warm-mauve', name: 'Warm Mauve', color: '#BE7B94' },
  { id: 'berry', name: 'Sweet Berry', color: '#BE185D' },
  { id: 'lilac', name: 'Lilac Mist', color: '#C084FC' },
];

export const HIGHLIGHTER_SHADES: ColorSwatch[] = [
  { id: 'champagne-beam', name: 'Champagne Beam', color: '#FDE68A', secondaryColor: '#FFFBEB', shimmer: true },
  { id: 'pearl-frost', name: 'Pearl Frost', color: '#F8FAFC', secondaryColor: '#FFFFFF', shimmer: true },
  { id: 'sunlit-bronze', name: 'Sunlit Bronze', color: '#FDBA74', secondaryColor: '#FFEDD5', shimmer: true },
  { id: 'rose-gold-glow', name: 'Rose Gold Dew', color: '#F9A8D4', secondaryColor: '#FDE68A', shimmer: true, unlockStars: 3 },
  { id: 'prism-highlight', name: 'Lilac Prism', color: '#E9D5FF', secondaryColor: '#A5F3FC', shimmer: true, unlockStars: 22 },
];

export const EYESHADOW_SHADES: ColorSwatch[] = [
  { id: 'rose-quartz', name: 'Rose Quartz', color: '#F472B6', secondaryColor: '#FBCFE8', shimmer: true },
  { id: 'champagne', name: 'Champagne Gold', color: '#D97706', secondaryColor: '#FDE68A', shimmer: true },
  { id: 'lavender', name: 'Pastel Lilac', color: '#A855F7', secondaryColor: '#E9D5FF', shimmer: true },
  { id: 'mint', name: 'Mint Sorbet', color: '#14B8A6', secondaryColor: '#99F6E4', shimmer: true },
  { id: 'sunset', name: 'Sunset Peach', color: '#EA580C', secondaryColor: '#FED7AA', shimmer: true },
  { id: 'plum', name: 'Velvet Plum', color: '#7E22CE', secondaryColor: '#D8B4FE', shimmer: true },
  { id: 'sky', name: 'Dreamy Sky', color: '#3B82F6', secondaryColor: '#BAE6FD', shimmer: true },
  { id: 'coral-bloom', name: 'Coral Bloom', color: '#FB7185', secondaryColor: '#FFE4E6', shimmer: true },
  { id: 'copper-bronze', name: 'Copper Bronze', color: '#B45309', secondaryColor: '#FCD34D', shimmer: true },
  { id: 'silver-frost', name: 'Silver Frost', color: '#64748B', secondaryColor: '#F1F5F9', shimmer: true },
  { id: 'mocha-shimmer', name: 'Mocha Shimmer', color: '#78350F', secondaryColor: '#D6B18F', shimmer: true },
  { id: 'berry-sorbet', name: 'Berry Sorbet', color: '#BE185D', secondaryColor: '#F9A8D4', shimmer: true },
  { id: 'sapphire-night', name: 'Sapphire Night', color: '#1E40AF', secondaryColor: '#93C5FD', shimmer: true },
  { id: 'olive-gold', name: 'Olive Gold', color: '#65A30D', secondaryColor: '#ECFCCB', shimmer: true },
  { id: 'rose-gold-foil', name: 'Rose Gold Foil', color: '#E11D62', secondaryColor: '#FDE68A', shimmer: true, unlockStars: 3 },
  { id: 'emerald-jewel', name: 'Emerald Jewel', color: '#059669', secondaryColor: '#A7F3D0', shimmer: true, unlockStars: 15 },
];

export const EYELINER_OPTIONS: EyelinerOption[] = [
  { id: 'classic-black', name: 'Classic Wing', color: '#1F1624', style: 'classic' },
  { id: 'cat-black', name: 'Cat Eye', color: '#18101C', style: 'cat' },
  { id: 'soft-brown', name: 'Cocoa Soft', color: '#5A3525', style: 'soft' },
  { id: 'double-plum', name: 'Plum Double', color: '#6B21A8', style: 'double' },
  { id: 'ocean-wing', name: 'Sapphire Wing', color: '#1D4ED8', style: 'cat' },
  { id: 'rose-wing', name: 'Berry Liner', color: '#BE185D', style: 'classic' },
];

export const MASCARA_OPTIONS: MascaraOption[] = [
  { id: 'natural-black', name: 'Natural Flutter', color: '#1D1422', volume: 'natural' },
  { id: 'doll-black', name: 'Doll Volume', color: '#160E1A', volume: 'doll' },
  { id: 'dramatic-black', name: 'Red Carpet', color: '#0F0912', volume: 'dramatic' },
  { id: 'espresso-lash', name: 'Soft Espresso', color: '#4A2C20', volume: 'doll' },
];

export const BROW_SHADES: ColorSwatch[] = [
  { id: 'brow-espresso', name: 'Soft Espresso', color: '#4A2E20' },
  { id: 'brow-raven', name: 'Raven Arch', color: '#1F151A' },
  { id: 'brow-chestnut', name: 'Warm Chestnut', color: '#6B422E' },
  { id: 'brow-blonde', name: 'Honey Taupe', color: '#9C7A54' },
  { id: 'brow-auburn', name: 'Auburn Tint', color: '#8C3B2B' },
  { id: 'brow-berry', name: 'Rosewood Brow', color: '#7D2E52' },
];

export const LIPSTICK_SHADES: ColorSwatch[] = [
  { id: 'bubblegum', name: 'Petal Gloss', color: '#F472B6', shimmer: true },
  { id: 'ruby', name: 'Classic Ruby', color: '#DC2626', shimmer: true },
  { id: 'coral-kiss', name: 'Coral Kiss', color: '#FB7185', shimmer: true },
  { id: 'berry-velvet', name: 'Berry Velvet', color: '#9D174D' },
  { id: 'rose-nude', name: 'Mauve Rose', color: '#C06C84', shimmer: true },
  { id: 'chai-latte', name: 'Chai Nude', color: '#A56958', shimmer: true },
  { id: 'peach-nectar', name: 'Peach Nectar', color: '#F97316', shimmer: true },
  { id: 'plum-wine', name: 'Plum Wine', color: '#6B21A8' },
  { id: 'hot-magenta', name: 'Pop Magenta', color: '#DB2777', shimmer: true },
  { id: 'blush-nude', name: 'Blush Nude', color: '#D99B97', shimmer: true },
  { id: 'velvet-crimson', name: 'Velvet Crimson', color: '#991B1B' },
  { id: 'peach-bellini', name: 'Peach Bellini', color: '#FB923C', shimmer: true },
  { id: 'rose-petal', name: 'Rose Petal', color: '#EC4899' },
  { id: 'blackberry-crush', name: 'Blackberry Crush', color: '#581C87' },
  { id: 'cinnamon-spice', name: 'Cinnamon Spice', color: '#9A3412' },
  { id: 'candy-apple', name: 'Candy Apple', color: '#EF4444', shimmer: true },
  { id: 'orchid-pink', name: 'Orchid Pink', color: '#E879F9', shimmer: true },
  { id: 'sunset-coral', name: 'Sunset Coral', color: '#F43F5E', shimmer: true },
  { id: 'espresso-glaze', name: 'Espresso Glaze', color: '#5C2D22', shimmer: true },
  { id: 'sugar-plum', name: 'Sugar Plum', color: '#A21CAF', shimmer: true },
  { id: 'berry-glaze', name: 'Crystal Berry', color: '#BE185D', shimmer: true, unlockStars: 15 },
  { id: 'sparkle-rose', name: 'Sparkle Rose', color: '#F472B6', secondaryColor: '#FDE68A', shimmer: true, unlockStars: 30 },
];

export const FACE_GEMS_OPTIONS: AccessoryOption[] = [
  { id: 'pearl-dew', name: 'Pearl Dewdrops', previewColor: '#FFFFFF' },
  { id: 'gold-freckles', name: 'Gold Shimmer', previewColor: '#FBBF24' },
  { id: 'pink-hearts', name: 'Cheek Hearts', previewColor: '#F472B6' },
  { id: 'starlight-gems', name: 'Starlight Gems', previewColor: '#FDE047', unlockStars: 6 },
];

export const HAIRSTYLES: HairStyleOption[] = [
  { id: 'sleek', name: 'Sleek Silk' },
  { id: 'waves', name: 'Dream Waves' },
  { id: 'ponytail', name: 'High Glam' },
  { id: 'buns', name: 'Space Buns' },
  { id: 'bob', name: 'Parisian Bob' },
  { id: 'curls', name: 'Bouncy Curls' },
  { id: 'half-up', name: 'Half-Up Sweep' },
  { id: 'side-sweep', name: 'Side Sweep' },
  { id: 'braided-crown', name: 'Braided Crown', unlockStars: 10 },
  { id: 'double-braids', name: 'Twin Braids', unlockStars: 30 },
];

export const HAIR_COLORS: ColorSwatch[] = [
  { id: 'raven', name: 'Midnight Raven', color: '#221C29', secondaryColor: '#43384F' },
  { id: 'chestnut', name: 'Warm Chestnut', color: '#5E3828', secondaryColor: '#8B5740' },
  { id: 'honey', name: 'Honey Blonde', color: '#D8A657', secondaryColor: '#F3CD87' },
  { id: 'strawberry', name: 'Strawberry Rose', color: '#E87A90', secondaryColor: '#F9B0BE' },
  { id: 'lavender-hair', name: 'Pastel Lilac', color: '#A78BFA', secondaryColor: '#D4C4FF' },
  { id: 'auburn', name: 'Copper Auburn', color: '#A9442A', secondaryColor: '#D56A4E' },
  { id: 'pearl', name: 'Silver Pearl', color: '#CBD5E1', secondaryColor: '#F1F5F9' },
];

export const HEADWEAR_OPTIONS: AccessoryOption[] = [
  { id: 'bow', name: 'Silk Ribbon', previewColor: '#F472B6' },
  { id: 'tiara', name: 'Crystal Tiara', previewColor: '#FBBF24' },
  { id: 'flowers', name: 'Flower Crown', previewColor: '#FB7185' },
  { id: 'clips', name: 'Pearl Clips', previewColor: '#F8FAFC' },
  { id: 'stars', name: 'Star Pins', previewColor: '#F59E0B' },
  { id: 'butterfly', name: 'Butterfly Clips', previewColor: '#A855F7', unlockStars: 10 },
  { id: 'diamond-tiara', name: 'Diamond Crown', previewColor: '#67E8F9', unlockStars: 22 },
];

export const EARRING_OPTIONS: AccessoryOption[] = [
  { id: 'pearls', name: 'Pearl Drops', previewColor: '#F8FAFC' },
  { id: 'hoops', name: 'Gold Hoops', previewColor: '#F59E0B' },
  { id: 'hearts', name: 'Pink Hearts', previewColor: '#EC4899' },
  { id: 'stars', name: 'Star Drops', previewColor: '#FBBF24' },
  { id: 'crystal-drops', name: 'Crystal Drops', previewColor: '#E0F2FE', unlockStars: 6 },
  { id: 'emerald-drops', name: 'Emerald Drops', previewColor: '#10B981', unlockStars: 15 },
];

export const NECKLACE_OPTIONS: AccessoryOption[] = [
  { id: 'pearl-strand', name: 'Pearl Strand', previewColor: '#F8FAFC' },
  { id: 'gold-heart', name: 'Gold Heart', previewColor: '#F59E0B' },
  { id: 'velvet-choker', name: 'Rose Choker', previewColor: '#DB2777' },
  { id: 'ribbon-choker', name: 'Silk Choker', previewColor: '#F472B6' },
];

export function createInitialLook(character: CharacterProfile): MakeoverLook {
  return {
    foundation: null,
    foundationIntensity: 0.72,
    blush: null,
    blushIntensity: 0.7,
    highlighter: null,
    highlighterIntensity: 0.75,
    eyeshadow: null,
    eyeshadowIntensity: 0.78,
    eyeliner: null,
    mascara: null,
    brows: null,
    lipstick: null,
    lipstickIntensity: 0.88,
    facegems: null,
    hairstyle: character.defaultHairstyle,
    haircolor: character.defaultHaircolor,
    headwear: null,
    earrings: null,
    necklace: null,
  };
}
