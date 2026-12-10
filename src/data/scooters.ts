import { ScooterModel } from '../types/scooter';
import heroUzbRiderImg from '../assets/images/hero_uzb_scooter_rider_1796894455238.jpg';
import chontakSkuterImg from '../assets/images/uzb_chontak_skuter_1796894452890.jpg';
import huachiVeloskuterImg from '../assets/images/uzb_huachi_veloskuter_1796894454299.jpg';
import drongoM8Img from '../assets/images/uzb_drongo_m8_1796894455713.jpg';
import tank150Img from '../assets/images/uzb_tank_150_1796894455341.jpg';
import muraveyTrikeImg from '../assets/images/uzb_muravey_trike_1796894454848.jpg';

export const TELEGRAM_USERNAME = 'Avazbekxaqqulov';
export const TELEGRAM_BASE_URL = `https://t.me/${TELEGRAM_USERNAME}`;

export function formatPriceUzs(amount: number, lang: 'uz' | 'ru' | 'en'): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (lang === 'ru') return `${formatted} сум`;
  if (lang === 'en') return `${formatted} UZS`;
  return `${formatted} so'm`;
}

export function getTelegramOrderUrl(modelName?: string, priceText?: string): string {
  if (!modelName) {
    return TELEGRAM_BASE_URL;
  }
  const message = priceText
    ? `Assalomu alaykum! Men ${modelName} (${priceText}) skuterini sotib olmoqchiman.`
    : `Assalomu alaykum! Men ${modelName} skuteri haqida ma'lumot olmoqchiman.`;
  return `${TELEGRAM_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const HERO_RIDER_IMAGE = heroUzbRiderImg;

export const SCOOTER_MODELS: ScooterModel[] = [
  {
    id: 'chontak-mini-14',
    name: "Cho'ntak Skuter 14",
    category: 'pocket',
    priceUzs: 4200000,
    image: chontakSkuterImg,
    tagline: {
      uz: "O'zbekistonda eng ommabop ixcham 14-lik cho'ntak skuter",
      ru: 'Компактный популярный мини-скутер 14" с корзинкой и педалями',
      en: 'Compact 14-inch pocket e-scooter popular across Uzbekistan',
    },
    description: {
      uz: "Old savatchasi, pedallari, orqa yo'lovchi o'rindig'i va yorqin LED farasi bilan mahalla hamda shahar ichida juda qulay harakatlanish uchun.",
      ru: 'Передняя корзина, педали, заднее сиденье со спинкой и яркая LED-фара для удобных поездок по городу и махалле.',
      en: 'Features a front wire basket, backup pedals, cushioned passenger seat, and bright LED headlamp for everyday short trips.',
    },
    availability: {
      uz: 'Quva / Toshkentda bor',
      ru: 'В наличии (Кува / Ташкент)',
      en: 'In Stock (Quva / Tashkent)',
    },
    specs: {
      rangeKm: 45,
      topSpeedKmh: 38,
      motorWatts: 600,
      chargeHours: '5.0',
      weightKg: 42,
      battery: '48V 20Ah (4 ta)',
    },
    colors: [
      { id: 'matte-black', hex: '#1F2328', label: { uz: 'Mat qora', ru: 'Матовый чёрный', en: 'Matte Black' } },
      { id: 'silver-gray', hex: '#9CA3AF', label: { uz: 'Kumush kulrang', ru: 'Серебристый', en: 'Silver Gray' } },
    ],
  },
  {
    id: 'huachi-20-pro',
    name: 'Huachi 20" Veloskuter',
    category: 'veloscooter',
    priceUzs: 5400000,
    image: huachiVeloskuterImg,
    tagline: {
      uz: '20-lik keng balonli, qo‘sh amortizatorli mashhur Quva veloskuteri',
      ru: 'Хит рынка Кувы: велоскутер Huachi 20" с усиленными амортизаторами',
      en: 'Popular 20-inch veloscooter with dual rear shock absorbers',
    },
    description: {
      uz: "Raqamli spidometr, old savatcha, yumshoq ikki kishilik o'rindiq va 5 ta akkumulyator quvvati bilan uzoq masofaga chidamli model.",
      ru: 'Цифровой спидометр, вместительная корзина, мягкое сиденье для двоих и надёжная батарея на 5 аккумуляторов.',
      en: 'Equipped with an LCD speedometer, front basket, comfortable two-person seat, and a long-lasting 5-pack battery.',
    },
    availability: {
      uz: 'Sotuvda bor',
      ru: 'В наличии',
      en: 'In Stock',
    },
    specs: {
      rangeKm: 60,
      topSpeedKmh: 45,
      motorWatts: 800,
      chargeHours: '5.5',
      weightKg: 54,
      battery: '60V 20Ah (5 ta)',
    },
    colors: [
      { id: 'pearl-white', hex: '#F3F4F6', label: { uz: 'Oq marvarid', ru: 'Жемчужно-белый', en: 'Pearl White' } },
      { id: 'dark-slate', hex: '#27272A', label: { uz: 'To‘q kulrang', ru: 'Тёмно-серый', en: 'Dark Slate' } },
    ],
  },
  {
    id: 'drongo-m8-pro',
    name: 'Drongo M8 Elektro',
    category: 'veloscooter',
    priceUzs: 8600000,
    image: drongoM8Img,
    tagline: {
      uz: '6 ta akkumulyatorli keng o‘rindiqli zamonaviy shahar skuteri',
      ru: 'Современный городской электроскутер на 6 аккумуляторах',
      en: 'Modern 6-battery city electric scooter with wide floorboard',
    },
    description: {
      uz: "Kuchli 1500 Vt motor, old diskli tormoz, qo'sh LED projektor farasi va ikki kishiga mo'ljallangan keng o'rindig'i bilan ajralib turadi.",
      ru: 'Мощный мотор 1500 Вт, дисковый передний тормоз, двойная LED-оптика и просторное сиденье.',
      en: 'Built with a 1500W hub motor, front disc brake, dual projector LED headlights, and spacious two-rider seating.',
    },
    availability: {
      uz: 'Sotuvda bor',
      ru: 'В наличии',
      en: 'In Stock',
    },
    specs: {
      rangeKm: 85,
      topSpeedKmh: 65,
      motorWatts: 1500,
      chargeHours: '6.0',
      weightKg: 86,
      battery: '72V 22Ah (6 ta)',
    },
    colors: [
      { id: 'graphite-blue', hex: '#374151', label: { uz: 'Grafit ko‘k', ru: 'Графит синий', en: 'Graphite Blue' } },
      { id: 'obsidian', hex: '#18181B', label: { uz: 'Qora', ru: 'Чёрный', en: 'Black' } },
    ],
  },
  {
    id: 'tank-150-sport',
    name: 'Tank 150cc Sport',
    category: 'sport',
    priceUzs: 14800000,
    image: tank150Img,
    tagline: {
      uz: 'Himoya dugali va yo‘ltanlamas shinalarga ega kuchli 150 kub skuter',
      ru: 'Мощный бензиновый скутер Tank 150cc с защитными дугами',
      en: 'Rugged 150cc adventure-style scooter with crash protection bars',
    },
    description: {
      uz: "Shaharda ham, qishloq va notekis yo'llarda ham ishonchli yuradigan keng shinali, raqamli ekranli va himoya dugali ommabop model.",
      ru: 'Уверенный ход по асфальту и просёлочным дорогам благодаря протектору, цифровой панели и стальным дугам защиты.',
      en: 'Dual-sport tires, digital cockpit, and perimeter crash bars built to handle both city avenues and rough roads.',
    },
    availability: {
      uz: 'Sotuvda bor',
      ru: 'В наличии',
      en: 'In Stock',
    },
    specs: {
      rangeKm: 240,
      topSpeedKmh: 95,
      motorWatts: 7500,
      chargeHours: '3.5 L / 100 km',
      weightKg: 118,
      battery: '150cc · 6.5 L bak',
    },
    colors: [
      { id: 'slate-olive', hex: '#4B5563', label: { uz: 'Kulrang titan', ru: 'Серый титан', en: 'Slate Titanium' } },
      { id: 'matte-black', hex: '#141619', label: { uz: 'Mat qora', ru: 'Матовый чёрный', en: 'Matte Black' } },
    ],
  },
  {
    id: 'muravey-e-cargo',
    name: 'Muravey E-Cargo 3W',
    category: 'cargo',
    priceUzs: 16200000,
    image: muraveyTrikeImg,
    tagline: {
      uz: 'Quva bozorida eng talabgir 3 g‘ildirakli yuk va ro‘zg‘or elektroskuteri',
      ru: 'Надёжный 3-колёсный грузовой электроскутер Муравей для бизнеса и дома',
      en: 'Heavy-duty 3-wheel electric cargo scooter built for daily hauling',
    },
    description: {
      uz: "500 kg gacha yuk ko'taradigan mustahkam metall bort, orqa uzatma (zadniy xod), kuchli reduktor va qulay haydovchi o'rindig'iga ega.",
      ru: 'Прочный металлический кузов грузоподъёмностью до 500 кг, задний ход, пониженная передача и удобная посадка.',
      en: 'Steel folding cargo bed rated up to 500 kg, reverse gear, high-torque differential, and wide cushioned bench.',
    },
    availability: {
      uz: 'Optom va dona bor',
      ru: 'Оптом и в розницу',
      en: 'Wholesale & Retail',
    },
    specs: {
      rangeKm: 80,
      topSpeedKmh: 45,
      motorWatts: 1800,
      chargeHours: '7.0',
      weightKg: 195,
      battery: '60V 45Ah (5 ta)',
    },
    colors: [
      { id: 'metallic-blue', hex: '#1E3A8A', label: { uz: 'Ko‘k metallik', ru: 'Синий металлик', en: 'Metallic Blue' } },
      { id: 'forest-dark', hex: '#1F2937', label: { uz: 'To‘q qora', ru: 'Тёмно-серый', en: 'Dark Charcoal' } },
    ],
  },
];
