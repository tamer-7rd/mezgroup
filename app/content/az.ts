import { companyFacts, procurementYears, type SiteCopy } from "./shared.ts";

// Vowel harmony follows the last pronounced number (including tens and hundreds).
function numberEnding(n: number) {
  const unit = n % 10;
  if (unit) return ["", "i", "i", "ü", "ü", "i", "ı", "i", "i", "u"][unit] ?? "i";
  return ["", "u", "i", "u", "ı", "i", "ı", "i", "i", "ı"][n % 100 / 10] || (n % 1000 ? "ü" : "i");
}

export const azPeriod = `${procurementYears}-c${numberEnding(companyFacts.procurementPeriod.to)}`;
const founded = `${companyFacts.foundedYear}-c${numberEnding(companyFacts.foundedYear)}`;
const contractEnding = "ıu".includes(numberEnding(companyFacts.procurementContracts)) ? "dan" : "dən";
const contracts = `${companyFacts.procurementContracts}-${contractEnding}`;

export const az = {
  navigation: {
    home: "Ana səhifə",
    about: "Haqqımızda",
    team: "Komandamız",
    products: "Məhsullar",
    services: "Xidmətlər",
    portfolio: "Portfel",
    culture: "MEZ Group Mədəniyyəti",
    contact: "Əlaqə",
  },
  company: {
    label: "Şirkət bölmələri",
    pages: {
      about: { title: "Şirkət haqqında", description: `${founded} ildə təsis edilmiş MEZ Group dövlət qurumları və təşkilatlar üçün mebel, inventar və avadanlıq təchizatını həyata keçirir.` },
      team: { title: "Komandamız", description: "MEZ Group komandasının üzvləri və vəzifələri." },
      culture: { title: "MEZ Group Mədəniyyəti", description: "Məkan, detallar, ünsiyyət və komanda haqqında dörd hekayə — MEZ Group-un dəyərləri." },
    },
    about: {
      lead: `“MEZ GROUP” MMC ${founded} ildə təsis edilmişdir. Şirkət Azərbaycan Respublikasının dövlət qurumları, publik hüquqi şəxslər və digər təşkilatlar tərəfindən keçirilən satınalma prosedurlarında iştirak edir; mebel, inventar və müxtəlif təyinatlı avadanlıqların təchizatı sahəsində təcrübəmiz var.`,
      directionsTitle: "Fəaliyyət istiqamətlərimiz",
      directions: {
        officeFurniture: { title: "Ofis mebeli", text: "Kabinetlər və iş otaqları üçün ofis mebelləri və mebel dəstləri." },
        durableGoods: { title: "Bərk inventar", text: "Müəssisə və təşkilatlar üçün müxtəlif növ bərk inventarlar." },
        institutions: { title: "Tibb və təhsil", text: "Tibbi və təhsil müəssisələri üçün inventar və avadanlıqlar." },
        equipment: { title: "Ofis avadanlığı", text: "Ofis və inzibati təyinatlı avadanlıqlar." },
      },
      directionsAction: "Məhsullara baxın",
      supplyTitle: "Təchizatı necə təşkil edirik",
      supplyText: "Təchizat prosesinin bütün mərhələlərini təşkil edirik. Malların satınalma şərtlərinə, texniki spesifikasiyalara və sifarişçilərin tələblərinə uyğunluğuna xüsusi diqqət yetiririk.",
      steps: {
        purchasing: "Malların əldə edilməsi",
        transport: "Daşınma",
        warehousing: "Anbarlaşdırma",
        assembly: "Komplektləşdirmə",
        delivery: "Çatdırılma",
        installation: "Quraşdırma və təhvil",
      },
      warehouse: {
        title: "Bakıdakı anbarımız",
        text: "Bakı şəhərinin Baksol ərazisində yerləşən anbarımız malların müvəqqəti saxlanılması, çeşidlənməsi, komplektləşdirilməsi və qablaşdırılması üçün istifadə olunur. Bu, sifarişlərin operativ hazırlanmasına və sifarişçilərin ünvanlarına vaxtında çatdırılmasına imkan verir.",
      },
      clientsTitle: "Sifarişçilərimiz",
      clientsText: `${azPeriod} illərdə ${contracts} artıq satınalma layihəsi üzrə müqavilə əldə etmişik.`,
      clients: {
        ministries: "Nazirliklər",
        accounts: "Hesablama Palatası",
        appealCourt: "Bakı Apellyasiya Məhkəməsi",
        medicalUniversity: "Azərbaycan Tibb Universiteti",
        academy: "AMEA-nın elmi-tədqiqat institutları",
        districts: "Rayon icra hakimiyyətləri",
        hospitals: "Xəstəxanalar",
        vocational: "Peşə təhsili mərkəzləri",
      },
      clientsAction: "Bütün layihələr",
    },
    members: {
      member01: { name: "Zaur Bayramalıyev", position: "Direktor", alt: "Zaur Bayramalıyev — Direktor" },
      member02: { name: "Nizami Baqiyev", position: "İstehsalat rəisi", alt: "Nizami Baqiyev — İstehsalat rəisi" },
      member03: { name: "Xəqani Məmmədov", position: "Dəmir sexi rəisi", alt: "Xəqani Məmmədov — Dəmir sexi rəisi" },
      member04: { name: "Renat Ləzimov", position: "Qiymət təklifləri üzrə mütəxəssis", alt: "Renat Ləzimov — Qiymət təklifləri üzrə mütəxəssis" },
      member05: { name: "Sevinc Gəncəliyeva", position: "Mühasib", alt: "Sevinc Gəncəliyeva — Mühasib" },
    },
    eyebrow: "MEZ Group-da",
    stories: {
      spaces: {
        title: "Məkan hissi", alt: "Foyedə divan və alçaq masa",
        description: "Məkana daxil olanda əvvəlcə proporsiyaları və sərbəstliyi hiss edirik. Mebel otağa uyğun seçildikdə həm işləmək, həm də gözləmək rahat olur.",
      },
      detail: {
        title: "Detallara diqqət", alt: "Dəri üzlükdə tikişin yaxından görünüşü",
        description: "Mebelin formasını və rəngini uzaqdan görmək olur. Materialın toxumasını və tikişin dəqiqliyini isə yalnız yaxından hiss edirik.",
      },
      conversation: {
        title: "Söhbət üçün yer", alt: "İclas masası boyunca düzülmüş kreslolar",
        description: "Masa arxasında oturanlar bir-birini rahat görəndə söhbətə qoşulmaq asanlaşır. Bəzən bunun üçün kreslonu bir qədər çevirmək kifayətdir.",
      },
      team: {
        title: "Birlikdə çalışan komanda", alt: "MEZ Group komandası birgə fotoda",
        description: "Hər layihənin arxasında bir-birini anlayan və işini paylaşan insanlar dayanır. Seçimdən quraşdırmaya qədər nəticəni məhz bu birlik formalaşdırır.",
      },
    },
  },
  contactPage: {
    description: "MEZ Group ilə əlaqə: telefon, e-poçt, WhatsApp və xəritədə ofis ünvanı.",
    reachTitle: "Bizimlə əlaqə",
    officeTitle: "Ofisimiz",
    directions: "Google Maps-də açın",
    mapTitle: "MEZ Group ofisi xəritədə",
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının əlaqə səhifəsindən yazıram (${pageUrl}). Məhsullarınız haqqında məlumat almaq istərdim.`,
  },
  servicesPage: {
    description: "MEZ Group xidmətləri: dövlət satınalmaları üzrə təchizat, ofis mebeli və oturacaqlar, inventar və avadanlıq. Müraciətdən çatdırılma və quraşdırmaya qədər iş prosesi.",
    lead: "Malların əldə edilməsindən çatdırılma və quraşdırmaya qədər təchizatın bütün mərhələlərini təşkil edirik.",
    workflowTitle: "İş prosesimiz",
    steps: {
      request: { title: "Müraciət", text: "Satınalma prosedurunda iştirak edirik və ya telefon, e-poçt və WhatsApp vasitəsilə müraciətinizi qəbul edirik." },
      needs: { title: "Tələblər", text: "Texniki spesifikasiya üzrə tələbləri, miqdarı və çatdırılma ünvanlarını müəyyən edirik." },
      selection: { title: "Təklif", text: "Tələblərə uyğun malları seçir və qiymət təklifi hazırlayırıq." },
      agreement: { title: "Müqavilə", text: "Sifarişin həcmini, müddətlərini və təhvil şərtlərini razılaşdırırıq." },
      supply: { title: "Təchizat və quraşdırma", text: "Malları anbarımızda hazırlayır, ünvana çatdırır, quraşdırır və təhvil veririk." },
    },
    directionsTitle: "Xidmət istiqamətlərimiz",
    directionsText: "Dövlət satınalmaları, ofis mebeli və oturacaqlar, inventar və avadanlıq təchizatı.",
    directions: {
      tenders: {
        eyebrow: "Dövlət satınalmaları", title: "Tender layihələri", action: "Layihələrə baxın",
        text: `${azPeriod} illərdə ${contracts} artıq satınalma layihəsi üzrə müqavilə əldə etmişik. Sifarişçilər arasında nazirliklər, universitetlər, xəstəxanalar və icra hakimiyyətləri var.`,
      },
      chairs: {
        eyebrow: "Ofis və inzibati binalar", title: "Ofis mebeli və oturacaqlar", action: "Məhsullara baxın",
        text: "İşçi masalarının, kreslo və oturacaqların, sənəd və metal dolabların təchizatı, çatdırılması və quraşdırılması.",
      },
      accessories: {
        eyebrow: "Tibb, təhsil və laboratoriya", title: "İnventar və avadanlıq", action: "Məhsullara baxın",
        text: "Tibbi və təhsil müəssisələri üçün mebel və inventar, laboratoriya mebeli, jalüz, müxtəlif təyinatlı avadanlıq və bərk inventar.",
      },
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının xidmətlər səhifəsindən yazıram (${pageUrl}). Xidmətləriniz haqqında məlumat almaq istərdim.`,
  },
  portfolioPage: {
    description: `MEZ Group portfeli: ${azPeriod} illərdə dövlət qurumları üçün mebel, inventar və avadanlıq təchizatı üzrə ${contracts} artıq satınalma layihəsi.`,
    overview: [
      `${azPeriod} illərdə Azərbaycan Respublikasının dövlət qurumları və publik hüquqi şəxsləri tərəfindən keçirilən satınalma prosedurlarında iştirak etmiş və ${contracts} artıq satınalma layihəsi üzrə müqavilə əldə etmişik.`,
      "Sifarişçilərimiz arasında nazirliklər, Hesablama Palatası, Bakı Apellyasiya Məhkəməsi, universitetlər və elmi-tədqiqat institutları, Şəki, Şəmkir, Oğuz, İsmayıllı və digər rayonların icra hakimiyyətləri, rayon və şəhər mərkəzi xəstəxanaları, peşə təhsili mərkəzləri var.",
      "Layihələr ofis mebellərinin və işçi masalarının, kreslo və oturacaqların, sənəd və metal dolabların, tibb, təhsil və laboratoriya mebelinin, jalüz, müxtəlif təyinatlı avadanlıq və bərk inventarın təchizatını əhatə edir.",
    ],
    tendersAction: "Bütün tenderlər · etender.gov.az",
  },
  productsPage: {
    description: "MEZ Group məhsulları: ofis mebeli, kreslo və oturacaqlar, dolablar, tibb, təhsil və laboratoriya mebeli, jalüz, avadanlıq və bərk inventar. Modellər Instagram səhifəmizdə.",
    lead: "Ofis, tibb, təhsil və laboratoriya mebeli, kreslo və oturacaqlar, dolablar, jalüz, müxtəlif təyinatlı avadanlıq və bərk inventar üzrə təchizat həyata keçiririk. Aşağıda məhsul kateqoriyalarımızla tanış ola, konkret modellərə isə Instagram səhifəmizdə baxa bilərsiniz.",
    usesTitle: "Tətbiq sahələri",
    categories: {
      officeFurniture: {
        eyebrow: "İş yerləri",
        text: "Fərdi iş və komanda görüşləri üçün masalar və ofis mebelləri.",
        uses: ["Açıq ofislər", "İş kabinetləri", "İclas otaqları"],
      },
      seating: {
        eyebrow: "İş və istirahət",
        text: "İş masası arxasında, görüş və gözləmə zonalarında istifadə üçün oturacaqlar.",
        uses: ["Ofislər", "Görüş otaqları", "Gözləmə zalları"],
      },
      cabinets: {
        eyebrow: "Saxlama",
        text: "Sənədləri və iş ləvazimatlarını saxlamaq üçün dolablar.",
        uses: ["Arxivlər", "Ofislər", "Anbarlar"],
      },
      medical: {
        eyebrow: "Səhiyyə",
        text: "Xəstələrin qəbulu, müayinəsi və onlara qulluq üçün mebel və inventar.",
        uses: ["Müayinə otaqları", "Prosedur otaqları", "Palatalar"],
      },
      classroom: {
        eyebrow: "Təhsil",
        text: "Dərs və qrup məşğələləri üçün masalar, oturacaqlar və sinif ləvazimatları.",
        uses: ["Sinif otaqları", "Auditoriyalar", "Təlim otaqları"],
      },
      laboratory: {
        eyebrow: "Təcrübi iş",
        text: "Laboratoriya işləri üçün masalar, cihaz və ləvazimatların saxlanması üçün dolablar.",
        uses: ["Tədris laboratoriyaları", "Elmi-tədqiqat laboratoriyaları"],
      },
      blinds: {
        eyebrow: "Təbii işıq",
        text: "Otağa düşən gün işığını tənzimləmək üçün jalüzlər və məkanın tərtibatı üçün digər inventar.",
        uses: ["Kabinetlər", "Sinif otaqları", "İclas otaqları"],
      },
      equipment: {
        eyebrow: "Yardımçı məkanlar",
        text: "İş və yardımçı otaqların təchizatı üçün avadanlıq və inventar.",
        uses: ["İnzibati binalar", "Anbarlar", "Təsərrüfat otaqları"],
      },
    },
    instagram: {
      title: "Modellərə Instagram-da baxın",
      text: "Saytda məhsul kateqoriyalarını təqdim edirik. Konkret modellərin, rənglərin və yeni məhsulların fotolarını Instagram səhifəmizdə paylaşırıq. Bəyəndiyiniz modeli seçin və WhatsApp vasitəsilə bizə yazın.",
      action: "Instagram",
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının məhsullar səhifəsindən yazıram (${pageUrl}). Məhsullarınız haqqında məlumat almaq istərdim.`,
  },
  menu: "Menyu",
  closeMenu: "Menyunu bağla",
  language: "Dil seçimi",
  footer: "Saytın bölmələri",
  footerCompany: "Şirkət",
  footerSolutions: "Həllər",
  footerFollow: "Bizi izləyin",
  address: "Bakı şəhəri, Babək prospekti, 50 C",
  notFound: "Səhifə tapılmadı",
  error: "Səhifəni açmaq mümkün olmadı",
  credits: "Dizayn və hazırlanma:",
} satisfies SiteCopy;
