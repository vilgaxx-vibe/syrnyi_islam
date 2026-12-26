import { images } from './images'

export type CategoryId = 'cheese' | 'meat' | 'grocery' | 'frozen' | 'produce' | 'household'

export interface Category {
  id: CategoryId
  label: string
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
  image: string
  imageAlt: string
  whatsappText: string
}

export const categories: Category[] = [
  {
    id: 'cheese',
    label: 'Сыры и молочная продукция',
  },
  {
    id: 'meat',
    label: 'Мясо, птица и колбасы',
  },
  {
    id: 'grocery',
    label: 'Бакалея и крупы',
  },
  {
    id: 'frozen',
    label: 'Замороженные полуфабрикаты',
  },
  {
    id: 'produce',
    label: 'Овощи и фрукты',
  },
  {
    id: 'household',
    label: 'Хозтовары',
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
    image: images.cheese,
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
    image: images.cheese,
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
    image: images.cheese,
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
    image: images.cheese,
    imageAlt: 'Сыр Творожный Cremette',
    whatsappText: 'Здравствуйте! Хочу заказать Творожный сыр (2 кг)',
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
    image: images.meat,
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
    image: images.meat,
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
    image: images.meat,
    imageAlt: 'Сосиски молочные халал',
    whatsappText: 'Здравствуйте! Хочу заказать Сосиски для хот-догов',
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
    image: images.grocery,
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
    image: images.grocery,
    imageAlt: 'Рис лазер',
    whatsappText: 'Здравствуйте! Хочу заказать Рис лазер (5 кг)',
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
    image: images.frozen,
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
    image: images.frozen,
    imageAlt: 'Пельмени домашние с говядиной',
    whatsappText: 'Здравствуйте! Хочу заказать Пельмени домашние',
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
    image: images.produce,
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
    image: images.produce,
    imageAlt: 'Яблоки отборные сладкие',
    whatsappText: 'Здравствуйте! Хочу заказать Яблоки Голден',
  },
  {
    id: 'house-1',
    category: 'household',
    name: 'Гель для мытья посуды',
    cartName: 'Гель для посуды (5 л)',
    pack: 'Канистра: 5 литров',
    description: 'Густая пена, легко смывается водой',
    retailPrice: 360,
    wholesalePrice: 320,
    image: images.household,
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
    image: images.household,
    imageAlt: 'Бумажные полотенца и салфетки',
    whatsappText: 'Здравствуйте! Хочу заказать Салфетки Z-сложения',
  },
]
