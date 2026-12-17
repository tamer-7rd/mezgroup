import type { Locale } from "../config/locales.ts";
import type { CategoryId, MetricId, ProjectId, SegmentId } from "./shared.ts";

type Entry = readonly [title: string, description: string];
type Story = { eyebrow: string; title: string; text: string };
type Four<T> = readonly [T, T, T, T];

export type HomeCopy = {
  poster: string;
  illustration: string;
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
    location: string;
    examples: Record<ProjectId, string>;
    note: string;
    previous: string;
    next: string;
    action: string;
  };
  categories: { title: string; action: string; items: Record<CategoryId, string> };
  culture: { title: string; text: string; action: string };
  team: { title: string; pending: string; action: string };
  contact: { title: string; text: string; whatsapp: string; phoneLabel: string };
  whatsappMessage: (pageUrl: string) => string;
};

export const homeCopy = {
  az: {
    poster: "Video üçün müvəqqəti təsvir",
    illustration: "İllüstrativ görüntü",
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
      text: "Mebel təchiz etdiyimiz məkanlardan nümunələr.",
      location: "Lokasiya: —",
      examples: {
        auditorium: "Auditoriya",
        meetingRoom: "Görüş otağı",
        workspace: "Fərdi iş məkanı",
      },
      note: "Nümunəvi məkan. Layihə məlumatları təsdiqdən sonra əlavə olunacaq.",
      previous: "Əvvəlki nümunə",
      next: "Növbəti nümunə",
      action: "Bütün layihələr",
    },
    categories: {
      title: "Məhsul çeşidləri",
      action: "Kateqoriyaya baxın",
      items: {
        office: "Ofis kresloları",
        executive: "Rəhbər kresloları",
        ergonomic: "Erqonomik kreslolar",
        accessories: "Mebel aksesuarları",
      },
    },
    culture: {
      title: "Dəyərlərimizin ifadəsi",
      text: "Bizim üçün məhsulun keyfiyyəti və müştərilərlə uzunmüddətli münasibətlər önəmlidir. Necə işlədiyimizi mədəniyyət səhifəsində ətraflı izah edirik.",
      action: "MEZ Group Mədəniyyəti",
    },
    team: {
      title: "Komandamızla tanış olun",
      pending: "Komanda məlumatları təsdiqdən sonra əlavə olunacaq.",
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
    poster: "Временный постер для видео",
    illustration: "Иллюстративное фото",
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
      text: "Примеры пространств, для которых мы поставляем мебель.",
      location: "Локация: —",
      examples: {
        auditorium: "Аудитория",
        meetingRoom: "Переговорная",
        workspace: "Личное рабочее пространство",
      },
      note: "Иллюстрация пространства. Данные проекта появятся после подтверждения.",
      previous: "Предыдущий пример",
      next: "Следующий пример",
      action: "Все проекты",
    },
    categories: {
      title: "Ассортимент",
      action: "Смотреть категорию",
      items: {
        office: "Офисные кресла",
        executive: "Кресла руководителя",
        ergonomic: "Эргономичные кресла",
        accessories: "Мебельные аксессуары",
      },
    },
    culture: {
      title: "Наши ценности на деле",
      text: "Для нас важны качество продукции и долгие отношения с клиентами. О том, как мы работаем, подробно рассказываем на странице культуры.",
      action: "О культуре MEZ Group",
    },
    team: {
      title: "Познакомьтесь с нашей командой",
      pending: "Информация о команде появится после подтверждения.",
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
    poster: "Temporary video poster",
    illustration: "Illustrative photography",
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
      text: "Examples of spaces we supply furniture for.",
      location: "Location: —",
      examples: {
        auditorium: "Auditorium",
        meetingRoom: "Meeting room",
        workspace: "Personal workspace",
      },
      note: "Illustrative setting. Project details will be added once confirmed.",
      previous: "Previous example",
      next: "Next example",
      action: "All projects",
    },
    categories: {
      title: "Product range",
      action: "View category",
      items: {
        office: "Office chairs",
        executive: "Executive chairs",
        ergonomic: "Ergonomic chairs",
        accessories: "Furniture accessories",
      },
    },
    culture: {
      title: "Our values in practice",
      text: "Product quality and long-term client relationships matter most to us. Read more about how we work on the culture page.",
      action: "About MEZ Group culture",
    },
    team: {
      title: "Meet our team",
      pending: "Team information will be added once confirmed.",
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
