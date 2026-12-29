export type CategoryId = 'cheese' | 'meat' | 'grocery' | 'frozen' | 'produce'

export interface Category {
  id: CategoryId
  label: string
  /** Короткое название для кнопок фильтра. */
  short: string
}

export interface Product {
  id: string
  category: CategoryId
  name: string
  cartName: string
  pack: string
  description: string
  retailPrice: number
  wholesalePrice: number
  /** Рисунок в public/products. Для фото положите файл туда же и впишите путь, например '/products/cheese-1.jpg'. */
  image: string
  imageAlt: string
  whatsappText: string
  /** Слова, по которым покупатель тоже может искать товар. На сайте не видны. */
  keywords: string
  /** true, если товар закончился: на сайте будет «Нет в наличии», заказать его нельзя. */
  outOfStock?: boolean
}

export const categories: Category[] = [
  {
    id: 'cheese',
    label: 'Молочные продукты',
    short: 'Молочные продукты',
  },
  {
    id: 'meat',
    label: 'Мясные продукты',
    short: 'Мясные продукты',
  },
  {
    id: 'grocery',
    label: 'Бакалея и крупы',
    short: 'Бакалея',
  },
  {
    id: 'frozen',
    label: 'Замороженные полуфабрикаты',
    short: 'Заморозка',
  },
  {
    id: 'produce',
    label: 'Овощи и фрукты',
    short: 'Овощи и фрукты',
  },
]

export const products: Product[] = [
  {
    id: 'cheese-1',
    category: 'cheese',
    name: 'Сыр Моцарелла для пиццы',
    cartName: 'Сыр Моцарелла для пиццы (1 кг)',
    pack: 'Фасовка: 1 кг',
    description: 'Отлично тянется и плавится, 45% жирности',
    retailPrice: 490,
    wholesalePrice: 455,
    image: '/products/cheese-1.svg',
    imageAlt: 'Сыр Моцарелла для пиццы',
    whatsappText: 'Здравствуйте! Хочу заказать Сыр Моцарелла для пиццы (1 кг)',
    keywords: 'сыр сыры молочное сүт cheese',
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
    image: '/products/cheese-2.svg',
    imageAlt: 'Сыр Чеддер для бургеров',
    whatsappText: 'Здравствуйте! Хочу заказать Сыр Чеддер ломтевой',
    keywords: 'сыр сыры молочное cheese',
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
    image: '/products/cheese-3.svg',
    imageAlt: 'Масло сливочное 82.5%',
    whatsappText: 'Здравствуйте! Хочу заказать Масло сливочное 82.5%',
    keywords: 'масло молочное май butter',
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
    image: '/products/cheese-4.svg',
    imageAlt: 'Сыр Творожный Cremette',
    whatsappText: 'Здравствуйте! Хочу заказать Творожный сыр (2 кг)',
    keywords: 'сыр сыры творог кремчиз быштак cheese',
  },
  {
    id: 'meat-1',
    category: 'meat',
    name: 'Филе куриное охлажденное',
    cartName: 'Филе куриное охлажденное (1 кг)',
    pack: 'За 1 кг • Халал',
    description: 'Свежая поставка каждое утро, без воды',
    retailPrice: 330,
    wholesalePrice: 305,
    image: '/products/meat-1.svg',
    imageAlt: 'Филе куриное охлажденное',
    whatsappText: 'Здравствуйте! Хочу заказать Филе куриное (1 кг)',
    keywords: 'курица мясо птица тоок эт chicken meat',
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
    image: '/products/meat-2.svg',
    imageAlt: 'Колбаса пепперони халал',
    whatsappText: 'Здравствуйте! Хочу заказать Пепперони для пиццы',
    keywords: 'колбаса мясо говядина эт sausage meat',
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
    image: '/products/meat-3.svg',
    imageAlt: 'Сосиски молочные халал',
    whatsappText: 'Здравствуйте! Хочу заказать Сосиски для хот-догов',
    keywords: 'колбаса сосиска мясо эт sausage meat',
  },
  {
    id: 'groc-1',
    category: 'grocery',
    name: 'Масло подсолнечное рафинированное',
    cartName: 'Масло подсолнечное (5 л)',
    pack: 'Канистра: 5 литров',
    description: 'Без запаха, не пенится при фритюре',
    retailPrice: 680,
    wholesalePrice: 635,
    image: '/products/groc-1.svg',
    imageAlt: 'Масло подсолнечное 5 л',
    whatsappText: 'Здравствуйте! Хочу заказать Масло подсолнечное 5 л',
    keywords: 'масло растительное фритюр май oil',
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
    image: '/products/groc-2.svg',
    imageAlt: 'Рис лазер',
    whatsappText: 'Здравствуйте! Хочу заказать Рис лазер (5 кг)',
    keywords: 'крупа плов күрүч rice',
  },
  {
    id: 'froz-1',
    category: 'frozen',
    name: 'Картофель фри (соломка 9 мм)',
    cartName: 'Картофель фри (2.5 кг)',
    pack: 'Пакет: 2.5 кг',
    description: 'Хрустящая корочка, быстро жарится',
    retailPrice: 540,
    wholesalePrice: 495,
    image: '/products/froz-1.svg',
    imageAlt: 'Картофель фри 2.5 кг',
    whatsappText: 'Здравствуйте! Хочу заказать Картофель фри (2.5 кг)',
    keywords: 'картошка картофель заморозка картошка potato fries',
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
    image: '/products/froz-2.svg',
    imageAlt: 'Пельмени домашние с говядиной',
    whatsappText: 'Здравствуйте! Хочу заказать Пельмени домашние',
    keywords: 'заморозка мясо говядина чүчпара эт meat dumplings',
  },
  {
    id: 'prod-1',
    category: 'produce',
    name: 'Томаты розовые тепличные',
    cartName: 'Томаты розовые (1 кг)',
    pack: 'За 1 кг • Отборные',
    description: 'Сладкие и плотные, для салатов и бургеров',
    retailPrice: 145,
    wholesalePrice: 125,
    image: '/products/prod-1.svg',
    imageAlt: 'Томаты свежие розовые',
    whatsappText: 'Здравствуйте! Хочу заказать Томаты розовые',
    keywords: 'помидоры овощи жашылча tomato vegetables',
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
    image: '/products/prod-2.svg',
    imageAlt: 'Яблоки отборные сладкие',
    whatsappText: 'Здравствуйте! Хочу заказать Яблоки Голден',
    keywords: 'фрукты яблоко алма мөмө fruit apple',
  },
]
