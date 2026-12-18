import type { Locale } from "../config/locales.ts";
import type { CategoryId, MetricId, ProjectId, SegmentId } from "./shared.ts";

type Entry = readonly [title: string, description: string];
type Story = { eyebrow: string; title: string; text: string };
type Four<T> = readonly [T, T, T, T];

export type HomeCopy = {
  /** Accessible name of a slide indicator; `{current}` and `{total}` are replaced. */
  slideLabel: string;
  /** PLACEHOLDER until the client sends its slogan (brief Q19 lists one, but not its text). */
  tagline: string;
  scrollDown: string;
  heroAction: string;
  direction: Story & { action: string };
  statistics: { title: string; items: Record<MetricId, string>; pending: string };
  values: { title: string; items: Four<Entry> };
  segments: { title: string; text: string; action: string; items: Record<SegmentId, Story> };
  projects: {
    title: string;
    text: string;
    examples: Record<ProjectId, string>;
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
    tagline: "Tenderlər və fərdi sifarişlər üçün kreslo və mebel aksesuarları",
    scrollDown: "Növbəti bölməyə keçin",
    heroAction: "Haqqımızda daha ətraflı",
    direction: {
      eyebrow: "Əsas fəaliyyət istiqamətimiz",
      title: "Kreslo və mebel aksesuarlarının təchizatı",
      text: "Dövlət və özəl sektor tenderlərində iştirak edir, fərdi sifarişləri yerinə yetiririk.",
      action: "Xidmətlər haqqında",
    },
    statistics: {
      title: "Rəqəmlərlə MEZ Group",
      items: {
        years: "İllik təcrübə",
        projects: "Tamamlanmış layihə",
        clients: "Korporativ müştəri",
        products: "Məhsul çeşidi",
      },
      pending: "Rəqəmlər nümayiş üçün şərtidir və şirkətin göstəriciləri deyil. Real göstəricilər təsdiqdən sonra əlavə olunacaq.",
    },
    values: {
      title: "Uğurumuzun əsasını təşkil edən dəyərlər",
      items: [
        ["Peşəkar yanaşma", "Əvvəlcə müştərinin tələbini öyrənir, sonra məhsulu seçir və təchizatı təşkil edirik."],
        ["Keyfiyyət və funksionallıq", "Yalnız xarici görünüşə deyil, materiallara və erqonomikaya da diqqət yetiririk."],
        ["Geniş məhsul çeşidi", "Ofis və rəhbər kresloları, erqonomik modellər və mebel aksesuarları."],
        ["Etibarlı əməkdaşlıq", "Verdiyimiz sözə əməl edir, təchizatdan sonra da əlaqədə qalırıq."],
      ],
    },
    segments: {
      title: "Hər məkan üçün doğru həll",
      text: "Dövlət qurumları, şirkətlər və fərdi müştərilərlə işləyirik.",
      action: "Ətraflı",
      items: {
        b2g: {
          eyebrow: "Dövlət qurumları və tenderlər",
          title: "Dövlət sektoru üçün təchizat",
          text: "Qurumlar, auditoriyalar və zallar üçün kreslo və aksesuarlar. Təklifi tenderin texniki tapşırığına uyğun hazırlayırıq.",
        },
        b2b: {
          eyebrow: "Biznes və korporativ müştərilər",
          title: "Ofislər və iclas otaqları üçün kreslolar",
          text: "İş yerləri, rəhbər kabinetləri və iclas otaqları üçün modellər seçirik.",
        },
        b2c: {
          eyebrow: "Fərdi müştərilər",
          title: "Ev üçün kreslo",
          text: "Ev ofisi və ya qonaq otağı üçün rahat kreslo seçməyə kömək edirik.",
        },
      },
    },
    projects: {
      title: "Seçilmiş layihələr",
      text: "Dövlət qurumları, elm və təhsil müəssisələri.",
      examples: {
        justice: "Azərbaycan Respublikası Ədliyyə Nazirliyi",
        accounts: "Azərbaycan Respublikası Hesablama Palatası",
        transport: "Azərbaycan Respublikası Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi",
        defense: "Azərbaycan Respublikası Müdafiə Sənayesi Nazirliyi",
        energy: "Azərbaycan Respublikası Energetika Nazirliyi",
        diaspora: "Azərbaycan Respublikası Diasporla İş üzrə Dövlət Komitəsi",
        medicine: "Azərbaycan Tibb Universiteti",
        sciences: "Azərbaycan Milli Elmlər Akademiyasının elmi-tədqiqat institutları",
        administration: "Prezident yanında Dövlət İdarəçilik Akademiyası",
        appeal: "Bakı Apellyasiya Məhkəməsi",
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
      text: "Məhsul seçimi, sifariş şərtləri və tenderlər üzrə suallarınızı cavablandırırıq.",
      whatsapp: "WhatsApp-da yazın",
      phoneLabel: "Tel:",
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının ana səhifəsindən yazıram (${pageUrl}). Məhsullarınız haqqında məlumat almaq istərdim.`,
  },
  ru: {
    slideLabel: "Изображение {current} из {total}",
    tagline: "Кресла и мебельные аксессуары для тендеров и индивидуальных заказов",
    scrollDown: "Перейти к следующему разделу",
    heroAction: "Подробнее о нас",
    direction: {
      eyebrow: "Основное направление",
      title: "Поставка кресел и мебельных аксессуаров",
      text: "Участвуем в государственных и частных тендерах и выполняем индивидуальные заказы.",
      action: "Подробнее об услугах",
    },
    statistics: {
      title: "MEZ Group в цифрах",
      items: {
        years: "Лет опыта",
        projects: "Завершённых проектов",
        clients: "Корпоративных клиентов",
        products: "Позиций в ассортименте",
      },
      pending: "Цифры условные, приведены для демонстрации и не являются показателями компании. Реальные данные появятся после подтверждения.",
    },
    values: {
      title: "Ценности, на которых строится наш успех",
      items: [
        ["Профессиональный подход", "Сначала разбираемся в задаче клиента, затем подбираем продукцию и организуем поставку."],
        ["Качество и функциональность", "Смотрим на материалы и эргономику, а не только на внешний вид."],
        ["Широкий ассортимент", "Офисные и руководительские кресла, эргономичные модели и мебельные аксессуары."],
        ["Надёжное сотрудничество", "Выполняем договорённости и остаёмся на связи после поставки."],
      ],
    },
    segments: {
      title: "Верное решение для каждого пространства",
      text: "Работаем с государственными учреждениями, компаниями и частными клиентами.",
      action: "Подробнее",
      items: {
        b2g: {
          eyebrow: "Госучреждения и тендеры",
          title: "Поставки для государственного сектора",
          text: "Кресла и аксессуары для учреждений, аудиторий и залов. Готовим предложение по техническому заданию тендера.",
        },
        b2b: {
          eyebrow: "Бизнес и корпоративные клиенты",
          title: "Кресла для офисов и переговорных",
          text: "Подбираем модели для рабочих мест, кабинетов руководителей и переговорных комнат.",
        },
        b2c: {
          eyebrow: "Частные клиенты",
          title: "Кресло для дома",
          text: "Помогаем выбрать удобное кресло для домашнего кабинета или гостиной.",
        },
      },
    },
    projects: {
      title: "Избранные проекты",
      text: "Государственные органы, научные и образовательные учреждения.",
      examples: {
        justice: "Министерство юстиции Азербайджанской Республики",
        accounts: "Счётная палата Азербайджанской Республики",
        transport: "Министерство цифрового развития и транспорта Азербайджанской Республики",
        defense: "Министерство оборонной промышленности Азербайджанской Республики",
        energy: "Министерство энергетики Азербайджанской Республики",
        diaspora: "Государственный комитет Азербайджанской Республики по работе с диаспорой",
        medicine: "Азербайджанский медицинский университет",
        sciences: "Научно-исследовательские институты Национальной академии наук Азербайджана",
        administration: "Академия государственного управления при Президенте Азербайджанской Республики",
        appeal: "Бакинский апелляционный суд",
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
      text: "Поможем с выбором мебели и ответим на вопросы об условиях заказа и тендерных поставках.",
      whatsapp: "Написать в WhatsApp",
      phoneLabel: "Тел:",
    },
    whatsappMessage: (pageUrl) => `Здравствуйте! Пишу с главной страницы сайта MEZ Group (${pageUrl}). Хотелось бы узнать больше о вашей продукции.`,
  },
  en: {
    slideLabel: "Image {current} of {total}",
    tagline: "Chairs and furniture accessories for tenders and custom orders",
    scrollDown: "Go to the next section",
    heroAction: "Read more about us",
    direction: {
      eyebrow: "Our core focus",
      title: "Supplying chairs and furniture accessories",
      text: "We take part in public and private tenders and handle individual orders.",
      action: "About our services",
    },
    statistics: {
      title: "MEZ Group in figures",
      items: {
        years: "Years of experience",
        projects: "Completed projects",
        clients: "Corporate clients",
        products: "Products in range",
      },
      pending: "These figures are placeholders for demonstration, not company data. Real figures will be added once confirmed.",
    },
    values: {
      title: "The values behind our success",
      items: [
        ["A professional approach", "We start by understanding the client’s task, then select products and arrange delivery."],
        ["Quality and function", "We look at materials and ergonomics, not just appearance."],
        ["A wide product range", "Office and executive chairs, ergonomic models and furniture accessories."],
        ["Reliable partnership", "We keep our commitments and stay in touch after delivery."],
      ],
    },
    segments: {
      title: "The right solution for every space",
      text: "We work with public institutions, companies and private clients.",
      action: "Learn more",
      items: {
        b2g: {
          eyebrow: "Public institutions & tenders",
          title: "Supply for the public sector",
          text: "Chairs and accessories for institutions, auditoriums and halls. We prepare offers to match the tender specification.",
        },
        b2b: {
          eyebrow: "Businesses & corporate clients",
          title: "Chairs for offices and meeting rooms",
          text: "We select models for workstations, executive offices and meeting rooms.",
        },
        b2c: {
          eyebrow: "Private clients",
          title: "A chair for your home",
          text: "We help you choose a comfortable chair for a home office or living room.",
        },
      },
    },
    projects: {
      title: "Featured projects",
      text: "Government bodies, research and educational institutions.",
      examples: {
        justice: "Ministry of Justice of the Republic of Azerbaijan",
        accounts: "Chamber of Accounts of the Republic of Azerbaijan",
        transport: "Ministry of Digital Development and Transport of the Republic of Azerbaijan",
        defense: "Ministry of Defense Industry of the Republic of Azerbaijan",
        energy: "Ministry of Energy of the Republic of Azerbaijan",
        diaspora: "State Committee on Work with Diaspora of the Republic of Azerbaijan",
        medicine: "Azerbaijan Medical University",
        sciences: "Research Institutes of the Azerbaijan National Academy of Sciences",
        administration: "Academy of Public Administration under the President of the Republic of Azerbaijan",
        appeal: "Baku Court of Appeal",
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
      text: "For help choosing furniture or questions about orders and tenders, contact our team.",
      whatsapp: "Message us on WhatsApp",
      phoneLabel: "Tel:",
    },
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group homepage (${pageUrl}). I’d like to learn more about your products.`,
  },
} satisfies Record<Locale, HomeCopy>;
