import type { Locale } from "../config/locales.ts";
import { azPeriod } from "./az.ts";
import { procurementYears, type CategoryId, type MetricId, type ProjectId, type SegmentId } from "./shared.ts";

type Entry = readonly [title: string, description: string];
type Story = { eyebrow: string; title: string; text: string };
type ProjectCopy = { title: string; description: string };
type Four<T> = readonly [T, T, T, T];

export type HomeCopy = {
  /** Accessible name of a slide indicator; `{current}` and `{total}` are replaced. */
  slideLabel: string;
  /** VideoHero headline. PLACEHOLDER until the client sends its slogan (brief Q19 lists one, but not its text). */
  heroTitle: string;
  /** VideoHero lead paragraph under the headline. */
  tagline: string;
  scrollDown: string;
  /** Accessible names of the hero video toggle. */
  videoPause: string;
  videoPlay: string;
  heroAction: string;
  direction: Story & { action: string };
  statistics: { title: string; items: Record<MetricId, string>; note: string };
  values: { title: string; items: Four<Entry> };
  segments: { title: string; text: string; action: string; items: Record<SegmentId, Story> };
  projects: {
    title: string;
    text: string;
    examples: Record<ProjectId, ProjectCopy>;
    previous: string;
    next: string;
    action: string;
  };
  categories: { title: string; action: string; items: Record<CategoryId, string> };
  culture: { title: string; text: string; action: string };
  team: { title: string; action: string };
  contact: { title: string; text: string; whatsapp: string; phoneLabel: string };
  whatsappMessage: (pageUrl: string) => string;
};

