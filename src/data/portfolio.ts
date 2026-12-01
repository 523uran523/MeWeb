export type ProjectCategory = 'web' | 'bots' | 'apps' | 'engineering';

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: number;
  tags: string[];
  cover: string;
  gallery: ProjectImage[];
  link?: string;
  featured: boolean;
  description: string;
  details: string;
  highlights: string[];
}

export interface ServiceItem {
  num: string;
  id: string;
  title: string;
  description: string;
  stack: string[];
  typicalScope: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  detail: string;
}

export interface StackGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Юрий Юрьев',
  role: 'Инженер-программист',
  city: 'Владимир',
  format: 'Удалённо · самозанятый',
  availability: 'Открыт к проектам',
  telegramHandle: '@Uran523523',
  telegramUrl: 'https://t.me/Uran523523',
  email: 'psihologgg@mail.ru',
  phoneDisplay: '+7 (996) 443-75-52',
  phoneRaw: '+79964437552',
  githubUrl: 'https://github.com/523uran523',
  hhUrl: 'https://hh.ru/resume/ddf5a90dff096b59e70039ed1f5448564d4c44',
  engeeUrl:
    'https://engee.com/community/ru/catalogs/projects?meta-query=%7B%22state%22%3A%7B%22published%22%3A%7B%7D%7D%2C%22authors%22%3A%7B%22yurev%22%3A%7B%7D%7D%2C%22collaborators%22%3A%7B%22yurev%22%3A%7B%7D%7D%2C%22page%22%3A1%7D',
  leadHero:
    '7,5 лет в разработке: от ПЛИС и цифровой обработки сигналов в ООО «Ритм» до Telegram- и MAX-ботов, CRM, веб-приложений и десктопа. Беру задачу целиком — от идеи и прототипа до запуска.',
  aboutLead:
    'Я Юрий — инженер-программист из Владимира. С 2019 года работаю в ООО «Ритм»: проектирую алгоритмы цифровой обработки сигналов, пишу на Verilog под ПЛИС, занимаюсь нейросетями и обработкой изображений.',
  aboutSecondary:
    'Параллельно создаю цифровые продукты для бизнеса и команд: лендинги, Telegram- и MAX-ботов, CRM-системы, приложения для Windows и Android. Люблю задачи на стыке точной инженерии, понятного интерфейса и автоматизации.',
};

