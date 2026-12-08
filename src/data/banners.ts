import type { CategoryId } from './categories';

import heroPostalImg from '../assets/images/hero_postal_packaging_1796740039824.jpg';
import bubbleMailerImg from '../assets/images/product_bubble_mailer_1796740040749.jpg';
import kraftCartonImg from '../assets/images/product_kraft_carton_1796740039898.jpg';
import bubbleWrapImg from '../assets/images/product_bubble_wrap_1796740040921.jpg';
import packingTapeImg from '../assets/images/product_packing_tape_1796740040978.jpg';
import thermalLabelsImg from '../assets/images/product_thermal_labels_1796740042596.jpg';
import polyMailerSvg from '../assets/images/product_poly_mailer.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerAudience {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-packaging-kit',
    eyebrow: 'ملزومات پستی نهال — ویژه آنلاین‌شاپ‌ها',
    title: 'بسته‌بندی ایمن، ارسال مطمئن',
    subtitle:
      'تأمین انواع پاکت حبابدار، کارتن پستی سه‌لایه و پنج‌لایه، چسب و ضربه‌گیر برای فروشگاه‌های اینترنتی و کسب‌وکارها',
    ctaLabel: 'مشاهده پاکت‌های حبابدار',
    targetProductId: 'nahal-bubble-mailer',
    image: heroPostalImg,
    gradientBg: 'from-[#241816] via-[#4A1C16] to-[#241816]',
  },
  {
    id: 'slide-cartons',
    eyebrow: 'سایزبندی استاندارد پستی',
    title: 'کارتن‌های پستی مقاوم سه‌لایه و پنج‌لایه',
    subtitle:
      'تحویل به‌صورت تخت برای صرفه‌جویی در فضای انبار و مناسب ارسال ایمن سفارش‌های سبک تا سنگین',
    ctaLabel: 'مشاهده کارتن‌های پستی',
    targetCategory: 'cartons',
    image: kraftCartonImg,
    gradientBg: 'from-[#241816] via-[#3B2618] to-[#1F5E34]',
  },
  {
    id: 'slide-protection',
    eyebrow: 'محافظت از مرسولات حساس',
    title: 'رول نایلون حبابدار، چسب و لیبل ارسال',
    subtitle:
      'تمام ملزومات میز بسته‌بندی روزانه از ضربه‌گیر شفاف تا چسب پهن کریستالی و رول برچسب آدرس',
    ctaLabel: 'مشاهده ضربه‌گیر و نایلون',
    targetCategory: 'protective',
    image: bubbleWrapImg,
    gradientBg: 'from-[#1B2B20] via-[#1F5E34] to-[#241816]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-envelopes',
    tag: 'ارسال سریع و سبک',
    title: 'پاکت حبابدار و پلی‌میلر',
    subtitle: 'کاهش وزن مرسوله و ضدضربه',
    categoryId: 'envelopes',
    image: bubbleMailerImg,
    surfaceGradient: 'from-[#241816] via-[#4E2018] to-[#7C1D1B]',
  },
  {
    id: 'quad-cartons',
    tag: 'مقاوم و استاندارد',
    title: 'کارتن پستی سه‌لایه',
    subtitle: 'مناسب سفارش‌های فروشگاهی',
    categoryId: 'cartons',
    image: kraftCartonImg,
    surfaceGradient: 'from-[#2B1D17] via-[#5C2B18] to-[#963B15]',
  },
  {
    id: 'quad-tapes',
    tag: 'پلمپ مطمئن بسته',
    title: 'چسب پهن و چسب‌کش',
    subtitle: 'چسبندگی بالا در بسته‌بندی',
    categoryId: 'tapes',
    image: packingTapeImg,
    surfaceGradient: 'from-[#1F2D23] via-[#1B4A2B] to-[#1F5E34]',
  },
  {
    id: 'quad-labels',
    tag: 'خوانایی در مسیر پست',
    title: 'لیبل حرارتی و برچسب',
    subtitle: 'آدرس، بارکد و هشدار شکستنی',
    categoryId: 'labels',
    image: thermalLabelsImg,
    surfaceGradient: 'from-[#241816] via-[#3A2823] to-[#6B2A1A]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerAudience[] = [
  { id: 'aud-onlineshop', name: 'فروشگاه‌های اینترنتی', subtitle: 'تأمین مستمر بسته‌بندی سفارش' },
  { id: 'aud-instagram', name: 'فروشندگان اینستاگرامی', subtitle: 'پاکت‌های شکیل و آماده ارسال' },
  { id: 'aud-homebiz', name: 'کسب‌وکارهای خانگی', subtitle: 'بسته‌های کم‌حجم و اقتصادی' },
  { id: 'aud-fashion', name: 'آنلاین‌شاپ پوشاک', subtitle: 'پاکت پلی‌میلر سبک و ضدآب' },
  { id: 'aud-cosmetic', name: 'آرایشی و بهداشتی', subtitle: 'حبابدار و ضربه‌گیر ایمن' },
  { id: 'aud-books', name: 'کتاب و لوازم‌التحریر', subtitle: 'پاکت حبابدار سایز A4 و B5' },
];

export const PARTNER_BRANDS_ROW_2: PartnerAudience[] = [
  { id: 'aud-fragile', name: 'ظروف و کالاهای شکستنی', subtitle: 'کارتن ۵ لایه و برچسب هشدار' },
  { id: 'aud-crafts', name: 'کارگاه‌های دست‌ساز', subtitle: 'بسته‌بندی تمیز با کرافت طبیعی' },
  { id: 'aud-courier', name: 'شرکت‌های خدمات ارسال', subtitle: 'چسب، استرچ و لیبل بارکد' },
  { id: 'aud-makers', name: 'تولیدکنندگان کوچک', subtitle: 'کارتن سه‌لایه در سایز استاندارد' },
  { id: 'aud-gadgets', name: 'اکسسوری و لوازم جانبی', subtitle: 'محافظت در جابه‌جایی بین‌شهری' },
  { id: 'aud-warehouse', name: 'میز بسته‌بندی روزانه', subtitle: 'چسب‌کش دستی و چسب ۹۰ یارد' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-mailers',
    title: 'پاکت‌های پستی حبابدار و پلی‌میلر',
    subtitle: 'انتخابی سبک، ضدآب و سریع برای بسته‌بندی روزانه فروشگاه‌ها',
    categoryId: 'envelopes',
    image: polyMailerSvg,
  },
  {
    id: 'spot-cartons',
    title: 'کارتن‌های پستی و تجهیزات پلمپ',
    subtitle: 'از کارتن سه‌لایه و پنج‌لایه تا چسب پهن و لیبل ارسال',
    categoryId: 'cartons',
    image: kraftCartonImg,
  },
];
