export const officialLogoUrl =
'https://drive.google.com/thumbnail?id=1qb0lhX9cxpfr8xAAO3IuIMRw9icaVFaJ&sz=w1200';
export type Store = {
  name: string;
  englishName: string;
  note?: string;
  image: string;
  facebook: string;
  maps: string;
  visual: string;
  number: string;
};

export const stores: Store[] = [
  {
    name: 'الفرع الرئيسي: شركة وادي النيل',
    englishName: 'Wady El Neel',
    note:'شركة وادي النيل هي الفرع الرئيسي لمجموعة وادي الانيل التجارية  ومتوفر بها افسام متنوعة: متميزون بقسم الأقمشة الرجالية والملابس الرجالي والحريمي من أجود الخامات تشكيل متنوع من الأحذية والأدوات المنزلية ',
    image: 'https://drive.google.com/thumbnail?id=1UO1ZGujgrP60yHUI8oW2qk7mjutgljeN&sz=w1200',
    facebook: 'https://www.facebook.com/profile.php?id=100063530247271&sk=mentions',
    maps: 'https://maps.app.goo.gl/fFPZCZh2rhmSFKxU6',
    visual: 'store-visual--two',
    number: '02',
  },
  {

    name: 'وادي النيل ستورز',
    englishName: 'Wady El Neel Stores',
    note: 'أكبر سنتر تجاري متخصص بالمنيا متخصصون في الملابس الرجالي والحريمي والسجاد والمفروشات والأدوات المنزلية',
    image: 'https://drive.google.com/thumbnail?id=1j79lRWTEn3FljHhtlHR38D523HMCSwtZ&sz=w1200',
    facebook: 'https://www.facebook.com/wadyelNeel/',
    maps: 'https://maps.app.goo.gl/Bpk2ZCBqEEVfmaUa9',
    visual: 'store-visual--one',
    number: '01',
  },

  {
    name: 'قصر وادي النيل ستورز',
    englishName: 'Qasr Wady El Neel Stores',
    note: 'صرح كبير من السجاد وأقمشة تنجيد والستائر والمراتب',
    image: 'https://drive.google.com/thumbnail?id=1Uq0CY3zwPDDOdfSljCcfBORtsKpNcm9F&sz=w1200',
    facebook: 'https://www.facebook.com/profile.php?id=100064112229226',
    maps: 'https://maps.app.goo.gl/kC2YoenA1GFAe2cM9',
    visual: 'store-visual--three',
    number: '03',
  },
  {
    name: 'لؤلؤة وادي النيل ستورز',
    englishName: 'Loualoua Wady El Neel Stores',
    note: 'تشكيل كبير من أرقى خامات الأحذية ',
    image: 'https://drive.google.com/thumbnail?id=1K4qCsbV-r_MkIYOWxyJ0eVXB5dX2liGf&sz=w1200',
    facebook: 'https://www.facebook.com/LO2lo2twadyelneel',
    maps: 'https://maps.app.goo.gl/kC2YoenA1GFAe2cM9',
    visual: 'store-visual--four',
    number: '04',
  },
];

export type Category = {
  title: string;
  arabic: string;
  image: string;
  accent: string;
};

const imageRoot = '/manus-storage/async-images/';

export const categories: Category[] = [
  {
    title: "Women's & Men's Clothing",
    arabic: 'ملابس حريمي ورجالي',
    image: `${imageRoot}YUSJQ8VtWI5H8iQwm2ibw5/image-1.webp`,
    accent: '01',
  },
  {
    title: 'Shoes & Sneakers',
    arabic: 'أحذية وكوتشيات',
    image: `${imageRoot}YUSJQ8VtWI5H8iQwm2ibw5/image-2.webp`,
    accent: '02',
  },
  {
    title: 'Home & Kitchenware',
    arabic: 'أدوات منزلية ومطبخية',
    image: `${imageRoot}YUSJQ8VtWI5H8iQwm2ibw5/image-3.webp`,
    accent: '03',
  },
  {
    title: 'Carpets & Home Furnishings',
    arabic: 'سجاد ومفروشات',
    image: `${imageRoot}YUSJQ8VtWI5H8iQwm2ibw5/image-4.webp`,
    accent: '04',
  },
  {
    title: 'Melamine Products',
    arabic: 'منتجات ميلامين',
    image: `${imageRoot}YUSJQ8VtWI5H8iQwm2ibw5/image-5.webp`,
    accent: '05',
  },
  {
    title: "Men's Galabeya Fabrics",
    arabic: 'أقمشة جلابية رجالي',
    image: `${imageRoot}w2hMgrcYRDwoosYPAV7JBl/image-1.webp`,
    accent: '06',
  },
];
