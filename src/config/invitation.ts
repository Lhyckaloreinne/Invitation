export const THEME_COLORS = {
  ivory: '#FAF7F0',
  softCream: '#F5F0E7',
  champagneGold: '#D4B477',
  antiqueGold: '#B08B4F',
  richGold: '#B08B4F',
  paleGold: '#E8D5AD',
  lightGold: '#E8D5AD',
  warmBeige: '#EDE3D3',
  taupe: '#8B7B68',
  darkBrown: '#514536',
} as const;

export const TYPOGRAPHY = {
  display: 'Cormorant Garamond',
  body: 'Montserrat',
  script: 'Great Vibes',
} as const;

export const EVENT_DETAILS = {
  celebrant: 'Lorena',
  occasion: '50th Birthday Celebration',
  dateDisplay: 'DECEMBER 23, 2026',
  dateReadable: 'December 23, 2026',
  dayOfWeek: 'Wednesday',
  timeDisplay: '2:00 PM',
  timeZoneLabel: 'Philippine Time',
  timeZone: 'Asia/Manila',
  targetIsoTimestamp: '2026-12-23T14:00:00+08:00',
  venue: 'A.G. Private Pool and Pavilion',
  venueAddress: 'Purok 2, Kapitangan, Paombong, Bulacan',
  dressCode: 'Champagne, Beige, and Earth Tones',
  googleMapsUrl:
    'https://www.google.com/maps/place/A.G.+Private+Pool+%26+Pavillion/@14.8610439,120.7912237,17z/data=!3m1!4b1!4m6!3m5!1s0x339651006aa206e9:0xe6fd6b61ebf3841e!8m2!3d14.8610439!4d120.7912237!16s%2Fg%2F11lclts3fw?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
} as const;

/**
 * Alpha-transparent PNG watercolor botanical & floral compositions.
 * Background removed cleanly so florals blend seamlessly into any ivory, cream, or beige gradient.
 */
export const FLORAL_ASSETS = {
  topCanopy: '/src/assets/images/floral_top_canopy.png',
  bottomBouquet: '/src/assets/images/floral_bottom_bouquet.png',
  cornerSpray: '/src/assets/images/floral_corner_spray.png',
  sideSpray: '/src/assets/images/floral_side_spray.png',
  delicateSprig: '/src/assets/images/floral_delicate_sprig.png',
  bouquetEditorial: '/src/assets/images/floral_bouquet_editorial.png',
} as const;

export interface CelebrantPortraitConfig {
  /**
   * Replace `src` with Lorena's actual portrait path (e.g. '/images/lorena-portrait.jpg')
   * and set `isTemporaryPlaceholder: false` when ready.
   */
  src: string;
  alt: string;
  objectPosition?: string;
  isTemporaryPlaceholder: boolean;
}

export const CELEBRANT_PORTRAIT: CelebrantPortraitConfig = {
  src: '/assets/aistudio/lorena_celebrant.jpg',
  alt: "Portrait of Lorena celebrating her 50th birthday",
  objectPosition: 'center top',
  isTemporaryPlaceholder: false,
};

export interface MemoryPhoto {
  id: string;
  romanIndex: string;
  /**
   * Replace `src` with Lorena's actual memory photograph path independently per slot
   * (e.g. '/images/memory-1.jpg') and set `isTemporaryPlaceholder: false`.
   */
  src: string;
  alt: string;
  title: string;
  caption: string;
  isTemporaryPlaceholder: boolean;
}

/**
 * Three curated portraits of Lorena for the asymmetrical Moments & Memories gallery.
 */
export const MEMORIES_GALLERY: MemoryPhoto[] = [
  {
    id: 'memory-1',
    romanIndex: 'I',
    src: '/assets/aistudio/lorena_memory_1.jpg',
    alt: 'Elegant studio portrait of Lorena in a burgundy gown with pearl jewelry',
    title: 'Simply Lorena',
    caption: 'Radiant, timeless, and effortlessly graceful.',
    isTemporaryPlaceholder: false,
  },
  {
    id: 'memory-2',
    romanIndex: 'II',
    src: '/assets/aistudio/lorena_memory_2.jpg',
    alt: 'Warm portrait of Lorena surrounded by blooming red roses',
    title: 'Grace Through the Years',
    caption: 'A quiet beauty carried warmly through every season.',
    isTemporaryPlaceholder: false,
  },
  {
    id: 'memory-3',
    romanIndex: 'III',
    src: '/assets/aistudio/lorena_memory_3.jpg',
    alt: 'Luminous portrait of Lorena in an ivory floral blouse with pearl earrings',
    title: 'A Golden Fifty',
    caption: 'Stepping into a luminous new decade with poise and joy.',
    isTemporaryPlaceholder: false,
  },
];

export interface DressCodeSwatch {
  name: string;
  hex: string;
  borderHex: string;
}

export const DRESS_CODE_SWATCHES: DressCodeSwatch[] = [
  { name: 'Champagne', hex: '#D4B477', borderHex: '#B08B4F' },
  { name: 'Warm Ivory', hex: '#FAF7F0', borderHex: '#D4B477' },
  { name: 'Soft Beige', hex: '#EDE3D3', borderHex: '#CBB99E' },
  { name: 'Pale Gold', hex: '#E8D5AD', borderHex: '#C9A86A' },
  { name: 'Warm Taupe', hex: '#8B7B68', borderHex: '#6E6050' },
  { name: 'Deep Brown', hex: '#514536', borderHex: '#3B3125' },
];

export interface DressCodeLook {
  id: string;
  title: string;
  paletteNote: string;
  src: string;
  alt: string;
}

export const DRESS_CODE_LOOKS: DressCodeLook[] = [
  {
    id: 'look-champagne',
    title: 'Champagne Silk',
    paletteNote: 'Fluid satin & pearl accents',
    src: '/src/assets/images/dresscode_champagne_silk_1797780006088.jpg',
    alt: 'Flowing champagne gold silk satin evening dress draped on warm travertine with a pearl and gold clutch',
  },
  {
    id: 'look-beige',
    title: 'Beige & Cream Linen',
    paletteNote: 'Sunlit tailored silhouettes',
    src: '/src/assets/images/dresscode_beige_linen_1797780006749.jpg',
    alt: 'Tailored warm beige and cream linen garden party ensemble with silk scarf and brushed gold accents',
  },
  {
    id: 'look-taupe',
    title: 'Soft Taupe Chiffon',
    paletteNote: 'Delicate pleated movement',
    src: '/src/assets/images/dresscode_taupe_chiffon_1797780006569.jpg',
    alt: 'Pleated soft taupe and warm mushroom-beige chiffon dress hanging in gentle afternoon sunlight',
  },
  {
    id: 'look-earth',
    title: 'Warm Earth Tailoring',
    paletteNote: 'Sand linen & rich espresso tones',
    src: '/src/assets/images/dresscode_earth_tailoring_1797780007098.jpg',
    alt: 'Tailored warm sand linen jacket with crisp ivory shirt, champagne pocket square, and warm brown leather loafers',
  },
];
