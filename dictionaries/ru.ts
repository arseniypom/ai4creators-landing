import type { Dictionary } from "./types"

const dictionary = {
  cta: {
    pay_now: "Присоединиться",
  },
  dialog: {
    title: "Введите ваш email",
    email: "Email",
    submit: "Отправить",
    cancel: "Отмена",
    error: "Пожалуйста, попробуйте ещё раз",
  },
  success: {
    message: {
      purchase_flow:
        "Мы свяжемся с вами в течение 24 часов, чтобы отправить ссылку на оплату и доставить ваш заказ.",
    },
  },
  metadata: {
    title: "InstaGrow — умный помощник роста в Instagram",
    description:
      "Запишитесь в лист ожидания InstaGrow, чтобы получать стратегии роста в Instagram, сценарии Reels и плейбуки развития, адаптированные под ваш бренд.",
  },
  header: {
    brand: "InstaGrow",
    cta: "Ранний доступ",
    localeSwitcher: {
      label: "Сменить язык",
      shortNames: {
        en: "EN",
        ru: "RU",
      },
      localeNames: {
        en: "Английский",
        ru: "Русский",
      },
    },
  },
  hero: {
    eyebrow: "Ваш AI-ко-пилот для роста в Instagram",
    titlePrimary: "Развивайте свой Instagram",
    titleHighlight: "умнее с AI",
    description:
      "InstaGrow помогает создателям и SMM-специалистам повышать охваты, вовлеченность и развивать контент-стратегию — всё с помощью AI.",
    cta: "Получить ранний доступ",
  },
  howItWorks: {
    title: "Как это работает",
    description:
      "Получите глубокое маркетинговое исследование и генерируйте сценарии вирусных Reels в один клик",
    steps: [
      {
        title: "Маркетинговая стратегия",
        subtitle: "Наконец-то знаете, что публиковать — и почему это работает.",
        description:
          "Заполните короткий бриф; InstaGrow превращает его в стратегию, созданную под ваши цели.",
        preHighlights: "Вы получите:",
        highlights: [
          "Инсайты об аудитории — кто ваши подписчики и что ими движет.",
          "Позиционирование бренда — определите голос и выделяйтесь.",
          "Контент‑стратегия — форматы и идеи под вашу цель.",
          "Оптимизация профиля — превратите профиль в магнит.",
        ],
        icon: "sparkles",
      },
      {
        title: "Контент‑движок",
        subtitle: "Превратите инсайты в вирусные Reels — в один клик.",
        description:
          "Когда исследование готово, InstaGrow пишет контент, который звучит как вы и показывает результаты как у топ‑создателей.",
        preHighlights: "Вы получите:",
        highlights: [
          "Сценарии Reels — на основе вирусных паттернов в вашей нише.",
          "Мгновенная генерация — ваша идея превращается в Reels за секунды.",
          "Хуки, истории, CTA — готовы к съёмке и результатам.",
          "Быстрые правки — меняйте тон, длину или формат за секунды.",
        ],
        icon: "rocket",
      },
    ],
  },
  screenshots: {
    title: "Посмотрите InstaGrow в действии",
    description:
      "Подсмотрите стратегию — этот пример сделан для фитнес‑тренера 👇",
    items: [
      {
        title: "Создание проекта",
        description: "Настройте рабочее пространство для контента за секунды.",
        imageSrc: "/images/screenshots/create-a-project.png",
      },
      {
        title: "Бриф",
        description: "Ответьте на вопросы, чтобы заложить фундамент стратегии.",
        imageSrc: "/images/screenshots/brief.png",
      },
      {
        title: "Подробный отчёт и стратегия",
        description: "Глубокие инсайты и понятный план действий.",
        imageSrc: "/images/screenshots/content-strategy-v2-1.png",
      },
      {
        title: "Подробный отчёт и стратегия",
        description: "Аналитика аудитории, столпы и форматы под ваш бренд.",
        imageSrc: "/images/screenshots/content-strategy-v2-2.png",
      },
    ],
  },
  whatWeDo: {
    title: "Что InstaGrow сделает для вас?",
    steps: [
      {
        title: "Сформировать стратегию",
        description:
          "Мы превращаем ваши бизнес-цели, нишу и знания об аудитории в понятный план роста в Instagram, настроенный под ваш бренд.",
        imageAlt: "Диаграмма процесса создания стратегии",
      },
      {
        title:
          "Генерировать сценарии Reels и посты на тысячи просмотров в один клик",
        description:
          "InstaGrow мгновенно создает готовые сценарии, подписи и контент-планы, оптимизированные под охваты, вовлеченность и конверсии.",
      },
    ],
  },
  valueProp: {
    title: "Почему бы просто не использовать ChatGPT?",
    description: [
      "Потому что ChatGPT выдает текст — а не результат.",
      "Наша модель обучена на сотнях проверенных контент‑фреймворков — тех же стратегиях, что используются в топ‑курсах по маркетингу и плейбуках вирусных создателей.",
      "Поэтому не нужно гадать, писать сложные промпты и переписывать — просто работает.",
    ],
    columns: {
      instagrow: "InstaGrow",
      chatgpt: "ChatGPT",
    },
    features: [
      {
        label:
          "Обучена на реальных паттернах вирусного контента — знает, что действительно работает",
        instagrow: true,
        chatgpt: false,
      },
      {
        label:
          "Понимает вашу нишу, аудиторию и тон бренда",
        instagrow: true,
        chatgpt: false,
      },
      {
        label: "Строит полноценную контент‑воронку (а не случайные идеи)",
        instagrow: true,
        chatgpt: false,
      },
      {
        label:
          "Не нужен промпт‑инжиниринг — направляющий бриф делает всё за вас",
        instagrow: true,
        chatgpt: false,
      },
      {
        label: "Экономит часы ручной правки и переписываний",
        instagrow: true,
        chatgpt: false,
      },
    ],
  },
  faq: {
    title: "Часто задаваемые вопросы",
    description:
      "Всё, что нужно знать об InstaGrow перед тем, как попасть в лист ожидания.",
    items: [
      {
        question: "Does this work for my niche?",
        answer:
          "Yes — it works for any niche. InstaGrow adapts to your industry, audience, tone, and goals. From fitness coaches to marketing experts and travel creators — it learns your space first, then generates content that fits",
      },
      {
        question: "What types of content can I create with InstaGrow?",
        answer:
          "You can generate Reels scripts, posts, carousels ideas, and stories that follow top-performing formats — complete with hooks, storylines, and CTAs designed to get engagement or leads (your choice).",
      },
      {
        question: "How is this different from doing it manually?",
        answer:
          "Normally, you'd spend days researching, analyzing competitors, and planning posts. We automate all of that — and give you content that's already aligned with your niche and audience.",
      },
      {
        question: "Can I edit the scripts?",
        answer:
          "Of course. You can tweak tone, length, or focus in seconds — or ask the AI to adjust it for you. It's your creative voice, just faster.",
      },
      {
        question: "Will it really help me grow my Instagram?",
        answer:
          "Yes. Posting is only 30% of the game — the other 70% is strategy, story, and the right hooks that make your Reels blow up.",
      },
    ],
  },
  contact: {
    titleStart: "Помогите нам сделать InstaGrow лучше для ",
    titleEmphasis: "вас",
    titleEnd: "",
    description:
      "Расскажите, какую функцию, контент или инструмент вы хотите видеть в InstaGrow — и мы отправим вам небольшой подарок 💌",
    cta: "Связаться с нами",
  },
  waitlist: {
    title: "Попробуйте InstaGrow — $9 разово!",
    description:
      "Оплатите $9 сейчас — первые результаты по Reels за 24 часа + бонусы",
    stepsLine: [
      "1. Нажмите кнопку ниже и заполните форму",
      "2. Мы отправим ссылку на оплату и соберём все детали",
      "3. Вы получите личную IG‑стратегию, 10 вирусных сценариев и все бонусы!",
    ],
    bonusesToggle: {
      show: "Показать бонусы",
      hide: "Скрыть бонусы",
    },
    emailPlaceholder: "Введите email",
    cta: "Присоединиться к бета‑тесту",
    helper_text: "или оставьте email и узнайте о запуске первыми",
    rotatingWords: ["просмотры", "подписчики", "вовлеченность", "продажи"],
    bonuses: [
      "Подробный отчёт по профилю",
      "Контент‑стратегия",
      "10 сценариев вирусных Reels",
      "1 месяц полного доступа при запуске",
      "Мини‑гайд «Reels, которые конвертируют» (PDF)",
      "10 проверенных хуков от вирусных создателей",
      "Эксклюзивные трендовые аудио‑треки",
    ],
  },
  pricing: {
    title: "Тарифы",
    badgePopular: "Лучшее предложение",
    availableSoon: "Скоро доступно",
    ctaFirstCard: "Получить сейчас",
    moneybackNote: "Гарантия возврата денег",
    tiers: [
      {
        name: "Ранний доступ + бонусы 🎉",
        subtitle: "Ограниченное предложение",
        price: 9,
        period: "единовременный платеж",
        benefits: [
          "Подробный отчёт по профилю",
          "Контент‑стратегия",
          "10 сценариев вирусных Reels",
          "1 месяц полного доступа при запуске",
          "Мини‑гайд «Reels, которые конвертируют» (PDF)",
          "10 проверенных хуков от вирусных создателей",
          "Эксклюзивные трендовые аудио‑треки",
        ],
      },
      {
        name: "Персональный",
        subtitle: "Идеально для соло‑создателей и экспертов",
        price: 19,
        period: "в мес",
        label: "Скоро доступно",
        benefits: [
          "1 аккаунт",
          "1 глубокий маркетинговый отчёт",
          "10 сценариев Reels + 10 идей постов в месяц",
          "Еженедельные трендовые аудио",
        ],
      },
      {
        name: "Про",
        subtitle: "Подходит для SMM и небольших команд",
        price: 49,
        period: "в мес",
        label: "Скоро доступно",
        highlight: true,
        benefits: [
          "До 5 аккаунтов",
          "5 глубоких маркетинговых отчётов",
          "50 сценариев Reels в месяц (на всех клиентов)",
          "Еженедельные трендовые аудио",
          "Контент‑календарь на 30 дней",
          "Экспорт в Notion или клиентский PDF",
        ],
      },
    ],
  },
} satisfies Dictionary

export default dictionary
