export type CategoryId =
  | 'all'
  | 'envelopes'
  | 'cartons'
  | 'protective'
  | 'tapes'
  | 'labels';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام نمونه بسته‌بندی و ملزومات ارسال در فروشگاه پاکت نهال',
  },
  {
    id: 'envelopes',
    title: 'پاکت پستی',
    shortTitle: 'پاکت پستی',
    description: 'انواع پاکت حبابدار، پاکت پلاستیکی پلی‌میلر و پاکت متالایز چسب‌دار',
  },
  {
    id: 'cartons',
    title: 'کارتن پستی',
    shortTitle: 'کارتن',
    description: 'کارتن‌های سه‌لایه و پنج‌لایه مقاوم در سایزهای استاندارد ارسال پستی',
  },
  {
    id: 'protective',
    title: 'ضربه‌گیر و نایلون حبابدار',
    shortTitle: 'ضربه‌گیر',
    description: 'رول نایلون حبابدار ریز و درشت و سلفون استرچ محافظ مرسولات',
  },
  {
    id: 'tapes',
    title: 'چسب و ابزار بسته‌بندی',
    shortTitle: 'چسب و ابزار',
    description: 'چسب پهن کریستالی و قهوه‌ای به همراه دستگاه چسب‌کش دستی',
  },
  {
    id: 'labels',
    title: 'لیبل و برچسب ارسال',
    shortTitle: 'لیبل و برچسب',
    description: 'رول لیبل حرارتی بارکد و آدرس پستی و برچسب هشدار شکستنی',
  },
];
