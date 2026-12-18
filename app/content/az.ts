import type { SiteCopy } from "./shared.ts";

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
      about: { title: "Şirkət haqqında", description: "MEZ Group 2023-cü ildən dövlət qurumlarına və təşkilatlara mebel, inventar və avadanlıq təchiz edir." },
      team: { title: "Komandamız", description: "MEZ Group komandasının üzvləri və vəzifələri." },
      culture: { title: "MEZ Group Mədəniyyəti", description: "Məkan, detallar, ünsiyyət və rahatlıq haqqında dörd hekayə — MEZ Group-un dəyərləri." },
    },
    overview: [
      "“MEZ GROUP” MMC 2023-cü ildə təsis edilmişdir. Şirkət Azərbaycan Respublikasının dövlət qurumları, publik hüquqi şəxslər və digər təşkilatlar tərəfindən keçirilən satınalma prosedurlarında iştirak edir və mebel, inventar və müxtəlif təyinatlı avadanlıqların təchizatı sahəsində təcrübəyə malikdir.",
      "Əsas fəaliyyət istiqamətlərimiz ofis mebellərinin və mebel dəstlərinin, müxtəlif növ bərk inventarların, tibbi və təhsil müəssisələri üçün inventar və avadanlıqların, ofis və inzibati təyinatlı avadanlıqların təchizatıdır. Mebellərin çatdırılmasını, quraşdırılmasını və təhvil verilməsini də həyata keçiririk.",
      "2024–2026-cı illərdə şirkət 70-dən artıq satınalma layihəsi üzrə müqavilələr əldə etmişdir. Sifarişçilərimiz arasında nazirliklər, Hesablama Palatası, Bakı Apellyasiya Məhkəməsi, Azərbaycan Tibb Universiteti, AMEA-nın elmi-tədqiqat institutları, rayon icra hakimiyyətləri, xəstəxanalar və peşə təhsili mərkəzləri var.",
      "Bakı şəhərinin Baksöl ərazisində yerləşən anbarımız malların müvəqqəti saxlanılması, çeşidlənməsi, komplektləşdirilməsi və qablaşdırılması üçün istifadə olunur. Bu, sifarişlərin operativ hazırlanmasına və sifarişçilərin ünvanlarına vaxtında çatdırılmasına imkan verir.",
      "Təchizat prosesinin bütün mərhələlərini — malların əldə edilməsini, daşınmasını, anbarlaşdırılmasını, komplektləşdirilməsini, çatdırılmasını və quraşdırılmasını özümüz təşkil edirik. Malların satınalma şərtlərinə, texniki spesifikasiyalara və sifarişçilərin tələblərinə uyğunluğuna xüsusi diqqət yetiririk.",
    ],
    members: {
      member01: { name: "Zaur Bayramalıyev", position: "Direktor", alt: "Zaur Bayramalıyev — Direktor" },
      member02: { name: "Nizami Baqiyev", position: "İstehsalat rəisi", alt: "Nizami Baqiyev — İstehsalat rəisi" },
      member03: { name: "Xəqani Məmmədov", position: "Dəmir sexi rəisi", alt: "Xəqani Məmmədov — Dəmir sexi rəisi" },
      member04: { name: "Renat Ləzimov", position: "Qiymət təklifləri üzrə mütəxəssis", alt: "Renat Ləzimov — Qiymət təklifləri üzrə mütəxəssis" },
      member05: { name: "Sevinc Gəncəliyeva", position: "Mühasib", alt: "Sevinc Gəncəliyeva — Mühasib" },
    },
    eyebrow: "MEZ Group üçün",
    stories: {
      spaces: {
        title: "Məkan hissi", alt: "Foyedə divan və alçaq masa",
        description: "Zalda yerimizi axtaranda əvvəlcə sıralar arasındakı keçidi görürük. Oturduqdan sonra isə səhnənin necə göründüyü önəm daşıyır.",
      },
      detail: {
        title: "Detallara diqqət", alt: "Dəri üzlükdə tikişin yaxından görünüşü",
        description: "Kreslonun rəngini uzaqdan görmək olur. Parçanın toxumasını və tikişin necə işləndiyini isə yalnız yaxından hiss edirik.",
      },
      conversation: {
        title: "Söhbət üçün yer", alt: "İclas masası boyunca düzülmüş kreslolar",
        description: "Masa arxasında oturanlar bir-birini rahat görəndə söhbətə qoşulmaq asanlaşır. Bəzən bunun üçün kreslonu bir qədər çevirmək kifayətdir.",
      },
      comfort: {
        title: "Gündəlik rahatlıq", alt: "Qonaq otağında pəncərə önündə kreslo",
        description: "Yazı yazanda irəli əyilir, düşünəndə arxaya söykənirik. Gün ərzində duruşumuz dəyişdikcə kreslonun verdiyi dəstəyi də fərqli hiss edirik.",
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
      request: { title: "Müraciət", text: "Satınalma proseduru, telefon və ya WhatsApp vasitəsilə bizə müraciət edirsiniz." },
      needs: { title: "Tələblər", text: "Texniki spesifikasiyanı, miqdarı və çatdırılma ünvanlarını dəqiqləşdiririk." },
      selection: { title: "Təklif", text: "Tələblərə uyğun malları seçir və qiymət təklifi hazırlayırıq." },
      agreement: { title: "Müqavilə", text: "Sifarişin həcmini, müddətlərini və təhvil şərtlərini razılaşdırırıq." },
      supply: { title: "Təchizat və quraşdırma", text: "Malları anbarımızda komplektləşdirir, ünvana çatdırır, quraşdırır və təhvil veririk." },
    },
    directionsTitle: "Xidmət istiqamətlərimiz",
    directionsText: "Dövlət satınalmaları, ofis mebeli və oturacaqlar, inventar və avadanlıq təchizatı.",
    directions: {
      tenders: {
        eyebrow: "Dövlət satınalmaları", title: "Tender layihələri", action: "Layihələrə baxın",
        text: "2024–2026-cı illərdə 70-dən artıq satınalma layihəsi üzrə müqavilə əldə etmişik. Sifarişçilər arasında nazirliklər, universitetlər, xəstəxanalar və icra hakimiyyətləri var.",
      },
      chairs: {
        eyebrow: "Ofis və inzibati binalar", title: "Ofis mebeli və oturacaqlar", action: "Məhsullara baxın",
        text: "İşçi masalarının, kreslo və oturacaqların, sənəd və metal dolabların təchizatı, çatdırılması və quraşdırılması.",
      },
      accessories: {
        eyebrow: "Tibb, təhsil və laboratoriya", title: "İnventar və avadanlıq", action: "Məhsullara baxın",
        text: "Tibbi və təhsil müəssisələri üçün mebel və inventar, laboratoriya mebeli, jalüz və müxtəlif təyinatlı bərk inventar.",
      },
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının xidmətlər səhifəsindən yazıram (${pageUrl}). Xidmətləriniz haqqında məlumat almaq istərdim.`,
  },
  portfolioPage: {
    description: "MEZ Group portfeli: 2024–2026-cı illərdə dövlət qurumları üçün mebel, inventar və avadanlıq təchizatı üzrə 70-dən artıq satınalma layihəsi.",
    overview: [
      "2024–2026-cı illərdə MEZ Group Azərbaycan Respublikasının dövlət qurumları və publik hüquqi şəxsləri tərəfindən keçirilən satınalma prosedurlarında iştirak etmiş və 70-dən artıq satınalma layihəsi üzrə müqavilə əldə etmişdir.",
      "Sifarişçilərimiz arasında nazirliklər, Hesablama Palatası, Bakı Apellyasiya Məhkəməsi, universitetlər və elmi-tədqiqat institutları, Şəki, Şəmkir, Oğuz, İsmayıllı və digər rayonların icra hakimiyyətləri, rayon və şəhər mərkəzi xəstəxanaları, peşə təhsili mərkəzləri var.",
      "Layihələr ofis mebellərinin və işçi masalarının, kreslo və oturacaqların, sənəd və metal dolabların, tibbi, təhsil və laboratoriya mebelinin, jalüz və müxtəlif təyinatlı bərk inventarın təchizatını əhatə edir.",
    ],
    tendersAction: "Bütün tenderlər · etender.gov.az",
  },
  productsPage: {
    description: "MEZ Group məhsulları: ofis mebeli, kreslo və oturacaqlar, dolablar, tibbi, təhsil və laboratoriya mebeli, jalüz və bərk inventar. Modellərə Instagram səhifəmizdə baxın.",
    lead: "Ofis, tibb, təhsil və laboratoriya mebeli, kreslo və oturacaqlar, dolablar, jalüz və müxtəlif təyinatlı bərk inventar təchiz edirik. Aşağıda məhsul kateqoriyalarımızla tanış ola, konkret modellərə isə Instagram səhifəmizdə baxa bilərsiniz.",
    usesTitle: "Harada istifadə olunur",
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
        text: "Təcrübələr aparmaq və alətləri saxlamaq üçün iş səthləri və dolablar.",
        uses: ["Tədris laboratoriyaları", "Tədqiqat laboratoriyaları"],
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
      action: "Instagram-da baxın",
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
  draft: "Yerli prototip. Səhifə hazırlanır.",
  notFound: "Səhifə tapılmadı",
  error: "Səhifəni açmaq mümkün olmadı",
  credits: "Dizayn və hazırlanma:",
} satisfies SiteCopy;
