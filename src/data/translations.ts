import { Language } from '../types/scooter';

interface TranslationBundle {
  nav: {
    models: string;
    comparison: string;
    benefits: string;
    contact: string;
    buyCta: string;
  };
  controls: {
    themeDay: string;
    themeNight: string;
    themeLabel: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryBuy: string;
    secondaryBrowse: string;
    imageAlt: string;
    riderCaption: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  catalog: {
    heading: string;
    subheading: string;
    categories: {
      all: string;
      pocket: string;
      veloscooter: string;
      sport: string;
      cargo: string;
    };
    rangeUnit: string;
    speedUnit: string;
    chargeUnit: string;
    buyButton: string;
    detailsButton: string;
    consultTitle: string;
    consultDesc: string;
    consultCta: string;
  };
  comparison: {
    heading: string;
    subheading: string;
    colModel: string;
    colRange: string;
    colSpeed: string;
    colPower: string;
    colCharge: string;
    colPrice: string;
    colAction: string;
    orderShort: string;
  };
  benefits: {
    heading: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  modal: {
    close: string;
    colorLabel: string;
    rangeLabel: string;
    speedLabel: string;
    powerLabel: string;
    chargeLabel: string;
    weightLabel: string;
    batteryLabel: string;
    buyTelegram: string;
    telegramNote: string;
  };
  footer: {
    tagline: string;
    telegramLabel: string;
    buyNow: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  uz: {
    nav: {
      models: 'Modellar',
      comparison: 'Taqqoslash',
      benefits: 'Afzalliklar',
      contact: 'Aloqa',
      buyCta: 'Sotib olish',
    },
    controls: {
      themeDay: 'Kunduzgi',
      themeNight: 'Tungi',
      themeLabel: 'Rejim',
      langLabel: 'Til',
    },
    hero: {
      kicker: "Quva va O'zbekiston bo'ylab yetkazib berish · O'zbek so'mida narxlar",
      title: "O'zbekistondagi eng ommabop va cho'ntak skuterlar",
      subtitle:
        "Cho'ntak skuterlar, Huachi veloskuterlar, Drongo M8, Tank 150 va yuk tashuvchi Muravey modellari. Kerakli modelni tanlang va bir bosishda Telegram'da Avazbek bilan bog'laning.",
      primaryBuy: 'Sotib olish',
      secondaryBrowse: "Modellarni ko'rish",
      imageAlt: "O'zbekiston ko'chasida zamonaviy skuter minib ketayotgan haydovchi",
      riderCaption: 'Har kuni qulay harakat — jonli harakatlanayotgan skuter tasviri',
      highlights: [
        { label: "Cho'ntak skuterlar", value: "4 200 000 so'm dan" },
        { label: 'Vodiy va Respublika', value: 'Tezkor dostavka' },
        { label: 'Savdo shakli', value: 'Optom va dona' },
        { label: 'Tezkor aloqa', value: '@Avazbekxaqqulov' },
      ],
    },
    catalog: {
      heading: 'Skuterlar katalogi va narxlari',
      subheading:
        "O'zbekiston bozorida sinalgan cho'ntak skuterlar, veloskuterlar hamda yuk skuterlari narxlari O'zbek so'mida.",
      categories: {
        all: 'Barchasi',
        pocket: "Cho'ntak",
        veloscooter: 'Veloskuter',
        sport: 'Sport / Tank',
        cargo: 'Muravey (Yuk)',
      },
      rangeUnit: 'km',
      speedUnit: 'km/soat',
      chargeUnit: 'soat',
      buyButton: 'Sotib olish',
      detailsButton: 'Batafsil',
      consultTitle: 'Optom yoki dona buyurtma bermoqchimisiz?',
      consultDesc:
        "Quva va barcha viloyatlarga yetkazib beramiz. Qaysi model yoki akkumulyator kerakligini Telegram orqali Avazbekdan so'rang.",
      consultCta: "Telegram'da yozish",
    },
    comparison: {
      heading: 'Texnik ko‘rsatkichlarni taqqoslash',
      subheading: "Har bir skuterning yurish masofasi, tezligi, quvvati va so'mdagi narxini solishtiring.",
      colModel: 'Model',
      colRange: 'Masofa',
      colSpeed: 'Tezlik',
      colPower: 'Quvvat',
      colCharge: 'Sarf / Vaqt',
      colPrice: 'Narxi',
      colAction: 'Buyurtma',
      orderShort: 'Sotib olish',
    },
    benefits: {
      heading: 'Nima uchun bizdan xarid qilishadi?',
      items: [
        {
          title: 'Haqiqiy bozor narxlari',
          desc: "Quva ulgurji bozori narxlariga yaqin, shaffof O'zbek so'midagi aniq narxlar.",
        },
        {
          title: "Sinalgan va ehtiyot qismli modellar",
          desc: "Cho'ntak skuterlardan Muraveygacha barcha modellar uchun akkumulyator va ehtiyot qismlar topiladi.",
        },
        {
          title: 'Telegram orqali tezkor xarid',
          desc: "Tugmani bosishingiz bilan to'g'ridan-to'g'ri @Avazbekxaqqulov chatiga kirib kelishib olasiz.",
        },
      ],
    },
    modal: {
      close: 'Yopish',
      colorLabel: 'Rang tanlovi',
      rangeLabel: 'Bir quvvatda / bakda masofa',
      speedLabel: 'Maksimal tezlik',
      powerLabel: 'Motor quvvati',
      chargeLabel: 'Quvvatlanish / sarf',
      weightLabel: "Og'irligi",
      batteryLabel: 'Akkumulyator / Dvigatel',
      buyTelegram: 'Sotib olish — @Avazbekxaqqulov',
      telegramNote: "Tugmani bossangiz to'g'ridan-to'g'ri Telegram chatiga o'tasiz.",
    },
    footer: {
      tagline: "O'zbekiston bo'ylab cho'ntak skuterlar, veloskuterlar va yuk skuterlari savdosi.",
      telegramLabel: 'Telegram buyurtma',
      buyNow: 'Sotib olish',
      rights: '© 2026 AvazMoto. Barcha huquqlar himoyalangan.',
    },
  },
  ru: {
    nav: {
      models: 'Модели',
      comparison: 'Сравнение',
      benefits: 'Преимущества',
      contact: 'Контакты',
      buyCta: 'Купить',
    },
    controls: {
      themeDay: 'Дневной',
      themeNight: 'Ночной',
      themeLabel: 'Режим',
      langLabel: 'Язык',
    },
    hero: {
      kicker: 'Доставка из Кувы по всему Узбекистану · Цены в сумах',
      title: 'Популярные и компактные скутеры Узбекистана',
      subtitle:
        'Компактные мини-скутеры (чонтак), велоскутеры Huachi, Drongo M8, Tank 150 и грузовые Муравьи. Выберите модель и свяжитесь в Telegram с Авазбеком в один клик.',
      primaryBuy: 'Купить',
      secondaryBrowse: 'Смотреть модели',
      imageAlt: 'Водитель едет на современном электроскутере по проспекту в Узбекистане',
      riderCaption: 'Свобода движения каждый день — скутер в движении',
      highlights: [
        { label: 'Мини-скутеры от', value: '4 200 000 сум' },
        { label: 'Долина и регионы', value: 'Быстрая доставка' },
        { label: 'Формат продажи', value: 'Оптом и в розницу' },
        { label: 'Быстрый заказ', value: '@Avazbekxaqqulov' },
      ],
    },
    catalog: {
      heading: 'Каталог скутеров и цены',
      subheading:
        'Проверенные модели рынка Узбекистана и Кувы: мини-скутеры, велоскутеры и грузовые трициклы в сумах.',
      categories: {
        all: 'Все',
        pocket: 'Мини (Чонтак)',
        veloscooter: 'Велоскутер',
        sport: 'Спорт / Tank',
        cargo: 'Муравей (Груз)',
      },
      rangeUnit: 'км',
      speedUnit: 'км/ч',
      chargeUnit: 'ч',
      buyButton: 'Купить',
      detailsButton: 'Подробнее',
      consultTitle: 'Нужна покупка оптом или в розницу?',
      consultDesc:
        'Доставляем из Кувы по всем областям. Напишите Авазбеку в Telegram для подбора модели и батареи.',
      consultCta: 'Написать в Telegram',
    },
    comparison: {
      heading: 'Сравнение характеристик',
      subheading: 'Сопоставьте запас хода, скорость, мощность и цену в сумах.',
      colModel: 'Модель',
      colRange: 'Запас хода',
      colSpeed: 'Скорость',
      colPower: 'Мощность',
      colCharge: 'Заряд / Расход',
      colPrice: 'Цена',
      colAction: 'Заказ',
      orderShort: 'Купить',
    },
    benefits: {
      heading: 'Почему покупают у нас?',
      items: [
        {
          title: 'Честные цены рынка Кувы',
          desc: 'Прямая стоимость в узбекских сумах без лишних посредников.',
        },
        {
          title: 'Доступные запчасти и АКБ',
          desc: 'Для всех моделей от мини-скутеров до Муравья легко найти батареи и детали.',
        },
        {
          title: 'Моментальный заказ в Telegram',
          desc: 'Нажмите «Купить» и сразу перейдите в диалог с @Avazbekxaqqulov.',
        },
      ],
    },
    modal: {
      close: 'Закрыть',
      colorLabel: 'Выбор цвета',
      rangeLabel: 'Запас хода',
      speedLabel: 'Макс. скорость',
      powerLabel: 'Мощность',
      chargeLabel: 'Зарядка / расход',
      weightLabel: 'Вес',
      batteryLabel: 'Батарея / Двигатель',
      buyTelegram: 'Купить — @Avazbekxaqqulov',
      telegramNote: 'Кнопка сразу откроет диалог в Telegram с выбранным скутером.',
    },
    footer: {
      tagline: 'Продажа компактных скутеров, велоскутеров и грузовых трициклов по Узбекистану.',
      telegramLabel: 'Заказ в Telegram',
      buyNow: 'Купить',
      rights: '© 2026 AvazMoto. Все права защищены.',
    },
  },
  en: {
    nav: {
      models: 'Models',
      comparison: 'Compare',
      benefits: 'Benefits',
      contact: 'Contact',
      buyCta: 'Buy Now',
    },
    controls: {
      themeDay: 'Day',
      themeNight: 'Night',
      themeLabel: 'Mode',
      langLabel: 'Language',
    },
    hero: {
      kicker: 'Delivery from Quva across Uzbekistan · Prices in UZS',
      title: 'Popular compact & city scooters in Uzbekistan',
      subtitle:
        'Pocket mini-scooters, Huachi veloscooters, Drongo M8, Tank 150, and heavy-duty Muravey cargo trikes. Pick your scooter and tap Buy Now to message Avazbek directly on Telegram.',
      primaryBuy: 'Buy Now',
      secondaryBrowse: 'Explore Models',
      imageAlt: 'Rider cruising on a modern electric scooter along a sunlit avenue in Uzbekistan',
      riderCaption: 'Effortless daily mobility — live cruising scooter preview',
      highlights: [
        { label: 'Pocket scooters from', value: '4 200 000 UZS' },
        { label: 'Nationwide delivery', value: 'Fast dispatch' },
        { label: 'Order options', value: 'Wholesale & Retail' },
        { label: 'Direct Telegram', value: '@Avazbekxaqqulov' },
      ],
    },
    catalog: {
      heading: 'Scooter lineup & pricing',
      subheading:
        'Proven Uzbekistan and Quva market models including compact pocket scooters, veloscooters, and cargo trikes.',
      categories: {
        all: 'All',
        pocket: 'Pocket Mini',
        veloscooter: 'Veloscooter',
        sport: 'Sport / Tank',
        cargo: 'Muravey Cargo',
      },
      rangeUnit: 'km',
      speedUnit: 'km/h',
      chargeUnit: 'hrs',
      buyButton: 'Buy Now',
      detailsButton: 'Details',
      consultTitle: 'Ordering wholesale or retail?',
      consultDesc:
        'We deliver from Quva across all regions. Message Avazbek on Telegram for advice on models and battery packs.',
      consultCta: 'Message on Telegram',
    },
    comparison: {
      heading: 'Technical comparison',
      subheading: 'Compare riding range, top speed, motor power, and UZS price side by side.',
      colModel: 'Model',
      colRange: 'Range',
      colSpeed: 'Top Speed',
      colPower: 'Power',
      colCharge: 'Charge / Fuel',
      colPrice: 'Price',
      colAction: 'Order',
      orderShort: 'Buy Now',
    },
    benefits: {
      heading: 'Why buy with AvazMoto?',
      items: [
        {
          title: 'Direct Quva market pricing',
          desc: 'Transparent Uzbek soum pricing close to wholesale rates with zero hidden fees.',
        },
        {
          title: 'Parts & batteries available',
          desc: 'Replacement batteries and spare parts are widely available across Uzbekistan.',
        },
        {
          title: 'Instant Telegram checkout',
          desc: 'Skip long forms — tap Buy Now to open @Avazbekxaqqulov in Telegram immediately.',
        },
      ],
    },
    modal: {
      close: 'Close',
      colorLabel: 'Color finish',
      rangeLabel: 'Range per charge / tank',
      speedLabel: 'Top speed',
      powerLabel: 'Output power',
      chargeLabel: 'Charge / consumption',
      weightLabel: 'Curb weight',
      batteryLabel: 'Battery / Engine',
      buyTelegram: 'Buy Now — @Avazbekxaqqulov',
      telegramNote: 'Clicking opens Telegram directly with this scooter pre-filled.',
    },
    footer: {
      tagline: 'Compact pocket scooters, veloscooters, and cargo trikes across Uzbekistan.',
      telegramLabel: 'Telegram direct order',
      buyNow: 'Buy Now',
      rights: '© 2026 AvazMoto. All rights reserved.',
    },
  },
};
