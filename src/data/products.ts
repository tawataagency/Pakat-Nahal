import type { CategoryId } from './categories';

import bubbleMailerImg from '../assets/images/product_bubble_mailer_1796740040749.jpg';
import kraftCartonImg from '../assets/images/product_kraft_carton_1796740039898.jpg';
import bubbleWrapImg from '../assets/images/product_bubble_wrap_1796740040921.jpg';
import packingTapeImg from '../assets/images/product_packing_tape_1796740040978.jpg';
import thermalLabelsImg from '../assets/images/product_thermal_labels_1796740042596.jpg';

import polyMailerSvg from '../assets/images/product_poly_mailer.svg';
import metallizedMailerSvg from '../assets/images/product_metallized_mailer.svg';
import carton5LayerSvg from '../assets/images/product_carton_5layer.svg';
import tapeDispenserSvg from '../assets/images/product_tape_dispenser.svg';
import fragileLabelsSvg from '../assets/images/product_fragile_labels.svg';
import stretchFilmSvg from '../assets/images/product_stretch_film.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nahal-bubble-mailer',
    title: 'پاکت پستی حبابدار چسب‌دار نهال (ضدضربه)',
    englishModel: 'PN-BM · Padded Bubble Mailer',
    brandName: 'پاکت نهال',
    categoryId: 'envelopes',
    categoryLabel: 'پاکت پستی',
    image: bubbleMailerImg,
    gallery: [bubbleMailerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پاکت پستی ضربه‌گیر با لایه داخلی حبابدار، لبه پلمپ چسب‌دار و وزن سبک برای کاهش هزینه ارسال.',
    fullDescription:
      'پاکت حبابدار یکی از پرکاربردترین گزینه‌ها برای ارسال لوازم جانبی، پوشاک سبک، کتاب، محصولات آرایشی و اکسسوری‌های فروشگاهی است. در این مدل نمونه، تنوع رنگ طبیعی سفید و کاغذ کرافت قهوه‌ای به همراه سایزهای پرمصرف برای بررسی تجربه انتخاب محصول در پاکت نهال قرار داده شده است.',
    variants: [
      {
        id: 'bm-white-b5',
        label: 'سفید · سایز B5 (۱۸×۲۵ سانتی‌متر) · بسته ۵۰ عددی',
        colorName: 'سفید',
        colorHex: '#F8FAFC',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: 'B5 (۱۸×۲۵) · ۵۰ عدد',
        price: 295000,
        originalPrice: 340000,
        stock: 24,
        image: bubbleMailerImg,
      },
      {
        id: 'bm-white-a4',
        label: 'سفید · سایز A4 (۲۳×۳۲ سانتی‌متر) · بسته ۵۰ عددی',
        colorName: 'سفید',
        colorHex: '#F8FAFC',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: 'A4 (۲۳×۳۲) · ۵۰ عدد',
        price: 385000,
        originalPrice: 430000,
        stock: 18,
        image: bubbleMailerImg,
      },
      {
        id: 'bm-kraft-a4',
        label: 'کرافت قهوه‌ای · سایز A4 (۲۳×۳۲ سانتی‌متر) · بسته ۵۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#C19A6B',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: 'A4 (۲۳×۳۲) · ۵۰ عدد',
        price: 395000,
        stock: 14,
        image: bubbleMailerImg,
      },
      {
        id: 'bm-kraft-a3',
        label: 'کرافت قهوه‌ای · سایز A3 (۳۲×۴۲ سانتی‌متر) · بسته ۵۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#C19A6B',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: 'A3 (۳۲×۴۲) · ۵۰ عدد',
        price: 590000,
        stock: 0,
        image: bubbleMailerImg,
      },
    ],
    specs: [
      { label: 'ساختار پاکت', value: 'لایه بیرونی کاغذ یا لمینت + آستر حبابدار ضربه‌گیر' },
      { label: 'نوع درب', value: 'نوار چسب دائمی یک‌بارمصرف (Peel & Seal)' },
      { label: 'رنگ‌های نمونه', value: 'سفید و کرافت قهوه‌ای طبیعی' },
      { label: 'کاربرد رایج', value: 'ارسال مرسولات اینترنتی، کتاب، اکسسوری و کالاهای نیمه‌حساس' },
      { label: 'وضعیت اطلاعات', value: 'مشخصات، قیمت و موجودی نمونه جهت پیش‌نمایش فروشگاه' },
    ],
    faqs: [
      {
        question: 'چرا استفاده از پاکت حبابدار برای آنلاین‌شاپ‌ها به‌صرفه است؟',
        answer:
          'وزن بسیار کمتر نسبت به کارتن و حذف نیاز به پیچیدن مجدد ضربه‌گیر باعث می‌شود سرعت بسته‌بندی و هزینه ارسال پستی کاهش یابد.',
      },
      {
        question: 'آیا سایزهای A4 و B5 در حالت انتخاب رنگ متفاوت هستند؟',
        answer:
          'بله، در این پیش‌نمایش هر ترکیب رنگ و سایز موجودی و قیمت مشخص خودش را دارد تا عملکرد انتخاب تنوع بررسی شود.',
      },
    ],
  },
  {
    id: 'nahal-poly-mailer',
    title: 'پاکت پستی پلاستیکی پلی‌میلر با نوار چسب دائمی',
    englishModel: 'PN-PM · Co-Ex Poly Mailer',
    brandName: 'پاکت نهال',
    categoryId: 'envelopes',
    categoryLabel: 'پاکت پستی',
    image: polyMailerSvg,
    gallery: [polyMailerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'پاکت پستی ضدآب و انعطاف‌پذیر، مناسب پوشاک، کیف و کالاهای غیرشکستنی با درب چسب‌دار.',
    fullDescription:
      'پاکت‌های پلی‌میلر با روکش مقاوم در برابر رطوبت و پارگی، گزینه‌ای سبک و اقتصادی برای فروشگاه‌های پوشاک، شال و روسری و کالاهای انعطاف‌پذیر هستند. لایه داخلی تیره از دیده‌شدن محتوای بسته جلوگیری می‌کند.',
    variants: [
      {
        id: 'pm-white-a4',
        label: 'سفید صدفی · ۲۲×۳۰ سانتی‌متر · بسته ۱۰۰ عددی',
        colorName: 'سفید صدفی',
        colorHex: '#F1F5F9',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: '۲۲×۳۰ سانتی‌متر · ۱۰۰ عدد',
        price: 240000,
        originalPrice: 285000,
        stock: 35,
        image: polyMailerSvg,
      },
      {
        id: 'pm-black-a3',
        label: 'مشکی مات · ۳۰×۴۰ سانتی‌متر · بسته ۱۰۰ عددی',
        colorName: 'مشکی مات',
        colorHex: '#1E293B',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: '۳۰×۴۰ سانتی‌متر · ۱۰۰ عدد',
        price: 390000,
        stock: 22,
        image: polyMailerSvg,
      },
      {
        id: 'pm-gray-xl',
        label: 'طوسی · ۳۵×۴۵ سانتی‌متر · بسته ۱۰۰ عددی',
        colorName: 'طوسی',
        colorHex: '#64748B',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: '۳۵×۴۵ سانتی‌متر · ۱۰۰ عدد',
        price: 480000,
        stock: 12,
        image: polyMailerSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'پلی‌اتیلن چندلایه منعطف و مقاوم در برابر رطوبت' },
      { label: 'نوع دوخت', value: 'دوخت حرارتی کناری با نوار چسب پلمپ' },
      { label: 'تعداد در بسته نمونه', value: '۱۰۰ عدد' },
      { label: 'کاربرد مناسب', value: 'ارسال پوشاک، پارچه، اکسسوری و محصولات غیرشکستنی' },
    ],
    faqs: [
      {
        question: 'آیا روی پاکت پلی‌میلر می‌توان لیبل حرارتی یا خودکار نوشت؟',
        answer:
          'لیبل‌های حرارتی پشت‌چسبدار و ماژیک‌های ضدآب به‌راحتی روی سطح پاکت پلی‌میلر می‌چسبند و خوانا می‌مانند.',
      },
    ],
  },
  {
    id: 'nahal-carton-3layer',
    title: 'کارتن پستی سه‌لایه استاندارد (سایزهای پرمصرف)',
    englishModel: 'PN-C3 · 3-Ply Corrugated Box',
    brandName: 'پاکت نهال',
    categoryId: 'cartons',
    categoryLabel: 'کارتن پستی',
    image: kraftCartonImg,
    gallery: [kraftCartonImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کارتن پستی سه‌لایه فلوت B/E با تاخوردگی دقیق، مناسب ارسال محصولات فروشگاهی و خانگی.',
    fullDescription:
      'کارتن‌های پستی سه‌لایه در سایزهای استاندارد پستی برای ارسال ایمن انواع لوازم آرایشی، قطعات الکترونیکی کوچک، بسته‌های هدیه و سفارش‌های چندقلمی استفاده می‌شوند. کارتن‌ها به‌صورت تاشده و آماده مونتاژ عرضه می‌شوند.',
    variants: [
      {
        id: 'c3-kraft-s3',
        label: 'کرافت قهوه‌ای · سایز ۳ (۲۰×۱۵×۱۰) · بسته ۲۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#B88B58',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۳ (۲۰×۱۵×۱۰) · ۲۰ عدد',
        price: 260000,
        originalPrice: 300000,
        stock: 40,
        image: kraftCartonImg,
      },
      {
        id: 'c3-kraft-s4',
        label: 'کرافت قهوه‌ای · سایز ۴ (۲۵×۲۰×۱۵) · بسته ۲۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#B88B58',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۴ (۲۵×۲۰×۱۵) · ۲۰ عدد',
        price: 365000,
        originalPrice: 410000,
        stock: 28,
        image: kraftCartonImg,
      },
      {
        id: 'c3-kraft-s5',
        label: 'کرافت قهوه‌ای · سایز ۵ (۳۵×۲۵×۲۰) · بسته ۱۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#B88B58',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۵ (۳۵×۲۵×۲۰) · ۱۰ عدد',
        price: 310000,
        stock: 16,
        image: kraftCartonImg,
      },
      {
        id: 'c3-white-s3',
        label: 'سفید · سایز ۳ (۲۰×۱۵×۱۰) · بسته ۲۰ عددی',
        colorName: 'سفید',
        colorHex: '#F8FAFC',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۳ (۲۰×۱۵×۱۰) · ۲۰ عدد',
        price: 325000,
        stock: 9,
        image: kraftCartonImg,
      },
    ],
    specs: [
      { label: 'ساختار ورق', value: 'سه‌لایه موج‌دار مقاوم برای ارسال پستی' },
      { label: 'رنگ طبیعی', value: 'کرافت قهوه‌ای یا رویه سفید' },
      { label: 'نحوه تحویل نمونه', value: 'تخت (تاشده) برای اشغال حداقل فضای انبار' },
      { label: 'سایزبندی', value: 'مطابق ابعاد رایج باجه‌های پستی و ارسال شهری' },
    ],
    faqs: [
      {
        question: 'کارتن سه‌لایه تا چه وزنی را به‌خوبی تحمل می‌کند؟',
        answer:
          'در بسته‌بندی معمول پستی، کارتن‌های سه‌لایه برای مرسولات سبک تا متوسط (معمولاً تا حدود ۵ کیلوگرم همراه با چسب‌کشی مناسب) کاربرد گسترده دارند.',
      },
    ],
  },
  {
    id: 'nahal-bubble-wrap-roll',
    title: 'رول نایلون حبابدار دولایه ضربه‌گیر (حباب ریز و درشت)',
    englishModel: 'PN-BW · Air Bubble Wrap Roll',
    brandName: 'پاکت نهال',
    categoryId: 'protective',
    categoryLabel: 'ضربه‌گیر و نایلون حبابدار',
    image: bubbleWrapImg,
    gallery: [bubbleWrapImg, stretchFilmSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'رول نایلون حبابدار شفاف با حباب‌های هوای فشرده برای محافظت از کالاهای حساس در حمل‌ونقل.',
    fullDescription:
      'نایلون حبابدار دولایه ضربه‌گیر برای پیچیدن ظروف شیشه‌ای، بطری‌های آرایشی، لوازم دیجیتال و کالاهای حساس درون کارتن کاربرد دارد و فضای خالی داخل بسته را نیز به‌خوبی پر می‌کند.',
    variants: [
      {
        id: 'bw-50cm',
        label: 'عرض ۵۰ سانتی‌متر · طول ۵۰ متر (حباب ریز)',
        colorName: 'شفاف',
        colorHex: '#E2E8F0',
        optionGroupLabel: 'عرض و طول رول',
        optionValue: '۵۰ سانت × ۵۰ متر',
        price: 345000,
        originalPrice: 395000,
        stock: 20,
        image: bubbleWrapImg,
      },
      {
        id: 'bw-100cm',
        label: 'عرض ۱۰۰ سانتی‌متر · طول ۵۰ متر (حباب درشت)',
        colorName: 'شفاف',
        colorHex: '#E2E8F0',
        optionGroupLabel: 'عرض و طول رول',
        optionValue: '۱۰۰ سانت × ۵۰ متر',
        price: 670000,
        stock: 11,
        image: bubbleWrapImg,
      },
    ],
    specs: [
      { label: 'نوع ساختار', value: 'دولایه شفاف با حباب‌های مقاوم در برابر ترکیدن' },
      { label: 'عرض‌های نمونه', value: '۵۰ سانتی‌متر و ۱۰۰ سانتی‌متر' },
      { label: 'کاربرد اصلی', value: 'ضربه‌گیری اقلام شکستنی، شیشه‌ای، لوازم خانگی و قطعات' },
    ],
    faqs: [
      {
        question: 'حباب ریز بهتر است یا حباب درشت؟',
        answer:
          'حباب ریز برای پیچیدن دور کالاهای کوچک و ظریف مناسب‌تر است و حباب درشت برای پر کردن فضای خالی کارتن و محافظت از قطعات بزرگ‌تر کاربرد دارد.',
      },
    ],
  },
  {
    id: 'nahal-packing-tape-6pack',
    title: 'چسب پهن بسته‌بندی ۵ سانتی ۹۰ یارد (بسته ۶ عددی)',
    englishModel: 'PN-PT · 5cm Packing Tape 6-Pack',
    brandName: 'پاکت نهال',
    categoryId: 'tapes',
    categoryLabel: 'چسب و ابزار بسته‌بندی',
    image: packingTapeImg,
    gallery: [packingTapeImg, tapeDispenserSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'چسب پهن ۵ سانتی‌متری با چسبندگی بالا مناسب پلمپ کارتن‌های سه‌لایه و پنج‌لایه.',
    fullDescription:
      'پک اقتصادی ۶ عددی چسب پهن بسته‌بندی با عرض استاندارد ۵ سانتی‌متر، قابل استفاده به‌صورت دستی یا همراه با دستگاه چسب‌کش رومیزی و دستی برای بسته‌بندی سریع سفارش‌های روزانه.',
    variants: [
      {
        id: 'tape-clear-6',
        label: 'شفاف کریستالی · ۴۵ میکرون · بسته ۶ حلقه',
        colorName: 'شفاف کریستالی',
        colorHex: '#E2E8F0',
        optionGroupLabel: 'نوع و بسته',
        optionValue: '۹۰ یارد · ۶ حلقه شفاف',
        price: 215000,
        originalPrice: 255000,
        stock: 45,
        image: packingTapeImg,
      },
      {
        id: 'tape-tan-6',
        label: 'قهوه‌ای · ۴۵ میکرون · بسته ۶ حلقه',
        colorName: 'قهوه‌ای',
        colorHex: '#A17449',
        optionGroupLabel: 'نوع و بسته',
        optionValue: '۹۰ یارد · ۶ حلقه قهوه‌ای',
        price: 210000,
        stock: 30,
        image: packingTapeImg,
      },
    ],
    specs: [
      { label: 'عرض نوار چسب', value: '۵ سانتی‌متر (۴۸ میلی‌متر استاندارد)' },
      { label: 'ضخامت نمونه', value: '۴۵ میکرون' },
      { label: 'تعداد در بسته', value: '۶ حلقه' },
      { label: 'سازگاری', value: 'قابل نصب روی انواع دستگاه چسب‌کش ۵ سانتی' },
    ],
    faqs: [
      {
        question: 'تفاوت چسب شفاف و قهوه‌ای در کارتن‌کشی چیست؟',
        answer:
          'هر دو عملکرد چسبندگی یکسانی دارند؛ چسب شفاف برای روی برچسب آدرس و کارتن‌های چاپ‌دار مناسب‌تر است و چسب قهوه‌ای با رنگ کارتن کرافت هماهنگی دارد.',
      },
    ],
  },
  {
    id: 'nahal-metallized-mailer',
    title: 'پاکت پستی متالایز ضدآب و مقاوم در برابر پارگی',
    englishModel: 'PN-MM · Metallized Waterproof Mailer',
    brandName: 'پاکت نهال',
    categoryId: 'envelopes',
    categoryLabel: 'پاکت پستی',
    image: metallizedMailerSvg,
    gallery: [metallizedMailerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پاکت پستی متالایز نقره‌ای با آستر مقاوم، مناسب ارسال کالاهای حساس به رطوبت و نور.',
    fullDescription:
      'پاکت متالایز به دلیل دوخت محکم و ساختار لمینت‌شده در برابر نفوذ آب و کشیدگی مقاومت خوبی دارد و ظاهر مرتبی به بسته‌های فروشگاهی می‌بخشد.',
    variants: [
      {
        id: 'mm-20x30',
        label: 'نقره‌ای متالایز · ۲۰×۳۰ سانتی‌متر · بسته ۵۰ عددی',
        colorName: 'نقره‌ای متالایز',
        colorHex: '#CBD5E1',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: '۲۰×۳۰ سانت · ۵۰ عدد',
        price: 290000,
        originalPrice: 330000,
        stock: 18,
        image: metallizedMailerSvg,
      },
      {
        id: 'mm-30x40',
        label: 'نقره‌ای متالایز · ۳۰×۴۰ سانتی‌متر · بسته ۵۰ عددی',
        colorName: 'نقره‌ای متالایز',
        colorHex: '#CBD5E1',
        optionGroupLabel: 'ابعاد و تعداد بسته',
        optionValue: '۳۰×۴۰ سانت · ۵۰ عدد',
        price: 430000,
        stock: 10,
        image: metallizedMailerSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'فویل متالایز لمینت‌شده مقاوم در برابر آب' },
      { label: 'رنگ طبیعی', value: 'نقره‌ای متالایز' },
      { label: 'بسته‌بندی نمونه', value: 'بسته ۵۰ عددی' },
    ],
    faqs: [
      {
        question: 'آیا پاکت متالایز ضربه‌گیر داخلی هم دارد؟',
        answer:
          'این مدل نمونه بدون حباب داخلی است و برای اقلام نیازمند محافظت بیشتر، پیشنهاد می‌شود کالا پیش از قرارگیری در پاکت با نایلون حبابدار پوشانده شود.',
      },
    ],
  },
  {
    id: 'nahal-carton-5layer',
    title: 'کارتن پستی پنج‌لایه فوق مقاوم مناسب مرسولات سنگین',
    englishModel: 'PN-C5 · 5-Ply Heavy Duty Box',
    brandName: 'پاکت نهال',
    categoryId: 'cartons',
    categoryLabel: 'کارتن پستی',
    image: carton5LayerSvg,
    gallery: [carton5LayerSvg, kraftCartonImg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'کارتن پنج‌لایه دوفلوت با تحمل فشار بالا برای ارسال سفارش‌های عمده، تجهیزات و کالاهای سنگین.',
    fullDescription:
      'برای مرسولات سنگین‌تر یا ارسال‌های بین‌شهری با چیدمان چندردیفه در خودروهای باربری، کارتن پنج‌لایه مقاومت بالاتری در برابر لهیدگی لبه‌ها و فشار عمودی ایجاد می‌کند.',
    variants: [
      {
        id: 'c5-s7',
        label: 'کرافت قهوه‌ای · سایز ۷ (۴۰×۳۰×۲۵) · بسته ۱۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#B88B58',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۷ (۴۰×۳۰×۲۵) · ۱۰ عدد',
        price: 540000,
        originalPrice: 610000,
        stock: 15,
        image: carton5LayerSvg,
      },
      {
        id: 'c5-s8',
        label: 'کرافت قهوه‌ای · سایز ۸ (۴۵×۳۵×۳۰) · بسته ۱۰ عددی',
        colorName: 'کرافت قهوه‌ای',
        colorHex: '#B88B58',
        optionGroupLabel: 'سایز کارتن و تعداد',
        optionValue: 'سایز ۸ (۴۵×۳۵×۳۰) · ۱۰ عدد',
        price: 690000,
        stock: 8,
        image: carton5LayerSvg,
      },
    ],
    specs: [
      { label: 'ساختار ورق', value: 'پنج‌لایه دوفلوت با مقاومت بالا در برابر فشار' },
      { label: 'رنگ طبیعی', value: 'کرافت قهوه‌ای' },
      { label: 'مناسب برای', value: 'سفارش‌های عمده، ظروف سنگین و ارسال بین‌شهری' },
    ],
    faqs: [
      {
        question: 'چه زمانی باید به جای کارتن سه‌لایه از پنج‌لایه استفاده کرد؟',
        answer:
          'وقتی وزن مرسوله بالاتر از حدود ۵ کیلوگرم است یا چند کالای حساس در یک بسته ارسال می‌شوند، کارتن پنج‌لایه ایمنی بیشتری فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'nahal-tape-dispenser',
    title: 'دستگاه چسب‌کش دستی فلزی با تیغه فولادی (عرض ۵ سانت)',
    englishModel: 'PN-TD · Handheld Tape Dispenser',
    brandName: 'پاکت نهال',
    categoryId: 'tapes',
    categoryLabel: 'چسب و ابزار بسته‌بندی',
    image: tapeDispenserSvg,
    gallery: [tapeDispenserSvg, packingTapeImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'چسب‌کش دستی ارگونومیک با غلطک فشاری و تیغه برش دقیق برای افزایش سرعت بسته‌بندی کارتن.',
    fullDescription:
      'اگر روزانه ده‌ها سفارش در فروشگاه یا انبار بسته‌بندی می‌کنید، دستگاه چسب‌کش دستی سرعت چسب‌زنی کارتن‌ها را چند برابر کرده و از گم‌شدن سر نوار چسب جلوگیری می‌کند.',
    variants: [
      {
        id: 'td-5cm-std',
        label: 'بدنه فلزی قرمز · مناسب چسب عرض ۵ سانتی‌متر',
        colorName: 'قرمز و فلزی',
        colorHex: '#B91C1C',
        optionGroupLabel: 'مشخصات دستگاه',
        optionValue: 'مناسب رول ۵ سانتی‌متری',
        price: 320000,
        originalPrice: 375000,
        stock: 14,
        image: tapeDispenserSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'فریم فلزی مقاوم با دسته ارگونومیک' },
      { label: 'عرض پشتیبانی‌شده', value: 'رول چسب پهن تا ۵ سانتی‌متر' },
      { label: 'تیغه', value: 'دندانه‌دار فولادی با محافظ ایمنی' },
    ],
    faqs: [
      {
        question: 'آیا با چسب‌های ۹۰ یارد و ۱۸۰ یارد سازگار است؟',
        answer:
          'بله، برای تمام رول‌های چسب ۵ سانتی‌متری با بوبین استاندارد مناسب است.',
      },
    ],
  },
  {
    id: 'nahal-thermal-labels',
    title: 'رول لیبل حرارتی پشت‌چسبدار بارکد و آدرس پستی',
    englishModel: 'PN-TL · Direct Thermal Labels',
    brandName: 'پاکت نهال',
    categoryId: 'labels',
    categoryLabel: 'لیبل و برچسب ارسال',
    image: thermalLabelsImg,
    gallery: [thermalLabelsImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'لیبل حرارتی مستقیم بدون نیاز به ریبون، مناسب چاپ فاکتور، بارکد مرسوله و مشخصات گیرنده.',
    fullDescription:
      'چسبندگی قوی روی کارتن کرافت، پاکت حبابدار و پاکت پلی‌میلر باعث می‌شود مشخصات فرستنده، گیرنده و بارکد پستی تا مقصد کاملاً خوانا باقی بماند.',
    variants: [
      {
        id: 'tl-10x15',
        label: 'سفید · ابعاد ۱۰×۱۵ سانتی‌متر · رول ۵۰۰ عددی',
        colorName: 'سفید',
        colorHex: '#F8FAFC',
        optionGroupLabel: 'ابعاد و تعداد در رول',
        optionValue: '۱۰×۱۵ سانت · ۵۰۰ عدد',
        price: 185000,
        originalPrice: 215000,
        stock: 26,
        image: thermalLabelsImg,
      },
      {
        id: 'tl-6x8',
        label: 'سفید · ابعاد ۶×۸ سانتی‌متر · رول ۱۰۰۰ عددی',
        colorName: 'سفید',
        colorHex: '#F8FAFC',
        optionGroupLabel: 'ابعاد و تعداد در رول',
        optionValue: '۶×۸ سانت · ۱۰۰۰ عدد',
        price: 165000,
        stock: 32,
        image: thermalLabelsImg,
      },
    ],
    specs: [
      { label: 'نوع چاپ', value: 'حرارتی مستقیم (بدون نیاز به ریبون)' },
      { label: 'چسب', value: 'اکریلیک با چسبندگی مناسب روی کارتن و پاکت پلاستیکی' },
      { label: 'رنگ کاغذ', value: 'سفید مات با پرفراژ جداکننده' },
    ],
    faqs: [
      {
        question: 'ابعاد ۱۰×۱۵ برای کدام مصارف مناسب‌تر است؟',
        answer:
          'سایز ۱۰×۱۵ سانتی‌متر برای چاپ قبض پستی و مشخصات کامل فرستنده و گیرنده با بارکد بسیار پرکاربرد است.',
      },
    ],
  },
  {
    id: 'nahal-fragile-labels',
    title: 'برچسب هشدار «شکستنی / با احتیاط حمل شود» (رول ۵۰۰ عددی)',
    englishModel: 'PN-FL · Fragile Warning Roll',
    brandName: 'پاکت نهال',
    categoryId: 'labels',
    categoryLabel: 'لیبل و برچسب ارسال',
    image: fragileLabelsSvg,
    gallery: [fragileLabelsSvg],
    hasVariants: false,
    shortDescription:
      'برچسب قرمز پررنگ پشت‌چسبدار برای جلب توجه مأمورین ارسال روی بسته‌های حساس و شیشه‌ای.',
    fullDescription:
      'نصب برچسب هشدار خوانا در کنار بسته‌بندی ایمن داخلی، ریسک ضربه‌خوردن مرسولات شیشه‌ای، سرامیکی و قطعات ظریف را هنگام جابه‌جایی کاهش می‌دهد.',
    variants: [
      {
        id: 'fl-5x9',
        label: 'قرمز و سفید · ابعاد ۵×۹ سانتی‌متر · رول ۵۰۰ عددی',
        colorName: 'قرمز و سفید',
        colorHex: '#DC2626',
        optionGroupLabel: 'ابعاد و تعداد',
        optionValue: '۵×۹ سانتی‌متر · ۵۰۰ عدد',
        price: 95000,
        stock: 50,
        image: fragileLabelsSvg,
      },
    ],
    specs: [
      { label: 'ابعاد هر برچسب', value: '۵×۹ سانتی‌متر' },
      { label: 'تعداد در رول نمونه', value: '۵۰۰ عدد' },
      { label: 'رنگ چاپ', value: 'قرمز هشدار با کنتراست بالا' },
    ],
    faqs: [],
  },
  {
    id: 'nahal-stretch-film',
    title: 'سلفون بسته‌بندی استرچ صنعتی عرض ۵۰ سانتی‌متر',
    englishModel: 'PN-SF · Industrial Stretch Film',
    brandName: 'پاکت نهال',
    categoryId: 'protective',
    categoryLabel: 'ضربه‌گیر و نایلون حبابدار',
    image: stretchFilmSvg,
    gallery: [stretchFilmSvg, bubbleWrapImg],
    hasVariants: true,
    shortDescription:
      'فیلم استرچ شفاف با کشسانی بالا برای یکپارچه‌سازی بسته‌ها، محافظت از رطوبت و گردوغبار.',
    fullDescription:
      'رول استرچ پالت و بسته‌بندی به‌راحتی دور کارتن‌ها یا چند بسته هم‌مسیر پیچیده می‌شود و بدون نیاز به چسب، به لایه زیرین خود می‌چسبد.',
    variants: [
      {
        id: 'sf-1500g',
        label: 'شفاف · رول ۱.۵ کیلوگرمی · عرض ۵۰ سانتی‌متر',
        colorName: 'شفاف',
        colorHex: '#E2E8F0',
        optionGroupLabel: 'وزن رول و ضخامت',
        optionValue: '۱.۵ کیلوگرم · ۲۳ میکرون',
        price: 275000,
        stock: 20,
        image: stretchFilmSvg,
      },
      {
        id: 'sf-2500g',
        label: 'شفاف · رول ۲.۵ کیلوگرمی · عرض ۵۰ سانتی‌متر',
        colorName: 'شفاف',
        colorHex: '#E2E8F0',
        optionGroupLabel: 'وزن رول و ضخامت',
        optionValue: '۲.۵ کیلوگرم · ۲۳ میکرون',
        price: 440000,
        originalPrice: 490000,
        stock: 12,
        image: stretchFilmSvg,
      },
    ],
    specs: [
      { label: 'عرض رول', value: '۵۰ سانتی‌متر' },
      { label: 'ضخامت نمونه', value: '۲۳ میکرون شفاف' },
      { label: 'کاربرد', value: 'ضدآب‌کردن کارتن، بسته‌بندی پالت و تجمیع مرسولات' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
