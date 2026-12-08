import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'mail'
  | 'package'
  | 'shield'
  | 'layers'
  | 'disc'
  | 'box'
  | 'tag'
  | 'wrench';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-bubble-mailer',
    title: 'پاکت حبابدار',
    icon: 'mail',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پاکت حبابدار چسب‌دار سفید و کرافت',
        caption: 'آستر حبابدار داخلی برای محافظت از مرسولات بدون اضافه‌شدن وزن کارتن.',
        accentLabel: 'ارسال ایمن',
        targetProductId: 'nahal-bubble-mailer',
        gradientClass: 'from-[#241816] via-[#5A2416] to-[#241816]',
      },
      {
        id: 'st-1-2',
        headline: 'سایزهای پرمصرف B5 و A4 و A3',
        caption: 'امکان بررسی موجودی و انتخاب سایز و رنگ طبیعی در صفحه محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'nahal-bubble-mailer',
        gradientClass: 'from-[#241816] via-[#7C1D1B] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-carton-3layer',
    title: 'کارتن پستی',
    icon: 'package',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کارتن پستی سه‌لایه سایز ۳ تا ۵',
        caption: 'تحویل به‌صورت تخت با خط تای دقیق برای بسته‌بندی سریع در فروشگاه‌های اینترنتی.',
        accentLabel: 'سایز استاندارد',
        targetProductId: 'nahal-carton-3layer',
        gradientClass: 'from-[#2B1D17] via-[#683018] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-poly-mailer',
    title: 'پلی‌میلر ضدآب',
    icon: 'shield',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پاکت پلاستیکی پلی‌میلر با چسب دائمی',
        caption: 'مقاوم در برابر رطوبت و کشیدگی؛ ایده‌آل برای ارسال پوشاک و کالاهای غیرشکستنی.',
        accentLabel: 'ضدآب و سبک',
        targetProductId: 'nahal-poly-mailer',
        gradientClass: 'from-[#1B2B20] via-[#1F5E34] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-bubble-wrap',
    title: 'نایلون حبابدار',
    icon: 'layers',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'رول ضربه‌گیر دولایه ۵۰ و ۱۰۰ سانتی',
        caption: 'محافظت مؤثر از ظروف شیشه‌ای، بطری‌های آرایشی و کالاهای حساس هنگام ارسال.',
        accentLabel: 'ضربه‌گیر',
        targetProductId: 'nahal-bubble-wrap-roll',
        gradientClass: 'from-[#241816] via-[#4A2518] to-[#1F5E34]',
      },
    ],
  },
  {
    id: 'story-packing-tape',
    title: 'چسب بسته‌بندی',
    icon: 'disc',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پک ۶ عددی چسب پهن ۵ سانتی ۹۰ یارد',
        caption: 'در دو مدل شفاف کریستالی و قهوه‌ای با چسبندگی مناسب کارتن‌های کرافت.',
        accentLabel: 'پلمپ مطمئن',
        targetProductId: 'nahal-packing-tape-6pack',
        gradientClass: 'from-[#241816] via-[#54281A] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-carton-5layer',
    title: 'کارتن ۵ لایه',
    icon: 'box',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کارتن پنج‌لایه دوفلوت برای بار سنگین',
        caption: 'مقاومت بالا در برابر فشار و لهیدگی در ارسال‌های بین‌شهری و سفارش‌های عمده.',
        accentLabel: 'فوق مقاوم',
        targetProductId: 'nahal-carton-5layer',
        gradientClass: 'from-[#2B1D17] via-[#7C1D1B] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-thermal-label',
    title: 'لیبل حرارتی',
    icon: 'tag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'رول لیبل حرارتی آدرس و بارکد پستی',
        caption: 'چاپ واضح بدون نیاز به ریبون با چسبندگی مطمئن روی کارتن و پاکت پلی‌میلر.',
        accentLabel: 'چاپ سریع',
        targetProductId: 'nahal-thermal-labels',
        gradientClass: 'from-[#1F2D23] via-[#1F5E34] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-dispenser',
    title: 'چسب‌کش دستی',
    icon: 'wrench',
    slides: [
      {
        id: 'st-8-1',
        headline: 'چسب‌کش دستی فلزی با تیغه فولادی',
        caption: 'سرعت بخشیدن به کارتن‌کشی روزانه روی میز بسته‌بندی فروشگاه‌های اینترنتی.',
        accentLabel: 'ابزار کارآمد',
        targetProductId: 'nahal-tape-dispenser',
        gradientClass: 'from-[#241816] via-[#8F3518] to-[#241816]',
      },
    ],
  },
];
