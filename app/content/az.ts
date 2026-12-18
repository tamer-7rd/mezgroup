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
      about: { title: "Şirkət haqqında", description: "MEZ Group dövlət qurumlarına, şirkətlərə və fərdi müştərilərə kreslo və mebel aksesuarları təchiz edir." },
      team: { title: "Komandamız", description: "MEZ Group komandasının üzvləri və vəzifələri." },
      culture: { title: "MEZ Group Mədəniyyəti", description: "Məkan, detallar, ünsiyyət və rahatlıq haqqında dörd ilkin hekayə." },
    },
    overview: [
      "MEZ Group kreslo və mebel aksesuarlarının təchizatı ilə məşğuldur. Dövlət qurumları, şirkətlər və fərdi müştərilərlə işləyirik.",
      "Əsas fəaliyyət istiqamətimiz tenderlər üzrə təchizatdır. Dövlət və özəl sektorun satınalmalarında iştirak edirik. Bir sifarişə iş yerləri, görüş otaqları və zallar üçün kreslolar daxil ola bilər. Hər məkanın öz tələbləri var.",
      "Təsəvvür edək ki, ofisdə gün ərzində eyni masa arxasında müxtəlif insanlar işləyir. Belə bir iş yeri üçün oturacağın hündürlüyünü və söykənəcəyin vəziyyətini asanlıqla dəyişmək vacibdir. Görüş otağında isə masanın ətrafında neçə nəfərin sərbəst əyləşə biləcəyi ön plana çıxır.",
      "Böyük zalda bir neçə santimetr belə əhəmiyyət daşıyır. Bir sıraya neçə yerin sığacağı kresloların enindən, insanlar öz yerlərinə keçərkən nə qədər sərbəst hərəkət edə biləcəkləri isə oturacaqların dərinliyindən asılıdır. Üzlüyün materialı və rəngi zalın ümumi görünüşünü tamamlayır.",
      "Fərdi sifarişləri də qəbul edirik. Ev üçün kreslo seçərkən mövcud iş yerindən başlamaq olar. Masanın hündürlüyü, altındakı boş sahə və işləyərkən qollarınızı necə yerləşdirdiyiniz uyğun modeli seçməyə kömək edir.",
      "Mebel aksesuarlarının təchizatı MEZ Group-un digər fəaliyyət istiqamətidir. Aksesuar seçərkən mebelin ölçülərini və quruluşunu, eləcə də otaqdakı materialların və rənglərin bir-birinə uyğunluğunu nəzərə almaq vacibdir.",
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
    description: "MEZ Group xidmətləri: tender layihələri, kreslo satışı və mebel aksesuarlarının təchizatı. Müraciətdən təchizata qədər iş prosesi.",
    lead: "Kreslo və mebel aksesuarlarının seçimində və təchizatında müraciətdən sifarişin təhvilinə qədər yanınızdayıq.",
    workflowTitle: "İş prosesimiz",
    steps: {
      request: { title: "Müraciət", text: "WhatsApp və ya telefonla bizimlə əlaqə saxlayırsınız." },
      needs: { title: "Tələblər", text: "Məkanı, kreslo sayını və istifadə şərtlərini birlikdə dəqiqləşdiririk." },
      selection: { title: "Həll seçimi", text: "Tələblərə uyğun kreslo və aksesuar modellərini təklif edirik." },
      agreement: { title: "Razılaşma", text: "Sifarişin həcmini, müddətini və şərtlərini razılaşdırırıq." },
      supply: { title: "Təchizat", text: "Razılaşdırılmış məhsulları sifarişçiyə təhvil veririk." },
    },
    directionsTitle: "Xidmət istiqamətlərimiz",
    directionsText: "Tender layihələri, kreslo satışı və mebel aksesuarlarının təchizatı.",
    directions: {
      tenders: {
        eyebrow: "Dövlət və özəl sektor", title: "Tender layihələri", action: "Layihələrə baxın",
        text: "Dövlət və özəl sektorun satınalmalarında iştirak edirik. Bir sifarişə iş yerləri, görüş otaqları və zallar üçün kreslolar daxil ola bilər.",
      },
      chairs: {
        eyebrow: "Şirkətlər və fərdi müştərilər", title: "Kreslo satışı", action: "Məhsullara baxın",
        text: "Ofislər, görüş otaqları, zallar və ev üçün müxtəlif təyinatlı kreslolar. Şirkətlərin və fərdi müştərilərin sifarişlərini qəbul edirik.",
      },
      accessories: {
        eyebrow: "Mebel üçün", title: "Mebel aksesuarlarının təchizatı", action: "Məhsullara baxın",
        text: "Aksesuarları mebelin ölçülərinə və quruluşuna, otaqdakı materiallara və rənglərə uyğun seçirik.",
      },
    },
    whatsappMessage: (pageUrl) => `Salam! MEZ Group saytının xidmətlər səhifəsindən yazıram (${pageUrl}). Xidmətləriniz haqqında məlumat almaq istərdim.`,
  },
  portfolioPage: {
    description: "MEZ Group portfeli: dövlət və özəl sektor tenderləri, şirkətlər və fərdi müştərilər üçün kreslo və mebel aksesuarlarının təchizatı üzrə layihələr.",
    overview: [
      "Portfelimizdə MEZ Group-un kreslo və mebel aksesuarları təchiz etdiyi layihələr toplanır. Burada dövlət və özəl sektor tenderləri üzrə təchizatla, şirkətlərin və fərdi müştərilərin sifarişləri ilə tanış ola bilərsiniz.",
      "Hər layihə məkanın təyinatından başlayır. İş yerində kreslonun asanlıqla tənzimlənməsi, görüş otağında hamının masa ətrafında rahat yerləşməsi, zalda isə sıralar arasında sərbəst keçid önəm daşıyır.",
    ],
    tendersAction: "Bütün tenderlər · etender.gov.az",
  },
  productsPage: {
    description: "MEZ Group məhsulları: ofis, rəhbər və erqonomik kreslolar, mebel aksesuarları. Modellərə Instagram səhifəmizdə baxın.",
    lead: "Ofislər, rəhbər kabinetləri, görüş otaqları və ev üçün kreslolar, həmçinin mebel aksesuarları təklif edirik. Aşağıda məhsul kateqoriyalarımızla tanış ola, konkret modellərə isə Instagram səhifəmizdə baxa bilərsiniz.",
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
