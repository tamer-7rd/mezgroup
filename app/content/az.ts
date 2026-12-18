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
      team: { title: "Komandamız", description: "MEZ Group komandasının nümunəvi strukturu və vəzifələr üçün ayrılmış yerlər." },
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
    overviewNote: "Bu mətn müvəqqətidir və müştərinin təqdim edəcəyi mətnə əsasən yenilənəcək.",
    teamNote: "Bu struktur nümunədir. Fotolar və vəzifələr təsdiqdən sonra əlavə olunacaq.",
    members: {
      member01: { name: "Ad Soyad", position: "Vəzifə 01" },
      member02: { name: "Ad Soyad", position: "Vəzifə 02" },
      member03: { name: "Ad Soyad", position: "Vəzifə 03" },
      member04: { name: "Ad Soyad", position: "Vəzifə 04" },
      member05: { name: "Ad Soyad", position: "Vəzifə 05" },
      member06: { name: "Ad Soyad", position: "Vəzifə 06" },
    },
    eyebrow: "MEZ Group üçün",
    illustration: "İlkin mətn və nümunə şəkil",
    stories: {
      spaces: {
        title: "Məkan hissi", alt: "Zalda sıra ilə düzülmüş kreslolar",
        description: "Zalda yerimizi axtaranda əvvəlcə sıralar arasındakı keçidi görürük. Oturduqdan sonra isə səhnənin necə göründüyü önəm daşıyır.",
      },
      detail: {
        title: "Detallara diqqət", alt: "Mebel materiallarının yaxından görünüşü",
        description: "Kreslonun rəngini uzaqdan görmək olur. Parçanın toxumasını və tikişin necə işləndiyini isə yalnız yaxından hiss edirik.",
      },
      conversation: {
        title: "Söhbət üçün yer", alt: "Görüş masası ətrafında kreslolar",
        description: "Masa arxasında oturanlar bir-birini rahat görəndə söhbətə qoşulmaq asanlaşır. Bəzən bunun üçün kreslonu bir qədər çevirmək kifayətdir.",
      },
      comfort: {
        title: "Gündəlik rahatlıq", alt: "İş kreslosu",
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
    note: "Bu mətnlər və iş prosesi ilkindir. Müştəri ilə razılaşdırıldıqdan sonra yenilənəcək.",
    workflowTitle: "İş prosesimiz",
    steps: {
      request: { title: "Müraciət", text: "WhatsApp və ya telefonla bizimlə əlaqə saxlayırsınız." },
      needs: { title: "Tələblər", text: "Məkanı, kreslo sayını və istifadə şərtlərini birlikdə dəqiqləşdiririk." },
      selection: { title: "Həll seçimi", text: "Tələblərə uyğun kreslo və aksesuar modellərini təklif edirik." },
      agreement: { title: "Razılaşma", text: "Sifarişin həcmini, müddətini və şərtlərini razılaşdırırıq." },
      supply: { title: "Təchizat", text: "Razılaşdırılmış məhsulları sifarişçiyə təhvil veririk." },
    },
    navLabel: "Xidmət istiqamətləri",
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
    note: "Bu mətn və layihə nümunələri ilkindir. Real layihələr, fotolar və təsvirlər müştəri təsdiqindən sonra əlavə olunacaq.",
  },
  productsPage: {
    description: "MEZ Group məhsulları: ofis, rəhbər və erqonomik kreslolar, mebel aksesuarları. Modellərə Instagram səhifəmizdə baxın.",
    lead: "Ofislər, rəhbər kabinetləri, görüş otaqları və ev üçün kreslolar, həmçinin mebel aksesuarları təklif edirik. Aşağıda məhsul kateqoriyalarımızla tanış ola, konkret modellərə isə Instagram səhifəmizdə baxa bilərsiniz.",
    note: "Kateqoriyaların təsvirləri və fotolar ilkindir. Müştəri ilə razılaşdırıldıqdan sonra yenilənəcək.",
    navLabel: "Məhsul kateqoriyaları",
    usesTitle: "Harada istifadə olunur",
    categories: {
      office: {
        eyebrow: "İş yerləri üçün",
        text: "Gündəlik iş üçün kreslolar. Oturacağın hündürlüyü və söykənəcəyin vəziyyəti asanlıqla tənzimlənən modellər eyni iş yerindən növbə ilə istifadə edən əməkdaşlar üçün əlverişlidir. Ofisin ölçüsünə və iş yerlərinin sayına uyğun seçim edirik.",
        uses: ["Açıq ofislər", "Fərdi kabinetlər", "Görüş otaqları"],
      },
      executive: {
        eyebrow: "Rəhbər kabinetləri üçün",
        text: "Rəhbər kabinetləri və qəbul otaqları üçün kreslolar. Uzun iş günü ərzində rahatlıq yaradır və kabinetin interyerini tamamlayır. Üzlüyün materialını və rəngini mövcud mebelə uyğun seçməyə kömək edirik.",
        uses: ["Rəhbər kabinetləri", "Qəbul otaqları", "İclas otaqları"],
      },
      ergonomic: {
        eyebrow: "Uzun iş günü üçün",
        text: "Gün ərzində duruşumuz dəyişir: yazanda irəli əyilir, düşünəndə arxaya söykənirik. Erqonomik kreslolar beli və kürəyi bu dəyişikliklərə uyğun dəstəkləyir. Masanın hündürlüyünü və iş vərdişlərinizi nəzərə alaraq model seçirik.",
        uses: ["Ofis iş yerləri", "Evdə iş otağı", "Kompüter arxasında uzunmüddətli iş"],
      },
      accessories: {
        eyebrow: "Mebel üçün",
        text: "Mebel aksesuarlarının təchizatı MEZ Group-un digər fəaliyyət istiqamətidir. Aksesuarları mebelin ölçülərinə və quruluşuna, otaqdakı materiallara və rənglərə uyğun seçirik.",
        uses: ["Ofis mebeli", "Ev mebeli", "Layihə və tender sifarişləri"],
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
