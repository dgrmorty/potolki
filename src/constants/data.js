export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
  heroBg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80',
  logo: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80',
};

export const CEILING_TYPES = [
  {
    id: '1',
    title: 'Матовые',
    subtitle: 'Классическая элегантность',
    description: 'Идеально ровная поверхность без бликов. Создают уютную атмосферу, подходят для любого интерьера. Визуально напоминают идеально оштукатуренный потолок.',
    priceFrom: 25,
    priceUnit: 'BYN/м²',
    icon: 'layers-outline',
    features: ['Без бликов', 'Классический вид', 'Скрывают швы'],
    gradient: ['#2C3E50', '#4A6741'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  },
  {
    id: '2',
    title: 'Глянцевые',
    subtitle: 'Зеркальный блеск',
    description: 'Отражающая поверхность визуально увеличивает пространство. Идеальны для небольших помещений. Создают эффект глубины и дополнительного объёма.',
    priceFrom: 28,
    priceUnit: 'BYN/м²',
    icon: 'sparkles-outline',
    features: ['Зеркальный эффект', 'Увеличивают пространство', 'Яркий дизайн'],
    gradient: ['#1A1A2E', '#C9A84C'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    id: '3',
    title: 'Сатиновые',
    subtitle: 'Мягкое сияние',
    description: 'Нечто среднее между матовыми и глянцевыми. Мягко отражают свет, создавая перламутровый эффект. Элегантное решение для спален и гостиных.',
    priceFrom: 27,
    priceUnit: 'BYN/м²',
    icon: 'moon-outline',
    features: ['Перламутровый блеск', 'Мягкое отражение', 'Элегантность'],
    gradient: ['#2D1B69', '#5B2C6F'],
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80',
  },
  {
    id: '4',
    title: 'Тканевые',
    subtitle: 'Натуральная текстура',
    description: 'Бесшовные потолки из полиэстеровой ткани. Дышащий материал, устойчивый к перепадам температур. Подходят для неотапливаемых помещений.',
    priceFrom: 45,
    priceUnit: 'BYN/м²',
    icon: 'grid-outline',
    features: ['Бесшовные', 'Дышащий материал', 'Морозоустойчивые'],
    gradient: ['#1B4332', '#2D6A4F'],
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  },
  {
    id: '5',
    title: 'С фотопечатью',
    subtitle: 'Уникальный дизайн',
    description: 'Любое изображение на вашем потолке — небо, цветы, абстракция. Высококачественная UV-печать с разрешением до 1440 dpi.',
    priceFrom: 55,
    priceUnit: 'BYN/м²',
    icon: 'image-outline',
    features: ['Любой рисунок', 'UV-печать', 'Высокое разрешение'],
    gradient: ['#4A1942', '#7B2D8E'],
    image: 'https://images.unsplash.com/photo-1617104678098-de229db51175?w=600&q=80',
  },
  {
    id: '6',
    title: 'Многоуровневые',
    subtitle: 'Архитектурный шедевр',
    description: 'Сложные конструкции из нескольких уровней с подсветкой. Зонирование пространства, встроенное освещение, дизайнерские решения.',
    priceFrom: 80,
    priceUnit: 'BYN/м²',
    icon: 'copy-outline',
    features: ['Зонирование', 'LED-подсветка', 'Индивидуальный проект'],
    gradient: ['#0D3B66', '#1A759F'],
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80',
  },
];

export const SERVICES = [
  { id: '1', icon: 'calculator-outline', title: 'Бесплатный замер', description: 'Приедем в удобное время' },
  { id: '2', icon: 'construct-outline', title: 'Монтаж за 1 день', description: 'Быстрая установка' },
  { id: '3', icon: 'shield-checkmark-outline', title: 'Гарантия 15 лет', description: 'Надёжность и качество' },
  { id: '4', icon: 'card-outline', title: 'Рассрочка 0%', description: 'Удобная оплата' },
];

export const PORTFOLIO = [
  {
    id: '1',
    title: 'Гостиная в стиле минимализм',
    type: 'Глянцевый',
    area: '22 м²',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500&q=80',
  },
  {
    id: '2',
    title: 'Спальня с подсветкой',
    type: 'Сатиновый',
    area: '18 м²',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500&q=80',
  },
  {
    id: '3',
    title: 'Детская комната',
    type: 'С фотопечатью',
    area: '15 м²',
    image: 'https://images.unsplash.com/photo-1617104678098-de229db51175?w=500&q=80',
  },
  {
    id: '4',
    title: 'Кухня-студия',
    type: 'Двухуровневый',
    area: '28 м²',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
  },
  {
    id: '5',
    title: 'Современный офис',
    type: 'Матовый',
    area: '45 м²',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80',
  },
  {
    id: '6',
    title: 'Ванная комната',
    type: 'Глянцевый',
    area: '8 м²',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80',
  },
];

export const ADVANTAGES = [
  { id: '1', icon: 'time-outline', title: 'Монтаж от 2 часов', desc: 'Без пыли и мусора' },
  { id: '2', icon: 'water-outline', title: 'Защита от затопления', desc: 'Выдерживает 100 л/м²' },
  { id: '3', icon: 'leaf-outline', title: 'Экологичность', desc: 'Сертифицированные материалы' },
  { id: '4', icon: 'color-palette-outline', title: '200+ цветов', desc: 'Любой оттенок на выбор' },
  { id: '5', icon: 'flash-outline', title: 'Любое освещение', desc: 'Споты, люстры, LED' },
  { id: '6', icon: 'thumbs-up-outline', title: '2000+ клиентов', desc: 'Довольны результатом' },
];

export const REVIEWS = [
  { id: '1', name: 'Алексей К.', rating: 5, text: 'Заказывали натяжной потолок в гостиную. Ребята приехали вовремя, сделали всё за 3 часа. Качество отличное!', date: '15.02.2026' },
  { id: '2', name: 'Ирина М.', rating: 5, text: 'Уже второй раз обращаемся. Делали спальню и детскую. Очень довольны результатом, рекомендуем!', date: '28.01.2026' },
  { id: '3', name: 'Дмитрий В.', rating: 5, text: 'Многоуровневый потолок с подсветкой — просто космос! Все гости в восторге. Спасибо команде!', date: '10.01.2026' },
];

export const ROOM_TYPES = [
  { id: 'living', label: 'Гостиная', icon: 'home-outline' },
  { id: 'bedroom', label: 'Спальня', icon: 'bed-outline' },
  { id: 'kitchen', label: 'Кухня', icon: 'restaurant-outline' },
  { id: 'bathroom', label: 'Ванная', icon: 'water-outline' },
  { id: 'hallway', label: 'Прихожая', icon: 'enter-outline' },
  { id: 'office', label: 'Офис', icon: 'briefcase-outline' },
  { id: 'child', label: 'Детская', icon: 'happy-outline' },
  { id: 'other', label: 'Другое', icon: 'ellipsis-horizontal-outline' },
];
