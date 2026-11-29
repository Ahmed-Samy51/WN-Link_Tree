export const officialLogoUrl =
'https://drive.google.com/file/d/1qb0lhX9cxpfr8xAAO3IuIMRw9icaVFaJ/view?usp=drive_link';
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
    name: 'وادي النيل ستورز',
    englishName: 'Wady El Neel Stores',
    image: 'https://drive.google.com/file/d/1j79lRWTEn3FljHhtlHR38D523HMCSwtZ/view?usp=drive_link',
    facebook: 'https://www.facebook.com/wadyelNeel/',
    maps: 'https://maps.app.goo.gl/Bpk2ZCBqEEVfmaUa9',
    visual: 'store-visual--one',
    number: '01',
  },
  {
    name: 'وادي النيل',
    englishName: 'Wady El Neel',
    image: 'https://drive.google.com/file/d/1UO1ZGujgrP60yHUI8oW2qk7mjutgljeN/view?usp=drive_link',
    facebook: 'https://www.facebook.com/profile.php?id=100063530247271&sk=mentions',
    maps: 'https://maps.app.goo.gl/fFPZCZh2rhmSFKxU6',
    visual: 'store-visual--two',
    number: '02',
  },
  {
    name: 'قصر وادي النيل ستورز',
    englishName: 'Qasr Wady El Neel Stores',
    note: 'أقسام سجاد وأقمشة تنجيد وستائر ومراتب',
    image: 'https://drive.google.com/file/d/1Uq0CY3zwPDDOdfSljCcfBORtsKpNcm9F/view?usp=drive_link',
    facebook: 'https://www.facebook.com/profile.php?id=100064112229226',
    maps: 'https://maps.app.goo.gl/kC2YoenA1GFAe2cM9',
    visual: 'store-visual--three',
    number: '03',
  },
  {
    name: 'لؤلؤة وادي النيل ستورز',
    englishName: 'Loualoua Wady El Neel Stores',
    note: 'متخصص في الأحذية فقط',
    image: 'https://drive.google.com/file/d/1K4qCsbV-r_MkIYOWxyJ0eVXB5dX2liGf/view?usp=drive_link',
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
