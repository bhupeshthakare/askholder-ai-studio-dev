export type BrandAssetCategory =
  | 'primary-logo'
  | 'wordmark'
  | 'mark'
  | 'monochrome'
  | 'reversed'
  | 'app-icon'
  | 'favicon'
  | 'documentation';

export interface BrandAssetEntry {
  filename: string;
  publicPath: string;
  category: BrandAssetCategory;
  format: 'svg' | 'png' | 'jpg' | 'webp' | 'ico' | 'pdf' | 'md' | 'json' | 'txt';
  kind: 'visual' | 'documentation';
  usage: string;
}

export const BRAND_IDENTITY = {
  name: 'ASKHolder',
  tagline: 'YOUR VOICE. THEIR ANSWERS.',
  palette: {
    investorNavy: '#01193E',
    signalAmber: '#F3A53D',
    slateGrey: '#64676F',
    pureWhite: '#FFFFFF',
  },
  minimumFullLogoWidthPx: 160,
  totalBrandAssets: 31,
  visualAssetCount: 27,
  documentationAssetCount: 4,
} as const;

export const OFFICIAL_BRAND_LOGOS = {
  primaryLight: '/images/brand/ASKHolder_Primary.svg',
  primaryLightTransparentPng: '/images/brand/ASKHolder_Primary_Transparent.png',
  reversedDark: '/images/brand/ASKHolder_Reversed_White_Amber.svg',
  reversedWhiteOnly: '/images/brand/ASKHolder_Reversed_White.svg',
  wordmark: '/images/brand/ASKHolder_Wordmark.svg',
  mark: '/images/brand/ASK_Mark.svg',
  markTransparentPng: '/images/brand/ASK_Mark_Transparent.png',
  monochromeNavy: '/images/brand/ASKHolder_Monochrome_Navy.svg',
  monochromeBlack: '/images/brand/ASKHolder_Monochrome_Black.svg',
  favicon32: '/images/brand/favicon-32.png',
  faviconIco: '/images/brand/ASKHolder_Favicon.ico',
} as const;

