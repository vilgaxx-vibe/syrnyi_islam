import { Category, Product } from '../types';

export const IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAreHxuoP0ln63g5d7UinOWRgftsgI5G19UHBY1RCkk7T1ExD6ud24b2LiSJaWXm8ewcnTZXB4majqMM-j3dw5zMJ8pyVEqfBYhx50hNdmhx972CZRObRIv1ioL2HG_VXSb3SHnqygwyVSEivGWVFSvNKk6QSvJ5bXDDuErGlQIa2APBeY1LXGbrRsjd0IXi_DOaYJtNF5_JpUGt6KQEbnqbdtjjrlt8wiFtkArV65dTYSAgwrzoWUkZR0',
  horecaKitchen:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQ3ufRnd8qEq4b-wHRlWNSC-Yk4J9Or41Tudss60OgL6L4kGj75zxTwlXx0d6u6dzIYfrOhgcpJ-fwwSfMgJeZhpYMs8K3YLcVKBu6nqvF1xBhrl1d7Eq2z8yg16Zo_roT9ObHdIpsqFUZMHcdm8KWcFFz64Sld3CkdTfWcZGWuSSls1Iy5dzi6OwhfXCxr6cbxgSijqNXwRmX4yZCCX3rpTRfxkNzwRzDzW62LgPDt7nX4aYwyQ',
  cheese:
    'https://lh3.googleusercontent.com/aida/ALJJyrACxrmUb8BGmcBvF-RGEvIyxin1LKPKVVpz8DKVDZjU-_hXxmgOZI_PNtQeIr-HG_LEHriZmDh_AOa4EM1wj1FE-gC3znbwzX_lhH2zV1gddb8RbLtIAjUyaFVpydprzZbhQeglogGZhnSlQxxs-9_wY4bgCgw7QMaFoVjMQkJIyp_REjF8bh6kcAd62d7OeZOp2ja7n7f6uY8ZefhnlP0rG7rUEG6nqoP-bHkTvOb8AdzrNJMt_WjrQA',
  meat: 'https://lh3.googleusercontent.com/aida/ALJJyrD3Cyjk8BlCoBuK85vzf1wzW-FOSblixL9WmjuB_GKTwahEAeJsymISK7K8ldDhNqcxr0Yn8hQsi_UkwIyeeFygt4yHUqo9NgVOd6WaqJoOLed_tqaZFzl9LyvQ79uWymAfqUCUVTvSN-PC3D_KVSnic5wqzY46eN2Fs6hq_1yjASMr7pYMw43ZtSp24SpxKeJjgMjqQF6-RTidbBUGrf6gWo3McwQTLX8KSyBWwob0JFQNWxE-r3yl',
  grocery:
    'https://lh3.googleusercontent.com/aida/ALJJyrBfS_-oCr8_3drgwqqEnMjC7s1t9g6VDxKYGNUlNMBwhy0S-dS6KxA4wLkdWrLNjJ5T7AjokT7SBF5N8RkBVhU8LnIPlP7lgJbuviC3Vyz2ZdQcbxIWvjiTgpVczsD4-IXoE2cc4s1pe2jMQuLSQNMxBlIt_d40yfezXzm0sUfdfuKKnUoznnSAhhV9qiQgR2i8UlC5LEenIYFeCw12KYFDO_Wn2K_XzVz3Jm840e3apxSqInDKRL',
  frozen:
    'https://lh3.googleusercontent.com/aida/ALJJyrB8oVFhTsQD1NmPpSiT5U1CuNmh5cO4ghIgifig6g-CFgxogDtAnw-IF_MMrvpSsF4hfhR4JX4NaKMFYM-r7dwE9WUta8PRGrty1ICq_ZY-nNs1ayVBn_TrB9_BfjdbkZBIj8cCCFag1agRHqKqodpvPXhk_VdGcMTLsxOVUvNXmz-wNqhG0OVisWAHRW2qD2UfAfGIILL983EvQ1gb3KZYFDO_Wn2K_XzVz3Jm840e3apxSqInDKRL',
  produce:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdLELFLfkhWlZ5StH7SmOGgQSOoMISlIs11VyMMaW7JxSxkRn5P6Q4wvbXyoqB5SU9xVteAIRXh5H8UWy7hs7GIVCHylpU180xSZoMm3CjOfTU6rlynHrooo0w3oaJGCVGmceI5bz395TRX2DwocmMnCzN6JqTnPrTrzMlSQa_c4JjuR1NG61wWStRD5jR4veQubx5Rygocx6_kjdczYdZCihWUXYcUvSUSNhviNg26ktzceTV',
  household:
    'https://lh3.googleusercontent.com/aida/ALJJyrC5RR6j9QXZOaXhJUdyqgzQYrLyPfztOSV3EyX88lXCjxvXlN6kWBg_0l4GqGmuvxeB6j5oL94RjuHuuJec2KOuHEruKEBUfYOE4fIqj6cDZVh3CKemeumUqigE5g1DiJClNFiboKeuONZ1uiwnRsAO_UwXZRe5Y0AR-HdmoLdwVoiehoj0ZalPUsWfsC19n-DN1nfmieA7KU5WrRM0l78PfzYbO8mHC8JbrLJh5DeVw7-pbNq3',
};