export const KEY_METRICS = [
  { value: '7,5+', label: 'лет коммерческой и инженерной разработки' },
  { value: '10', label: 'ключевых систем и кейсов в портфолио' },
  { value: '5', label: 'направлений: Web, боты, CRM, приложения, ЦОС' },
  { value: '100%', label: 'удалённо · оформление по самозанятости' },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: '2019 — сейчас',
    title: 'ООО «Ритм»',
    detail: 'Инженер-программист: алгоритмы ЦОС, ПЛИС, моделирование радиосистем и ML.',
  },
  {
    period: '2020',
    title: 'Бакалавр ВлГУ',
    detail: 'Направление «Информатика и вычислительная техника».',
  },
  {
    period: '2022',
    title: 'Магистр ВлГУ',
    detail: 'Направление «Прикладная информатика».',
  },
  {
    period: '2026',
    title: 'Собственные продукты и заказная разработка',
    detail: 'Кроссплатформенные приложения, боты для бизнеса, CRM и публикации на Engee.',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Языки',
    items: ['Python', 'C / C++', 'Julia', 'JavaScript / TypeScript', 'SQL', 'Verilog HDL', 'Go', 'Dart'],
  },
  {
    title: 'Инженерия и ML',
    items: ['ЦОС и SDR', 'ПЛИС (FPGA)', 'Engee', 'MATLAB / Simulink', 'TensorFlow', 'PyTorch', 'NumPy / Pandas'],
  },
  {
    title: 'Web и автоматизация',
    items: ['HTML5 / CSS3', 'React', 'REST API', 'Telegram Bot API', 'MAX', 'SQLite / MS SQL', 'CRM-интеграции'],
  },
  {
    title: 'Платформы и сети',
    items: ['Linux', 'Windows', 'Android', 'Flutter', 'sing-box / WireGuard', 'Git', 'Docker / nginx'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    id: 'bots',
    title: 'Telegram- и MAX-боты для бизнеса',
    description:
      'Боты приёма заявок, онлайн-оплаты, уведомления, админ-панели, интеграции с CRM и сценарии с AI.',
    stack: ['Python', 'Telegram Bot API', 'MAX', 'Webhooks'],
    typicalScope: 'от 5 дней',
  },
  {
    num: '02',
    id: 'web',
    title: 'Сайты, визитки и лендинги',
    description:
      'Современные одностраничники и корпоративные сайты с акцентом на скорость загрузки, мобильную эргономику и SEO-базу.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'SEO'],
    typicalScope: 'от 7 дней',
  },
  {
    num: '03',
    id: 'crm',
    title: 'Веб-приложения и CRM-системы',
    description:
      'Личные кабинеты, дашборды, воронки сделок, роли и права доступа, выгрузка отчётов и интеграции по REST API.',
    stack: ['Web', 'SQL', 'REST API', 'Аналитика'],
    typicalScope: 'от 2 недель',
  },
  {
    num: '04',
    id: 'apps',
    title: 'Приложения для Windows и Android',
    description:
      'Утилиты и клиентские приложения под задачу: работа с оборудованием, локальное хранение, сборка инсталляторов и APK.',
    stack: ['Flutter', 'C# / WPF', 'Python', 'Android'],
    typicalScope: 'от 10 дней',
  },
  {
    num: '05',
    id: 'engineering',
    title: 'Инженерное ПО, ЦОС и моделирование',
    description:
      'Алгоритмы цифровой обработки сигналов, генерация Verilog для ПЛИС, стенды SDR, модели на Engee/Julia и диагностика на ML.',
    stack: ['Engee', 'Julia', 'Verilog', 'PyTorch'],
    typicalScope: 'по ТЗ',
  },
  {
    num: '06',
    id: 'infra',
    title: 'Сетевая инфраструктура и аудит',
    description:
      'Защищённый удалённый доступ к собственным серверам (WireGuard/sing-box) в рамках законодательства РФ, аудит стека и обучение.',
    stack: ['Go', 'WireGuard', 'Linux', 'Консультации'],
    typicalScope: 'от 3 дней',
  },
];