export const BRAND_ASSET_INVENTORY: readonly BrandAssetEntry[] = [
  {
    filename: 'ASK_App_Icon_1024.png',
    publicPath: '/images/brand/ASK_App_Icon_1024.png',
    category: 'app-icon',
    format: 'png',
    kind: 'visual',
    usage: '1024px dark-background app icon for mobile/store metadata',
  },
  {
    filename: 'ASK_App_Icon_Light_1024.png',
    publicPath: '/images/brand/ASK_App_Icon_Light_1024.png',
    category: 'app-icon',
    format: 'png',
    kind: 'visual',
    usage: '1024px light-background app icon',
  },
  {
    filename: 'ASKHolder_Brand_Guide.pdf',
    publicPath: '/images/brand/ASKHolder_Brand_Guide.pdf',
    category: 'documentation',
    format: 'pdf',
    kind: 'documentation',
    usage: 'Official ASKHolder visual identity PDF reference',
  },
  {
    filename: 'ASKHolder_Brand_Guidelines.md',
    publicPath: '/images/brand/ASKHolder_Brand_Guidelines.md',
    category: 'documentation',
    format: 'md',
    kind: 'documentation',
    usage: 'Markdown brand colour, typography, and clear-space rules',
  },
  {
    filename: 'ASKHolder_Brand_Specs.json',
    publicPath: '/images/brand/ASKHolder_Brand_Specs.json',
    category: 'documentation',
    format: 'json',
    kind: 'documentation',
    usage: 'Machine-readable brand specifications',
  },
  {
    filename: 'ASKHolder_Favicon.ico',
    publicPath: '/images/brand/ASKHolder_Favicon.ico',
    category: 'favicon',
    format: 'ico',
    kind: 'visual',
    usage: 'Multi-size ICO browser favicon',
  },
  {
    filename: 'ASKHolder_Monochrome_Black.png',
    publicPath: '/images/brand/ASKHolder_Monochrome_Black.png',
    category: 'monochrome',
    format: 'png',
    kind: 'visual',
    usage: 'Monochrome black raster logo',
  },
  {
    filename: 'ASKHolder_Monochrome_Black.svg',
    publicPath: '/images/brand/ASKHolder_Monochrome_Black.svg',
    category: 'monochrome',
    format: 'svg',
    kind: 'visual',
    usage: 'Monochrome black vector logo',
  },
  {
    filename: 'ASKHolder_Monochrome_Navy.png',
    publicPath: '/images/brand/ASKHolder_Monochrome_Navy.png',
    category: 'monochrome',
    format: 'png',
    kind: 'visual',
    usage: 'Monochrome Investor Navy raster logo',
  },
  {
    filename: 'ASKHolder_Monochrome_Navy.svg',
    publicPath: '/images/brand/ASKHolder_Monochrome_Navy.svg',
    category: 'monochrome',
    format: 'svg',
    kind: 'visual',
    usage: 'Monochrome Investor Navy vector logo',
  },
  {
    filename: 'ASKHolder_Primary_Navy_BG.jpg',
    publicPath: '/images/brand/ASKHolder_Primary_Navy_BG.jpg',
    category: 'primary-logo',
    format: 'jpg',
    kind: 'visual',
    usage: 'Primary lockup on solid Investor Navy background',
  },
  {
    filename: 'ASKHolder_Primary.svg',
    publicPath: '/images/brand/ASKHolder_Primary.svg',
    category: 'primary-logo',
    format: 'svg',
    kind: 'visual',
    usage: 'Primary full vector logo for light backgrounds (>=160px width)',
  },
  {
    filename: 'ASKHolder_Primary_Transparent_1x.png',
    publicPath: '/images/brand/ASKHolder_Primary_Transparent_1x.png',
    category: 'primary-logo',
    format: 'png',
    kind: 'visual',
    usage: 'Primary 1x transparent PNG lockup',
  },
  {
    filename: 'ASKHolder_Primary_Transparent.png',
    publicPath: '/images/brand/ASKHolder_Primary_Transparent.png',
    category: 'primary-logo',
    format: 'png',
    kind: 'visual',
    usage: 'High-resolution primary transparent PNG lockup',
  },
  {
    filename: 'ASKHolder_Primary_Transparent.webp',
    publicPath: '/images/brand/ASKHolder_Primary_Transparent.webp',
    category: 'primary-logo',
    format: 'webp',
    kind: 'visual',
    usage: 'WebP primary transparent lockup',
  },
  {
    filename: 'ASKHolder_Primary_White_BG.jpg',
    publicPath: '/images/brand/ASKHolder_Primary_White_BG.jpg',
    category: 'primary-logo',
    format: 'jpg',
    kind: 'visual',
    usage: 'Primary lockup on solid white background',
  },
  {
    filename: 'ASKHolder_Reversed_White_Amber.png',
    publicPath: '/images/brand/ASKHolder_Reversed_White_Amber.png',
    category: 'reversed',
    format: 'png',
    kind: 'visual',
    usage: 'Reversed white-and-amber PNG logo for dark/navy headers',
  },
  {
    filename: 'ASKHolder_Reversed_White_Amber.svg',
    publicPath: '/images/brand/ASKHolder_Reversed_White_Amber.svg',
    category: 'reversed',
    format: 'svg',
    kind: 'visual',
    usage: 'Reversed white-and-amber SVG logo for dark/navy sidebars and footers',
  },
  {
    filename: 'ASKHolder_Reversed_White.svg',
    publicPath: '/images/brand/ASKHolder_Reversed_White.svg',
    category: 'reversed',
    format: 'svg',
    kind: 'visual',
    usage: 'Pure white reversed SVG logo for dark surfaces',
  },
  {
    filename: 'ASKHolder_Wordmark.svg',
    publicPath: '/images/brand/ASKHolder_Wordmark.svg',
    category: 'wordmark',
    format: 'svg',
    kind: 'visual',
    usage: 'Standalone ASKHolder vector wordmark',
  },
  {
    filename: 'ASKHolder_Wordmark_Transparent.png',
    publicPath: '/images/brand/ASKHolder_Wordmark_Transparent.png',
    category: 'wordmark',
    format: 'png',
    kind: 'visual',
    usage: 'Standalone ASKHolder transparent PNG wordmark',
  },
  {
    filename: 'ASK_Mark_Monochrome.png',
    publicPath: '/images/brand/ASK_Mark_Monochrome.png',
    category: 'mark',
    format: 'png',
    kind: 'visual',
    usage: 'Monochrome compact ASK mark',
  },
  {
    filename: 'ASK_Mark.svg',
    publicPath: '/images/brand/ASK_Mark.svg',
    category: 'mark',
    format: 'svg',
    kind: 'visual',
    usage: 'Compact standalone ASK vector mark (<160px placements)',
  },
  {
    filename: 'ASK_Mark_Transparent.png',
    publicPath: '/images/brand/ASK_Mark_Transparent.png',
    category: 'mark',
    format: 'png',
    kind: 'visual',
    usage: 'Compact standalone ASK transparent PNG mark',
  },
  {
    filename: 'favicon-128.png',
    publicPath: '/images/brand/favicon-128.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '128x128 favicon PNG',
  },
  {
    filename: 'favicon-16.png',
    publicPath: '/images/brand/favicon-16.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '16x16 favicon PNG',
  },
  {
    filename: 'favicon-256.png',
    publicPath: '/images/brand/favicon-256.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '256x256 favicon PNG',
  },
  {
    filename: 'favicon-32.png',
    publicPath: '/images/brand/favicon-32.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '32x32 primary HTML favicon PNG',
  },
  {
    filename: 'favicon-48.png',
    publicPath: '/images/brand/favicon-48.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '48x48 favicon PNG',
  },
  {
    filename: 'favicon-64.png',
    publicPath: '/images/brand/favicon-64.png',
    category: 'favicon',
    format: 'png',
    kind: 'visual',
    usage: '64x64 favicon PNG',
  },
  {
    filename: 'README.txt',
    publicPath: '/images/brand/README.txt',
    category: 'documentation',
    format: 'txt',
    kind: 'documentation',
    usage: 'Plain-text brand kit readme',
  },
] as const;
