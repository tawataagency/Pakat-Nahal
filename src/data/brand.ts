export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  fullLogoTitle: string;
  latinLogoTitle: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const ATTACHED_LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/839157818_18119158366956808_2501277199878219479_n_a62cd8b6.jpg`;

export const BRAND: BrandConfig = {
  id: 'pakat_nahal',
  persianName: 'پاکت نهال',
  latinName: 'Pakat Nahal',
  fullLogoTitle: 'ملزومات پستی نهال',
  latinLogoTitle: 'POSTAL SUPPLIES NAHAL',
  domainTitle: 'انواع پاکت پستی، کارتن پستی و ملزومات بسته‌بندی',
  slogan: 'بسته‌بندی ایمن، ارسال مطمئن',
  description:
    'پیش‌نمایش فروشگاه اینترنتی پاکت نهال (ملزومات پستی نهال) برای تأمین انواع پاکت پستی، کارتن پستی، نایلون حبابدار، چسب و برچسب ارسال ویژه آنلاین‌شاپ‌ها، فروشندگان اینترنتی و کسب‌وکارهای خانگی و تولیدی.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی‌های نمایش‌داده‌شده نمونه هستند.',
  logoUrl: ATTACHED_LOGO_URL,
  palette: {
    primary: '#b84b1e',
    primaryHover: '#963b15',
    primarySoft: 'rgba(184, 75, 30, 0.11)',
    secondary: '#1f5e34',
    background: '#faf7f2',
    surface: '#ffffff',
    surfaceAlt: '#f3ede3',
    text: '#1f1815',
    muted: '#6b5e57',
    border: '#e6ddd0',
    dark: '#241816',
    darkElevated: '#33221f',
  },
  searchKeywords: [
    'پاکت حبابدار',
    'کارتن پستی سه‌لایه',
    'پاکت پلی‌میلر',
    'نایلون حبابدار',
    'چسب پهن بسته‌بندی',
    'لیبل حرارتی ارسال',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