export const CATEGORY_FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'web', label: 'Web' },
  { id: 'bots', label: 'Боты' },
  { id: 'apps', label: 'Приложения' },
  { id: 'engineering', label: 'Инженерия' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'meaxis',
    title: 'MeAxis',
    subtitle: 'Local-first планировщик и личные финансы',
    category: 'web',
    categoryLabel: 'Web',
    year: 2026,
    tags: ['Flutter', 'Dart', 'SQLite', 'Ed25519', 'Cross-platform'],
    cover: '/assets/projects/meaxis-focus.png',
    gallery: [
      { src: '/assets/projects/meaxis-focus.png', caption: 'Модуль Focus: задачи, привычки и рутины' },
      { src: '/assets/projects/meaxis-finance.png', caption: 'Модуль Finance: бюджеты, категории и отчёты' },
      { src: '/assets/projects/meaxis-masters.png', caption: 'Экраны планирования и Smart Actions' },
      { src: '/assets/projects/meaxis-reading.png', caption: 'Трекер чтения и заметок' },
      { src: '/assets/projects/meaxis-icon.png', caption: 'Айдентика и иконка приложения MeAxis' },
    ],
    featured: true,
    description:
      'Local-first система для задач, привычек и финансов с локальным шифрованием Ed25519, синхронизацией и аналитикой.',
    details:
      'Полноценное кроссплатформенное приложение (Windows, Android, iOS) с модулями Focus (задачи, цели, привычки, рутины) и Finance (бюджеты, категории, транзакции, отчёты). Реализовано шифрование данных Ed25519, Smart Reminders, Smart Goals, повторяющиеся задачи и модель подписки с 30-дневным пробным периодом.',
    highlights: [
      'Архитектура local-first с SQLite и криптографией Ed25519',
      'Единая кодовая база под Windows, Android и iOS на Flutter',
      'Два глубоких модуля: Focus-трекер и финансовая аналитика',
    ],
  },
  {
    id: 'engee',
    title: 'Инженерные проекты на Engee',
    subtitle: 'ЦОС, ПЛИС, SDR/USRP и модели на Julia',
    category: 'engineering',
    categoryLabel: 'Инженерия',
    year: 2026,
    tags: ['Engee', 'Julia', 'ЦОС', 'Verilog', 'SDR', 'ПЛИС'],
    cover: '/assets/projects/ritm-sdr-usrp-peredacha-i-priem-signalov-cherez-rch-trakt.jpg',
    gallery: [
      {
        src: '/assets/projects/ritm-sdr-usrp-peredacha-i-priem-signalov-cherez-rch-trakt.jpg',
        caption: 'РЧ-тракт SDR/USRP: передача и приём сигналов',
      },
      {
        src: '/assets/projects/nachalo-raboty-s-ritm-sdr-usrp.jpg',
        caption: 'Настройка стенда РИТМ SDR / USRP и визуализация спектра',
      },
      {
        src: '/assets/projects/nelineinost-radiochastotnogo-usilitelia.jpg',
        caption: 'Анализ нелинейности РЧ-усилителя (модели Amplifier IB)',
      },
      {
        src: '/assets/projects/vliianie-razriadnosti-atsp-na-priem-16-qam.jpg',
        caption: 'Влияние разрядности АЦП (2 и 4 бита) на созвездие 16-QAM',
      },
      {
        src: '/assets/projects/vybor-radiokanala-po-moshchnosti-signala.jpg',
        caption: 'Полифазный банк фильтров EngeeDSP.Channelizer',
      },
      {
        src: '/assets/projects/vozmozhnosti-generatsii-koda-verilog.jpg',
        caption: 'Генерация синтезируемого Verilog-кода для ПЛИС',
      },
    ],
    link: PROFILE.engeeUrl,
    featured: true,
    description:
      'Цикл опубликованных инженерных моделей: цифровые фильтры, РЧ-тракт, квантование АЦП, SDR/USRP и генерация Verilog для ПЛИС.',
    details:
      'Консолидированная серия проектов в сообществе Engee: подавление помех, анализ доплеровского сдвига и энергетики радиолинии, моделирование нелинейности РЧ-усилителя, оценка влияния разрядности Flash ADC на 16-QAM, разделение спектра полифазным банком фильтров и автоматическая генерация кода Verilog HDL для ПЛИС.',
    highlights: [
      'Реальные испытания на стендах SDR/USRP с захватом спектра',
      'Синтез и верификация Verilog HDL из высокоуровневых моделей',
      'Открытые публикации и модели в сообществе Engee',
    ],
  },
  {
    id: 'vpn-kz',
    title: 'Кроссплатформенная VPN-инфраструктура',
    subtitle: 'Windows, Android, iOS, macOS + серверная часть',
    category: 'apps',
    categoryLabel: 'Приложения',
    year: 2026,
    tags: ['Go', 'C# / WPF', 'Java', 'sing-box', 'WireGuard'],
    cover: '/assets/projects/vpn-windows-main.png',
    gallery: [
      { src: '/assets/projects/vpn-windows-main.png', caption: 'Десктоп-клиент Windows (C#/WPF): главный экран' },
      { src: '/assets/projects/vpn-windows-connection.png', caption: 'Статистика туннеля и выбор узлов на Windows' },
      { src: '/assets/projects/vpn-android-main.png', caption: 'Мобильный клиент Android: список конфигураций' },
      { src: '/assets/projects/vpn-android-connect.png', caption: 'Состояние активного туннеля на Android' },
    ],
    featured: true,
    description:
      'Защищённая сетевая инфраструктура на sing-box и WireGuard с нативными клиентами и системой автовыдачи конфигураций.',
    details:
      'Полный цикл сетевого решения для корпоративного удалённого доступа: серверная часть на sing-box (VLESS + Reality) и WireGuard Peer, система безопасного enrollment-подключения, нативные клиенты для Windows (C#/WPF), Android (Java + Go/JNI), iOS и macOS (Go bridge), автообновление APK и пайплайн сборок.',
    highlights: [
      'Единое сетевое ядро на Go с нативными интерфейсами под 4 ОС',
      'Автоматический enrollment и безопасная ротация конфигураций',
      'Встроенная телеметрия задержки и автообновление клиентов',
    ],
  },
  {
    id: 'telegram-max-boty',
    title: 'Telegram- и MAX-боты для бизнеса',
    subtitle: 'Заявки, оплаты, CRM и AI-сценарии',
    category: 'bots',
    categoryLabel: 'Боты',
    year: 2026,
    tags: ['Python', 'Telegram Bot API', 'MAX', 'CRM'],
    cover: '/assets/projects/telegram-bots.jpg',
    gallery: [{ src: '/assets/projects/telegram-bots.jpg', caption: 'Коммерческие боты под Telegram и MAX' }],
    featured: true,
    description:
      'Боты под ключ: автоматический приём заявок, приём оплат, уведомления менеджерам, админ-панель и синхронизация с CRM.',
    details:
      'Проектирую и запускаю коммерческих ботов в Telegram и мессенджере MAX: многошаговые воронки заявок, приём платежей, ролевые уведомления, встроенные админ-панели, AI-ассистенты по базе знаний компании и двусторонняя интеграция с CRM по REST API.',
    highlights: [
      'Быстрый запуск от прототипа до продакшена на VPS',
      'Поддержка вебхуков, очередей уведомлений и платёжных шлюзов',
      'Отказоустойчивая архитектура с логированием и бэкапами',
    ],
  },
  {
    id: 'crm-dlia-prodazh',
    title: 'CRM для отдела продаж',
    subtitle: 'Учёт клиентов, воронка сделок и отчётность',
    category: 'web',
    categoryLabel: 'Web',
    year: 2026,
    tags: ['Web', 'SQL', 'REST API', 'CRM'],
    cover: '/assets/projects/crm-analytics.jpg',
    gallery: [{ src: '/assets/projects/crm-analytics.jpg', caption: 'Аналитика воронки продаж и контроль сделок' }],
    featured: false,
    description:
      'Веб-система для небольшой команды: карточки клиентов, канбан сделок, задачи, разграничение прав и сводные отчёты.',
    details:
      'Лёгкая и быстрая CRM-система, разработанная без перегруза лишним функционалом коробочных решений: карточки контрагентов, этапы сделок, напоминания менеджерам, гибкие роли доступа, REST API и аналитические отчёты на SQL-базе.',
    highlights: [
      'Заточена под конкретный бизнес-процесс без лишних кликов',
      'Ролевая модель доступа и аудит действий менеджеров',
      'Быстрая фильтрация и экспорт отчётов',
    ],
  },
  {
    id: 'control-models',
    title: 'Моделирование технических систем',
    subtitle: 'Электроприводы, BMS и робототехника',
    category: 'engineering',
    categoryLabel: 'Инженерия',
    year: 2026,
    tags: ['Моделирование', 'BLDC', 'BMS', 'Робототехника'],
    cover: '/assets/projects/control-models.jpg',
    gallery: [{ src: '/assets/projects/control-models.jpg', caption: 'Математические модели приводов и манипуляторов' }],
    featured: false,
    description:
      'Динамические модели бесколлекторных приводов, систем балансировки батарей (BMS), манипуляторов из САПР и БПЛА.',
    details:
      'Разработка математических моделей физических и электромеханических объектов: шестишаговое управление BLDC-двигателем, модели насос-форсунок и гидравлики, BMS с балансировкой ячеек и защитами, кинематика руки робота из САПР и динамика полёта квадрокоптера.',
    highlights: [
      'Импорт геометрии узлов напрямую из САПР-моделей',
      'Тестирование алгоритмов управления до сборки железа',
    ],
  },
  {
    id: 'data-analysis',
    title: 'Анализ телеметрии и ML-диагностика',
    subtitle: 'Промышленные данные и предиктивное обслуживание',
    category: 'engineering',
    categoryLabel: 'Инженерия',
    year: 2026,
    tags: ['Python', 'ML', 'Телеметрия', 'PyTorch'],
    cover: '/assets/projects/data-analysis.jpg',
    gallery: [{ src: '/assets/projects/data-analysis.jpg', caption: 'Анализ временных рядов и акустическая диагностика' }],
    featured: false,
    description:
      'Разведочный анализ промышленной телеметрии, модели классификации неисправностей подшипников и автонастройка регуляторов.',
    details:
      'Обработка больших массивов измерений и временных рядов: очистка данных, выделение спектральных признаков, модели случайного леса и нейросети для акустической диагностики состояния подшипников, а также алгоритмы автоподбора коэффициентов регуляторов.',
    highlights: [
      'Работа с многоканальными массивами высокочастотной телеметрии',
      'Выявление дефектов на ранних стадиях по виброакустике',
    ],
  },
  {
    id: 'tecno-server',
    title: 'TecnoServer — сервер из смартфона',
    subtitle: 'Headless Linux-узел на базе мобильного устройства',
    category: 'apps',
    categoryLabel: 'Приложения',
    year: 2026,
    tags: ['Termux', 'SSH', 'nginx', 'ADB', 'PowerShell'],
    cover: '/assets/projects/tecno-server.jpg',
    gallery: [{ src: '/assets/projects/tecno-server.jpg', caption: 'Автономный микро-сервер на базе смартфона' }],
    featured: false,
    description:
      'Автономный headless-сервер на базе смартфона TECNO: OpenSSH, nginx, ADB по Wi-Fi/USB, scrcpy и one-click скрипты.',
    details:
      'Превращение смартфона TECNO Phantom V Flip в компактный энергоэффективный сервер: среда Termux с OpenSSH и nginx, автозапуск сервисов через Termux:Boot, удалённое управление по ADB/scrcpy и набор PowerShell-скриптов для мгновенного деплоя статики.',
    highlights: [
      'Автономное резервное питание от встроенного аккумулятора',
      'One-click PowerShell-автоматизация подключения и деплоя',
    ],
  },
  {
    id: 'windows-android-utils',
    title: 'Утилиты для Windows и Android',
    subtitle: 'Прикладное ПО и интеграция с оборудованием',
    category: 'apps',
    categoryLabel: 'Приложения',
    year: 2026,
    tags: ['Windows', 'Android', 'C#', 'Python'],
    cover: '/assets/projects/windows-utils.jpg',
    gallery: [{ src: '/assets/projects/windows-utils.jpg', caption: 'Инструменты автоматизации под Windows и Android' }],
    featured: false,
    description:
      'Компактные десктопные и мобильные программы: парсинг и конвертация данных, связь с приборами и автоматизация рутины.',
    details:
      'Создание прикладных утилит под конкретные рабочие места: обмен данными с измерительным оборудованием, пакетная обработка файлов и таблиц, внутренние клиенты с простым интерфейсом и передачей готовых сборок вместе с исходным кодом.',
    highlights: [
      'Быстрая доставка рабочего инструмента без лишних зависимостей',
      'Передача чистого исходного кода и инструкций по сборке',
    ],
  },
  {
    id: 'ai-skills',
    title: 'AI Skills — навыки для агентов',
    subtitle: 'Промпт-инжиниринг и автоматизация процессов',
    category: 'apps',
    categoryLabel: 'Приложения',
    year: 2026,
    tags: ['AI', 'Automation', 'Prompt Engineering', 'Markdown'],
    cover: '/assets/projects/ai-skills.jpg',
    gallery: [{ src: '/assets/projects/ai-skills.jpg', caption: 'Структурированные библиотеки навыков для AI-агентов' }],
    featured: false,
    description:
      'Библиотеки инструкций, скриптов и шаблонов для AI-агентов, стандартизирующие разработку, ревью кода и подготовку документов.',
    details:
      'Систематизированные пакеты правил и инструментов (skills) для LLM-агентов: строгие пайплайны проверки качества кода, генерации отчётной документации и автоматизации рутинных сценариев в команде разработки.',
    highlights: [
      'Предсказуемый и воспроизводимый результат работы AI-инструментов',
      'Интеграция с локальными скриптами и Git-пайплайнами',
    ],
  },
];
