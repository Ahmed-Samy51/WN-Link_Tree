export const officialLogoUrl =
  'https://scontent.fcai19-5.fna.fbcdn.net/v/t1.6435-9/106023060_549268415980169_3734159241900152672_n.jpg?stp=dst-jpg_tt6&cstp=mx960x466&ctp=s960x466&_nc_cat=110&_nc_map=urlgen_bucketless&_nc_sid=cc71e4&_nc_ohc=nOjIu5sJRasQ7kNvwEiJV71&_nc_oc=AdqY_XpnbMLm4-T2G3PVq20u4n3eAZZcXPp1BDWfiQe7uUpqzGHr1L0rEvaGxmDtfuY&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=VW61UZoh5y0aGQeQb7wkhQ&_nc_ss=7b3a8&oh=00_AQVk27LIvp84_xWAevPHZMtiqWDwXTLtskjTUKPVVD7YMw&oe=6B33C504';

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
    image: 'https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-6/273469372_474448990992304_3750846344130083586_n.jpg?stp=dst-jpg_tt6&cstp=mx677x678&ctp=s677x678&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=sX_W2_fE0oYQ7kNvwH5kewv&_nc_oc=Adq088vNrMvH043LCKrKksJSs77LgQMjNEcpMYjpSCIhMwHAMMmd1L_iMx4Rq7H6ZsE&_nc_zt=23&_nc_ht=scontent.fcai19-5.fna&_nc_gid=nUU7N_xaSH1IbJar0CG7WA&_nc_ss=7b3a8&oh=00_AQV3xTlIgj7FeWPexDH6pPvZyM2BJhnhT0GXhYNeTJh67g&oe=6B122660',
    facebook: 'https://www.facebook.com/wadyelNeel/',
    maps: 'https://maps.app.goo.gl/Bpk2ZCBqEEVfmaUa9',
    visual: 'store-visual--one',
    number: '01',
  },
  {
    name: 'وادي النيل',
    englishName: 'Wady El Neel',
    image: 'https://scontent.fcai19-5.fna.fbcdn.net/v/t39.30808-1/273499112_1588827871494881_4577058145548214625_n.jpg?stp=dst-jpg_tt6&cstp=mx678x678&ctp=s200x200&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=V_cD77l5tjcQ7kNvwHr6fiE&_nc_oc=Adqc4k8TS-TnRrTJxoR-Q54Kc0bsEIYwntIhaCLcwN8cYgWphr8hdaOO_Gz6uo70MzE&_nc_zt=24&_nc_ht=scontent.fcai19-5.fna&_nc_gid=1iXRMlxYg9CTuMZMr8b2mg&_nc_ss=7b3a8&oh=00_AQV1Dj2MKfkYhc7kxQLdy16YapSAlWsb3W-M3md3ZMR4kA&oe=6B122663',
    facebook: 'https://www.facebook.com/profile.php?id=100063530247271&sk=mentions',
    maps: 'https://maps.app.goo.gl/fFPZCZh2rhmSFKxU6',
    visual: 'store-visual--two',
    number: '02',
  },
  {
    name: 'قصر وادي النيل ستورز',
    englishName: 'Qasr Wady El Neel Stores',
    note: 'أقسام سجاد وأقمشة تنجيد وستائر ومراتب',
    image: 'https://www.facebook.com/photo/?fbid=1246758410785155&set=a.401376475323357&__tn__=%3C',
    facebook: 'https://www.facebook.com/profile.php?id=100064112229226',
    maps: 'https://maps.app.goo.gl/kC2YoenA1GFAe2cM9',
    visual: 'store-visual--three',
    number: '03',
  },
  {
    name: 'لؤلؤة وادي النيل ستورز',
    englishName: 'Loualoua Wady El Neel Stores',
    note: 'متخصص في الأحذية فقط',
    image: 'https://www.facebook.com/photo/?fbid=257096457987662&set=a.546869787467391',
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