export const CATEGORIES: Category[] = [
  { id: 'cheese', label: 'Сыры и молочная продукция', iconName: 'cheese' },
  { id: 'meat', label: 'Мясо, птица и колбасы', iconName: 'meat' },
  { id: 'grocery', label: 'Бакалея и крупы', iconName: 'grocery' },
  { id: 'frozen', label: 'Замороженные полуфабрикаты', iconName: 'frozen' },
  { id: 'produce', label: 'Овощи и фрукты', iconName: 'produce' },
  { id: 'household', label: 'Хозтовары', iconName: 'household' },
];

export const PRODUCTS: Product[] = [
  // Сыры и молочная продукция
  {
    id: 'cheese-1',
    category: 'cheese',
    name: 'Сыр Моцарелла для пиццы',
    cartName: 'Сыр Моцарелла для пиццы (1 кг)',
    pack: 'Фасовка: 1 кг',
    description: 'Отлично тянется и плавится, 45% жирности',
    retailPrice: 490,
    wholesalePrice: 455,
    image: IMAGES.cheese,
    imageAlt: 'Сыр Моцарелла для пиццы',
    whatsappText: 'Здравствуйте! Хочу заказать Сыр Моцарелла для пиццы (1 кг)',
  },
  {
    id: 'cheese-2',
    category: 'cheese',
    name: 'Сыр Чеддер ломтевой',
    cartName: 'Сыр Чеддер ломтевой (84 шт)',
    pack: 'Упаковка: 84 ломтика',
    description: 'Насыщенный сливочный вкус для бургеров и сэндвичей',
    retailPrice: 640,
    wholesalePrice: 590,
    image: IMAGES.cheese,
    imageAlt: 'Сыр Чеддер для бургеров',
    whatsappText: 'Здравствуйте! Хочу заказать Сыр Чеддер ломтевой',
  },
  {
    id: 'cheese-3',
    category: 'cheese',
    name: 'Масло сливочное 82.5%',
    cartName: 'Масло сливочное 82.5% (500 г)',
    pack: 'Фасовка: 500 г',
    description: 'Натуральные сливки без растительных жиров',
    retailPrice: 340,
    wholesalePrice: 315,
    image: IMAGES.cheese,
    imageAlt: 'Масло сливочное 82.5%',
    whatsappText: 'Здравствуйте! Хочу заказать Масло сливочное 82.5%',
  },
  {
    id: 'cheese-4',
    category: 'cheese',
    name: 'Творожный сыр для роллов и тортов',
    cartName: 'Творожный сыр (2 кг)',
    pack: 'Ведро: 2 кг',
    description: 'Плотная кремовая текстура для кондитерских и суши-баров',
    retailPrice: 1180,
    wholesalePrice: 1090,
    image: IMAGES.cheese,
    imageAlt: 'Сыр Творожный Cremette',
    whatsappText: 'Здравствуйте! Хочу заказать Творожный сыр (2 кг)',
  },

  // Мясо, птица и колбасы
  {
    id: 'meat-1',
    category: 'meat',
    name: 'Филе куриное охлажденное',
    cartName: 'Филе куриное охлажденное (1 кг)',
    pack: 'За 1 кг • Халал',
    description: 'Свежая поставка каждое утро, без воды',
    retailPrice: 330,
    wholesalePrice: 305,
    image: IMAGES.meat,
    imageAlt: 'Филе куриное охлажденное',
    whatsappText: 'Здравствуйте! Хочу заказать Филе куриное (1 кг)',
  },
  {
    id: 'meat-2',
    category: 'meat',
    name: 'Пепперони для пиццы',
    cartName: 'Пепперони для пиццы (1 кг)',
    pack: 'Батон: 1 кг • Халал',
    description: 'Классическая пряная говяжья салями',
    retailPrice: 720,
    wholesalePrice: 670,
    image: IMAGES.meat,
    imageAlt: 'Колбаса пепперони халал',
    whatsappText: 'Здравствуйте! Хочу заказать Пепперони для пиццы',
  },
  {
    id: 'meat-3',
    category: 'meat',
    name: 'Сосиски для хот-догов',
    cartName: 'Сосиски для хот-догов (1 кг)',
    pack: 'Упаковка: 1 кг • Халал',
    description: 'Сочные, не лопаются при жарке на гриле',
    retailPrice: 410,
    wholesalePrice: 375,
    image: IMAGES.meat,
    imageAlt: 'Сосиски молочные халал',
    whatsappText: 'Здравствуйте! Хочу заказать Сосиски для хот-догов',
  },

  // Бакалея и крупы
  {
    id: 'groc-1',
    category: 'grocery',
    name: 'Масло подсолнечное рафинированное',
    cartName: 'Масло подсолнечное (5 л)',
    pack: 'Канистра: 5 литров',
    description: 'Без запаха, не пенится при фритюре',
    retailPrice: 680,
    wholesalePrice: 635,
    image: IMAGES.grocery,
    imageAlt: 'Масло подсолнечное 5 л',
    whatsappText: 'Здравствуйте! Хочу заказать Масло подсолнечное 5 л',
  },
  {
    id: 'groc-2',
    category: 'grocery',
    name: 'Рис лазер отборный',
    cartName: 'Рис лазер отборный (5 кг)',
    pack: 'Мешок: 5 кг',
    description: 'Рассыпчатый, идеален для плова и гарниров',
    retailPrice: 850,
    wholesalePrice: 790,
    image: IMAGES.grocery,
    imageAlt: 'Рис Басмати отборный',
    whatsappText: 'Здравствуйте! Хочу заказать Рис лазер (5 кг)',
  },

  // Замороженные полуфабрикаты
  {
    id: 'froz-1',
    category: 'frozen',
    name: 'Картофель фри (соломка 9 мм)',
    cartName: 'Картофель фри (2.5 кг)',
    pack: 'Пакет: 2.5 кг',
    description: 'Хрустящая корочка, быстро жарится',
    retailPrice: 540,
    wholesalePrice: 495,
    image: IMAGES.frozen,
    imageAlt: 'Картофель фри 2.5 кг',
    whatsappText: 'Здравствуйте! Хочу заказать Картофель фри (2.5 кг)',
  },
  {
    id: 'froz-2',
    category: 'frozen',
    name: 'Пельмени домашние с говядиной',
    cartName: 'Пельмени домашние (1 кг)',
    pack: 'Упаковка: 1 кг • Халал',
    description: 'Тонкое тесто и сочный фарш без сои',
    retailPrice: 390,
    wholesalePrice: 350,
    image: IMAGES.frozen,
    imageAlt: 'Пельмени домашние с говядиной',
    whatsappText: 'Здравствуйте! Хочу заказать Пельмени домашние',
  },

  // Овощи и фрукты
  {
    id: 'prod-1',
    category: 'produce',
    name: 'Томаты розовые тепличные',
    cartName: 'Томаты розовые (1 кг)',
    pack: 'За 1 кг • Отборные',
    description: 'Сладкие и плотные, для салатов и бургеров',
    retailPrice: 145,
    wholesalePrice: 125,
    image: IMAGES.produce,
    imageAlt: 'Томаты свежие розовые',
    whatsappText: 'Здравствуйте! Хочу заказать Томаты розовые',
  },
  {
    id: 'prod-2',
    category: 'produce',
    name: 'Яблоки Голден и Гала',
    cartName: 'Яблоки Голден (1 кг)',
    pack: 'За 1 кг',
    description: 'Хрустящие и сочные, свежий урожай',
    retailPrice: 110,
    wholesalePrice: 95,
    image: IMAGES.produce,
    imageAlt: 'Яблоки отборные сладкие',
    whatsappText: 'Здравствуйте! Хочу заказать Яблоки Голден',
  },

  // Хозтовары
  {
    id: 'house-1',
    category: 'household',
    name: 'Гель для мытья посуды',
    cartName: 'Гель для посуды (5 л)',
    pack: 'Канистра: 5 литров',
    description: 'Густая пена, легко смывается водой',
    retailPrice: 360,
    wholesalePrice: 320,
    image: IMAGES.household,
    imageAlt: 'Средство для мытья посуды 5 л',
    whatsappText: 'Здравствуйте! Хочу заказать Гель для посуды (5 л)',
  },
  {
    id: 'house-2',
    category: 'household',
    name: 'Салфетки Z-сложения',
    cartName: 'Салфетки Z-сложения (12 пачек)',
    pack: 'Упаковка: 12 пачек',
    description: 'Для диспенсеров, кафе и дома, 2 слоя',
    retailPrice: 520,
    wholesalePrice: 470,
    image: IMAGES.household,
    imageAlt: 'Бумажные полотенца и салфетки',
    whatsappText: 'Здравствуйте! Хочу заказать Салфетки Z-сложения',
  },
];

export const HORECA_BUSINESS_TYPES = [
  { id: 'cafe', label: 'Кафе / Ресторан', value: 'Кафе / Ресторан' },
  { id: 'pizza', label: 'Пиццерия / Фастфуд', value: 'Пиццерия / Фастфуд' },
  { id: 'bakery', label: 'Пекарня / Кондитерская', value: 'Пекарня / Кондитерская' },
  { id: 'retail', label: 'Магазин / Розница', value: 'Магазин / Торговая точка' },
];

export const HORECA_CATEGORIES = [
  'Сыры и молочная продукция',
  'Мясо, птица и колбасы',
  'Бакалея, крупы и масло',
  'Замороженные полуфабрикаты',
  'Овощи и фрукты',
  'Хозтовары и расходники',
];

export const HORECA_FREQUENCIES = [
  'Ежедневно',
  '2–3 раза в неделю',
  '1 раз в неделю',
  'Разовая крупная закупка',
];

export const PAYMENT_METHODS = [
  'QR-оплата (ELQR / MBank)',
  'Наличные при получении',
  'Банковская карта',
  'Перевод по реквизитам',
];