export const homeCopy = {
  az: {
    slideLabel: "Şəkil {current} / {total}",
    heroTitle: "Məkanınızı birlikdə təchiz edək",
    tagline: "Ofis, təhsil, tibb və laboratoriya məkanları üçün mebel, inventar və avadanlıq təqdim edirik. Dövlət qurumları, təşkilatlar və fərdi müştərilərlə işləyir, məhsul seçimindən çatdırılma və quraşdırmaya qədər bütün mərhələləri öz üzərimizə götürürük.",
    scrollDown: "Növbəti bölməyə keçin",
    videoPause: "Videonu dayandırın",
    videoPlay: "Videonu oynadın",
    heroAction: "Haqqımızda daha ətraflı",
    direction: {
      eyebrow: "Əsas fəaliyyət istiqamətimiz",
      title: "Mebel, inventar və avadanlıqların təchizatı",
      text: "Dövlət satınalmalarında iştirak edir, mebel, inventar və avadanlıqların təchizatını, çatdırılmasını və quraşdırılmasını həyata keçiririk.",
      action: "Xidmətlər haqqında",
    },
    statistics: {
      title: "Rəqəmlərlə MEZ Group",
      items: {
        founded: "Təsis ili",
        contracts: "Dövlət satınalma müqaviləsi",
        clients: "Sifarişçi dövlət qurumu",
        directions: "Təchizat istiqaməti",
      },
      note: `Satınalma göstəriciləri şirkətin ${azPeriod} illər üzrə müqavilələrinə əsaslanır.`,
    },
    values: {
      title: "Uğurumuzun əsasını təşkil edən dəyərlər",
      items: [
        ["Tələblərə uyğunluq", "Malları satınalma şərtlərinə, texniki spesifikasiyalara və sifarişçinin tələblərinə uyğun təmin edirik."],
        ["Öhdəliklərə sadiqlik", "Müqavilə öhdəliklərinin icrasına — malların vaxtında çatdırılmasına və tələb olunduqda quraşdırılmasına xüsusi diqqət yetiririk."],
        ["Geniş çeşid", "Ofis, tibb, təhsil və laboratoriya mebelindən jalüz və bərk inventara qədər."],
        ["Bakıda anbar bazası", "Bakıdakı anbar sahəmiz malların saxlanılmasını, komplektləşdirilməsini və sifarişçilərə vaxtında çatdırılmasını təmin etməyə imkan verir."],
      ],
    },
    segments: {
      title: "Hər məkan üçün doğru həll",
      text: "Dövlət qurumları, təşkilatlar və fərdi müştərilərlə işləyirik.",
      action: "Ətraflı",
      items: {
        b2g: {
          eyebrow: "Dövlət qurumları və tenderlər",
          title: "Dövlət satınalmaları üzrə təchizat",
          text: "Nazirliklər, xəstəxanalar, universitetlər, icra hakimiyyətləri və digər dövlət qurumları üçün mebel, inventar və avadanlıq. Təklifi satınalmanın texniki tələblərinə uyğun hazırlayırıq.",
        },
        b2b: {
          eyebrow: "Biznes və korporativ müştərilər",
          title: "Ofis və inzibati binalar üçün",
          text: "İş yerləri, rəhbər kabinetləri və iclas otaqları üçün mebel, kreslo və avadanlıq — çatdırılma və quraşdırma ilə.",
        },
        b2c: {
          eyebrow: "Fərdi müştərilər",
          title: "Ev və ev ofisi üçün",
          text: "Ev üçün iş masası, kreslo və mebel seçməyə kömək edirik.",
        },
      },
    },
    projects: {
      title: "Seçilmiş layihələr",
      text: `${azPeriod} illərdə nazirliklər və dövlət qurumları, elm, təhsil və səhiyyə müəssisələri ilə əməkdaşlıq.`,
      examples: {
        justice: {
          title: "Azərbaycan Respublikası Ədliyyə Nazirliyi",
          description: "Azərbaycan Respublikasının Ədliyyə Nazirliyi ədliyyə sahəsində dövlət siyasətini həyata keçirən mərkəzi icra hakimiyyəti orqanıdır. Nazirliyin fəaliyyət istiqamətlərinə notariat işinin təşkili, vətəndaşlıq vəziyyəti aktlarının dövlət qeydiyyatı, məhkəmə qərarlarının icrası, habelə penitensiar və probasiya xidmətlərinin təşkili daxildir.",
        },
        accounts: {
          title: "Azərbaycan Respublikası Hesablama Palatası",
          description: "Azərbaycan Respublikasının Hesablama Palatası dövlət maliyyəsinə kənar nəzarəti həyata keçirən ali audit orqanıdır. Palata dövlət vəsaitlərinin istifadəsini audit edir, dövlət büdcəsinin layihəsi və icrası barədə rəylər hazırlayaraq onları Milli Məclisə təqdim edir.",
        },
        transport: {
          title: "Azərbaycan Respublikası Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi",
          description: "Azərbaycan Respublikasının Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi nəqliyyat, rabitə, elektron hökumət və yüksək texnologiyalar sahələrində dövlət siyasətini həyata keçirir. Nazirliyin fəaliyyət dairəsinə dəniz nəqliyyatı və mülki aviasiya, telekommunikasiya və poçt xidmətləri, eləcə də rəqəmsallaşma və innovasiyaların tətbiqi daxildir.",
        },
        defense: {
          title: "Azərbaycan Respublikası Müdafiə Sənayesi Nazirliyi",
          description: "Azərbaycan Respublikasının Müdafiə Sənayesi Nazirliyi müdafiə sənayesi sahəsində dövlət siyasətini həyata keçirən mərkəzi icra hakimiyyəti orqanıdır. Nazirlik tabeliyindəki müəssisələrin fəaliyyətini əlaqələndirir, sahə üzrə elmi-tədqiqat işlərinin təşkilində və istehsal potensialının inkişafında iştirak edir.",
        },
        energy: {
          title: "Azərbaycan Respublikası Energetika Nazirliyi",
          description: "Azərbaycan Respublikasının Energetika Nazirliyi yanacaq və energetika sahəsində dövlət siyasətini həyata keçirir və sahənin tənzimlənməsində iştirak edir. Fəaliyyətinin əsas istiqamətləri enerji resurslarından səmərəli istifadə, enerji təhlükəsizliyinin təmin olunması və bərpa olunan enerji mənbələrinin inkişafıdır.",
        },
        diaspora: {
          title: "Azərbaycan Respublikası Diasporla İş üzrə Dövlət Komitəsi",
          description: "Azərbaycan Respublikasının Diasporla İş üzrə Dövlət Komitəsi xaricdə yaşayan azərbaycanlılarla əlaqələr sahəsində dövlət siyasətini həyata keçirir. Komitə diaspor təşkilatları ilə əməkdaşlıq edir, Azərbaycanla əlaqələrin möhkəmləndirilməsinə, ana dilinin və mədəni irsin qorunmasına yönələn təşəbbüsləri dəstəkləyir.",
        },
        medicine: {
          title: "Azərbaycan Tibb Universiteti",
          description: "Azərbaycan Tibb Universiteti tibb, stomatologiya, əczaçılıq və ictimai səhiyyə üzrə mütəxəssislər hazırlayan ali təhsil və elmi-tədqiqat müəssisəsidir. Universitetdə tədris elmi araşdırmalarla əlaqələndirilir, tədris klinikaları isə tələbələrin və rezidentlərin praktiki hazırlığı üçün baza rolunu oynayır.",
        },
        sciences: {
          title: "Azərbaycan Milli Elmlər Akademiyasının elmi-tədqiqat institutları",
          description: "Azərbaycan Milli Elmlər Akademiyasının elmi-tədqiqat institutları müxtəlif elmi istiqamətlər üzrə ixtisaslaşmış müəssisələrdir. Humanitar və ictimai elmlər üzrə fəaliyyət göstərən institutlar Azərbaycan tarixini, dilini, ədəbiyyatını və mədəni irsini araşdırır, həmçinin arxeologiya, fəlsəfə və sosiologiya sahələrində tədqiqatlar aparır.",
        },
        administration: {
          title: "Prezident yanında Dövlət İdarəçilik Akademiyası",
          description: "Azərbaycan Respublikasının Prezidenti yanında Dövlət İdarəçilik Akademiyası dövlət idarəçiliyi sahəsi üçün mütəxəssislər hazırlayan ali təhsil və tədqiqat müəssisəsidir. Akademiya bakalavriat, magistratura və doktorantura səviyyələrində təhsil verir, dövlət qulluqçularının ixtisasartırmasını təşkil edir və dövlət idarəçiliyi üzrə elmi araşdırmalar aparır.",
        },
        appeal: {
          title: "Bakı Apellyasiya Məhkəməsi",
          description: "Bakı Apellyasiya Məhkəməsi ərazi yurisdiksiyasına aid olan birinci instansiya məhkəmələrinin məhkəmə aktlarına apellyasiya qaydasında baxan məhkəmə orqanıdır. Məhkəmə mülki, kommersiya, inzibati və cinayət işləri üzrə verilən apellyasiya şikayətlərinə və protestlərinə baxır.",
        },
      },
      previous: "Əvvəlki nümunə",
      next: "Növbəti nümunə",
      action: "Bütün layihələr",
    },
    categories: {
      title: "Məhsul çeşidləri",
      action: "Kateqoriyaya baxın",
      items: {
        officeFurniture: "Ofis mebelləri və işçi masaları",
        seating: "Kreslo və oturacaqlar",
        cabinets: "Sənəd və metal dolablar",
        medical: "Tibbi mebel və inventar",
        classroom: "Sinif mebeli və inventar",
        laboratory: "Laboratoriya mebeli",
        blinds: "Jalüz və digər inventar",
        equipment: "Müxtəlif avadanlıq və bərk inventar",
      },
    },
    culture: {
      title: "Dəyərlərimizin ifadəsi",
      text: "Bizim üçün məhsulun keyfiyyəti və müştərilərlə uzunmüddətli münasibətlər önəmlidir. Necə işlədiyimizi mədəniyyət səhifəsində ətraflı izah edirik.",
      action: "MEZ Group Mədəniyyəti",
    },
    team: {
      title: "Komandamızla tanış olun",
      action: "Komandamız",
    },
    contact: {
      title: "Sifarişinizi müzakirə edək",
      text: "Satınalma, məhsul seçimi, çatdırılma və quraşdırma üzrə suallarınızı cavablandırırıq.",
      whatsapp: "WhatsApp-da yazın",
      phoneLabel: "Tel:",
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının ana səhifəsindən yazıram (${pageUrl}). Məhsullarınız haqqında məlumat almaq istərdim.`,
  },
  ru: {
    slideLabel: "Изображение {current} из {total}",
    heroTitle: "Обустроим ваше пространство вместе",
    tagline: "Поставляем мебель, инвентарь и оборудование для офисных, учебных, медицинских и лабораторных помещений. Работаем с государственными учреждениями, организациями и частными клиентами. Берём на себя все этапы от подбора продукции до доставки и монтажа.",
    scrollDown: "Перейти к следующему разделу",
    videoPause: "Остановить видео",
    videoPlay: "Воспроизвести видео",
    heroAction: "Подробнее о нас",
    direction: {
      eyebrow: "Основное направление",
      title: "Поставка мебели, инвентаря и оборудования",
      text: "Участвуем в государственных закупках: обеспечиваем поставку, доставку и монтаж мебели, инвентаря и оборудования.",
      action: "Подробнее об услугах",
    },
    statistics: {
      title: "MEZ Group в цифрах",
      items: {
        founded: "Год основания",
        contracts: "Контрактов по госзакупкам",
        clients: "Заказчиков в госсекторе",
        directions: "Направлений поставок",
      },
      note: `Показатели по закупкам основаны на контрактах компании за ${procurementYears} годы.`,
    },
    values: {
      title: "Ценности, на которых строится наш успех",
      items: [
        ["Соответствие требованиям", "Поставляем товары в соответствии с условиями закупки, техническими спецификациями и требованиями заказчика."],
        ["Соблюдение обязательств", "Уделяем особое внимание исполнению контрактов: своевременной доставке и, при необходимости, монтажу."],
        ["Широкий ассортимент", "От офисной, медицинской, учебной и лабораторной мебели до жалюзи и твёрдого инвентаря."],
        ["Склад в Баку", "Складская база в Баку позволяет хранить и комплектовать товары и своевременно доставлять их заказчикам."],
      ],
    },
    segments: {
      title: "Верное решение для каждого пространства",
      text: "Работаем с государственными учреждениями, организациями и частными клиентами.",
      action: "Подробнее",
      items: {
        b2g: {
          eyebrow: "Госучреждения и тендеры",
          title: "Поставки по государственным закупкам",
          text: "Мебель, инвентарь и оборудование для министерств, больниц, университетов, органов исполнительной власти и других госучреждений. Готовим предложение по техническим требованиям закупки.",
        },
        b2b: {
          eyebrow: "Бизнес и корпоративные клиенты",
          title: "Для офисов и административных зданий",
          text: "Мебель, кресла и оборудование для рабочих мест, кабинетов руководителей и переговорных — с доставкой и монтажом.",
        },
        b2c: {
          eyebrow: "Частные клиенты",
          title: "Для дома и домашнего офиса",
          text: "Помогаем выбрать рабочий стол, кресло и мебель для дома.",
        },
      },
    },
    projects: {
      title: "Избранные проекты",
      text: `В ${procurementYears} годах — министерства и госорганы, научные, образовательные и медицинские учреждения.`,
      examples: {
        justice: {
          title: "Министерство юстиции Азербайджанской Республики",
          description: "Министерство юстиции Азербайджанской Республики реализует государственную политику в сфере юстиции. К его основным направлениям работы относятся организация нотариальной деятельности, государственная регистрация актов гражданского состояния, исполнение судебных решений, а также работа пенитенциарной системы и службы пробации.",
        },
        accounts: {
          title: "Счётная палата Азербайджанской Республики",
          description: "Счётная палата Азербайджанской Республики является высшим органом аудита и осуществляет внешний контроль в сфере государственных финансов. Она проверяет использование государственных средств и представляет в Милли Меджлис заключения по проекту государственного бюджета и его исполнению.",
        },
        transport: {
          title: "Министерство цифрового развития и транспорта Азербайджанской Республики",
          description: "Министерство цифрового развития и транспорта Азербайджанской Республики реализует государственную политику в сфере транспорта, связи, электронного правительства и высоких технологий. В его компетенцию входят морской транспорт и гражданская авиация, телекоммуникации и почтовые услуги, а также развитие цифровых сервисов и внедрение новых технологий.",
        },
        defense: {
          title: "Министерство оборонной промышленности Азербайджанской Республики",
          description: "Министерство оборонной промышленности Азербайджанской Республики реализует государственную политику в сфере оборонной промышленности. Оно координирует деятельность подведомственных предприятий, участвует в организации отраслевых исследований и развитии производственного потенциала.",
        },
        energy: {
          title: "Министерство энергетики Азербайджанской Республики",
          description: "Министерство энергетики Азербайджанской Республики реализует государственную политику в топливно-энергетической сфере и участвует в регулировании отрасли. В числе его приоритетов — эффективное использование энергоресурсов, обеспечение энергетической безопасности и развитие возобновляемых источников энергии.",
        },
        diaspora: {
          title: "Государственный комитет Азербайджанской Республики по работе с диаспорой",
          description: "Государственный комитет Азербайджанской Республики по работе с диаспорой реализует государственную политику в отношении азербайджанцев, проживающих за рубежом. Комитет сотрудничает с диаспоральными организациями и поддерживает инициативы по укреплению связей с Азербайджаном, сохранению азербайджанского языка и культурного наследия.",
        },
        medicine: {
          title: "Азербайджанский медицинский университет",
          description: "Азербайджанский медицинский университет является образовательным и научно-исследовательским учреждением, которое готовит специалистов в области медицины, стоматологии, фармации и общественного здравоохранения. Обучение сочетается с научной работой, а университетские клиники служат базой для практической подготовки студентов и резидентов.",
        },
        sciences: {
          title: "Научно-исследовательские институты Национальной академии наук Азербайджана",
          description: "Научно-исследовательские институты Национальной академии наук Азербайджана специализируются на различных научных направлениях. Институты гуманитарного и общественного профиля изучают историю, язык, литературу и культурное наследие Азербайджана, а также ведут исследования в области археологии, философии и социологии.",
        },
        administration: {
          title: "Академия государственного управления при Президенте Азербайджанской Республики",
          description: "Академия государственного управления при Президенте Азербайджанской Республики является высшим учебным и научно-исследовательским учреждением, которое готовит специалистов в сфере государственного управления. Академия ведёт подготовку на уровнях бакалавриата, магистратуры и докторантуры, организует повышение квалификации госслужащих и проводит исследования в области управления.",
        },
        appeal: {
          title: "Бакинский апелляционный суд",
          description: "Бакинский апелляционный суд пересматривает судебные акты судов первой инстанции, входящих в его территориальную юрисдикцию. Он рассматривает апелляционные жалобы и протесты по гражданским, коммерческим, административным и уголовным делам.",
        },
      },
      previous: "Предыдущий пример",
      next: "Следующий пример",
      action: "Все проекты",
    },
    categories: {
      title: "Ассортимент",
      action: "Смотреть категорию",
      items: {
        officeFurniture: "Офисная мебель и рабочие столы",
        seating: "Кресла и стулья",
        cabinets: "Шкафы для документов и металлические шкафы",
        medical: "Медицинская мебель и инвентарь",
        classroom: "Мебель и инвентарь для классов",
        laboratory: "Лабораторная мебель",
        blinds: "Жалюзи и другой инвентарь",
        equipment: "Разное оборудование и твёрдый инвентарь",
      },
    },
    culture: {
      title: "Наши ценности на деле",
      text: "Для нас важны качество продукции и долгие отношения с клиентами. О том, как мы работаем, подробно рассказываем на странице культуры.",
      action: "О культуре MEZ Group",
    },
    team: {
      title: "Познакомьтесь с нашей командой",
      action: "Наша команда",
    },
    contact: {
      title: "Обсудим ваш заказ",
      text: "Ответим на вопросы о закупках, выборе продукции, доставке и монтаже.",
      whatsapp: "Написать в WhatsApp",
      phoneLabel: "Тел:",
    },
    whatsappMessage: (pageUrl) => `Здравствуйте! Пишу с главной страницы сайта MEZ Group (${pageUrl}). Хотелось бы узнать больше о вашей продукции.`,
  },
  en: {
    slideLabel: "Image {current} of {total}",
    heroTitle: "Let’s furnish your space together",
    tagline: "We provide furniture, supplies and equipment for office, educational, medical and laboratory spaces. Working with public institutions, organisations and private clients, we handle every stage from product selection to delivery and installation.",
    scrollDown: "Go to the next section",
    videoPause: "Pause video",
    videoPlay: "Play video",
    heroAction: "Read more about us",
    direction: {
      eyebrow: "Our core focus",
      title: "Supplying furniture, supplies and equipment",
      text: "We take part in public procurement, supplying, delivering and installing furniture, supplies and equipment.",
      action: "About our services",
    },
    statistics: {
      title: "MEZ Group in figures",
      items: {
        founded: "Year founded",
        contracts: "Public procurement contracts",
        clients: "Public-sector customers",
        directions: "Supply lines",
      },
      note: `Procurement figures are based on the company’s contracts for ${procurementYears}.`,
    },
    values: {
      title: "The values behind our success",
      items: [
        ["Meeting requirements", "We supply goods in line with the procurement terms, technical specifications and the customer’s requirements."],
        ["Keeping our commitments", "We pay close attention to fulfilling contracts: on-time delivery and installation where required."],
        ["A wide range", "From office, medical, educational and laboratory furniture to blinds and durable goods."],
        ["Warehouse in Baku", "Our warehouse space in Baku lets us store goods, assemble orders and deliver them to customers on time."],
      ],
    },
    segments: {
      title: "The right solution for every space",
      text: "We work with public institutions, organisations and private clients.",
      action: "Learn more",
      items: {
        b2g: {
          eyebrow: "Public institutions & tenders",
          title: "Public procurement supply",
          text: "Furniture, supplies and equipment for ministries, hospitals, universities, executive authorities and other public bodies. We prepare offers to match the procurement’s technical requirements.",
        },
        b2b: {
          eyebrow: "Businesses & corporate clients",
          title: "For offices and administrative buildings",
          text: "Furniture, chairs and equipment for workstations, executive offices and meeting rooms, with delivery and installation.",
        },
        b2c: {
          eyebrow: "Private clients",
          title: "For your home and home office",
          text: "We help you choose a desk, chair and furniture for your home.",
        },
      },
    },
    projects: {
      title: "Featured projects",
      text: `${procurementYears}: ministries and public bodies, research, educational and medical institutions.`,
      examples: {
        justice: {
          title: "Ministry of Justice of the Republic of Azerbaijan",
          description: "The Ministry of Justice of the Republic of Azerbaijan is the central executive authority responsible for implementing national justice policy. Its work includes overseeing notarial services and civil registration, enforcing court decisions, and administering the penitentiary and probation services.",
        },
        accounts: {
          title: "Chamber of Accounts of the Republic of Azerbaijan",
          description: "The Chamber of Accounts of the Republic of Azerbaijan is the country’s supreme audit institution, providing external oversight of public finances. It audits the use of public funds and submits opinions to the Milli Majlis on the draft state budget and its implementation.",
        },
        transport: {
          title: "Ministry of Digital Development and Transport of the Republic of Azerbaijan",
          description: "The Ministry of Digital Development and Transport of the Republic of Azerbaijan implements national policy on transport, communications, e-government and advanced technologies. Its remit includes maritime transport and civil aviation, telecommunications and postal services, as well as the development of digital services and the adoption of new technologies.",
        },
        defense: {
          title: "Ministry of Defence Industry of the Republic of Azerbaijan",
          description: "The Ministry of Defence Industry of the Republic of Azerbaijan is the central executive authority responsible for implementing national policy in the defence industry. It coordinates the enterprises it oversees and contributes to organising sector research and developing industrial capacity.",
        },
        energy: {
          title: "Ministry of Energy of the Republic of Azerbaijan",
          description: "The Ministry of Energy of the Republic of Azerbaijan implements national policy for the fuel and energy sector and contributes to its regulation. Its priorities include the efficient use of energy resources, energy security, and the development of renewable energy sources.",
        },
        diaspora: {
          title: "State Committee on Work with Diaspora of the Republic of Azerbaijan",
          description: "The State Committee on Work with Diaspora of the Republic of Azerbaijan implements national policy concerning Azerbaijanis living abroad. It works with diaspora organisations and supports initiatives that strengthen ties with Azerbaijan and help preserve the Azerbaijani language and cultural heritage.",
        },
        medicine: {
          title: "Azerbaijan Medical University",
          description: "Azerbaijan Medical University is a higher education and research institution that trains specialists in medicine, dentistry, pharmacy and public health. Its academic programmes are complemented by scientific research, while its teaching clinics provide practical training for students and residents.",
        },
        sciences: {
          title: "Research Institutes of the Azerbaijan National Academy of Sciences",
          description: "The research institutes of the Azerbaijan National Academy of Sciences specialise in a range of academic disciplines. Its humanities and social science institutes study Azerbaijan’s history, language, literature and cultural heritage, alongside research in archaeology, philosophy and sociology.",
        },
        administration: {
          title: "Academy of Public Administration under the President of the Republic of Azerbaijan",
          description: "The Academy of Public Administration under the President of the Republic of Azerbaijan is a higher education and research institution that trains public administration specialists. It offers undergraduate, master’s and doctoral programmes, provides professional development for civil servants, and conducts research in public administration.",
        },
        appeal: {
          title: "Baku Court of Appeal",
          description: "The Baku Court of Appeal reviews rulings issued by first-instance courts within its territorial jurisdiction. It hears appeals and appellate protests in civil, commercial, administrative and criminal cases.",
        },
      },
      previous: "Previous example",
      next: "Next example",
      action: "All projects",
    },
    categories: {
      title: "Product range",
      action: "View category",
      items: {
        officeFurniture: "Office furniture and desks",
        seating: "Chairs and seating",
        cabinets: "Filing cabinets and metal cabinets",
        medical: "Medical furniture and equipment",
        classroom: "Classroom furniture and equipment",
        laboratory: "Laboratory furniture",
        blinds: "Blinds and other fittings",
        equipment: "General equipment and durable goods",
      },
    },
    culture: {
      title: "Our values in practice",
      text: "Product quality and long-term client relationships matter most to us. Read more about how we work on the culture page.",
      action: "About MEZ Group culture",
    },
    team: {
      title: "Meet our team",
      action: "Our Team",
    },
    contact: {
      title: "Let’s discuss your order",
      text: "Questions about procurement, choosing products, delivery or installation? Contact our team.",
      whatsapp: "Message us on WhatsApp",
      phoneLabel: "Tel:",
    },
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group homepage (${pageUrl}). I’d like to learn more about your products.`,
  },
} satisfies Record<Locale, HomeCopy>;
