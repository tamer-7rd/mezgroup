import { companyFacts, procurementYears, type SiteCopy } from "./shared.ts";

const count: number = companyFacts.procurementContracts;
const projects = `${count} procurement ${count === 1 ? "project" : "projects"}`;

export const en = {
  navigation: {
    home: "Home",
    about: "About us",
    team: "Our Team",
    products: "Products",
    services: "Services",
    portfolio: "Portfolio",
    culture: "MEZ Group Culture",
    contact: "Contact",
  },
  company: {
    label: "About MEZ Group",
    pages: {
      about: { title: "About Company", description: `Founded in ${companyFacts.foundedYear}, MEZ Group supplies furniture, supplies and equipment to public institutions and organisations.` },
      team: { title: "Our Team", description: "Meet the members of the MEZ Group team and learn about their roles." },
      culture: { title: "MEZ Group Culture", description: "Four stories about space, detail, conversation and team — the values behind MEZ Group." },
    },
    about: {
      lead: `MEZ GROUP LLC was founded in ${companyFacts.foundedYear}. The company takes part in procurement procedures run by public bodies of the Republic of Azerbaijan, public legal entities and other organisations. We have experience supplying furniture, supplies and equipment for a range of purposes.`,
      directionsTitle: "Main areas of work",
      directions: {
        officeFurniture: { title: "Office furniture", text: "Office furniture and furniture sets for offices and workrooms." },
        durableGoods: { title: "Durable goods", text: "Durable goods of various kinds for institutions and organisations." },
        institutions: { title: "Medicine and education", text: "Supplies and equipment for medical and educational institutions." },
        equipment: { title: "Office equipment", text: "Office and administrative equipment." },
      },
      directionsAction: "View products",
      supplyTitle: "How we organise supply",
      supplyText: "We organise every stage of supply. We pay particular attention to making sure goods meet the procurement terms, technical specifications and customer requirements.",
      steps: {
        purchasing: "Purchasing",
        transport: "Transport",
        warehousing: "Warehousing",
        assembly: "Order assembly",
        delivery: "Delivery",
        installation: "Installation and handover",
      },
      warehouse: {
        title: "Our warehouse in Baku",
        text: "Our warehouse in the Baksol area of Baku is used for temporary storage, sorting, order assembly and packing of goods. This lets us prepare orders quickly and deliver them to customers’ addresses on time.",
      },
      clientsTitle: "Our customers",
      clientsText: `In ${procurementYears} we secured contracts under more than ${projects}.`,
      clients: {
        ministries: "Ministries",
        accounts: "Chamber of Accounts",
        appealCourt: "Baku Court of Appeal",
        medicalUniversity: "Azerbaijan Medical University",
        academy: "ANAS research institutes",
        districts: "District executive authorities",
        hospitals: "Hospitals",
        vocational: "Vocational training centres",
      },
      clientsAction: "All projects",
    },
    members: {
      member01: { name: "Zaur Bayramalıyev", position: "Director", alt: "Zaur Bayramalıyev — Director" },
      member02: { name: "Nizami Baqiyev", position: "Head of Production", alt: "Nizami Baqiyev — Head of Production" },
      member03: { name: "Xəqani Məmmədov", position: "Head of Metal Workshop", alt: "Xəqani Məmmədov — Head of Metal Workshop" },
      member04: { name: "Renat Ləzimov", position: "Pricing Specialist", alt: "Renat Ləzimov — Pricing Specialist" },
      member05: { name: "Sevinc Gəncəliyeva", position: "Accountant", alt: "Sevinc Gəncəliyeva — Accountant" },
    },
    eyebrow: "MEZ Group is",
    stories: {
      spaces: {
        title: "A sense of space", alt: "Sofa and coffee table in a lobby",
        description: "When we enter a room, we first sense its proportions and openness. When the furniture fits the space, it feels just as natural for work as for waiting.",
      },
      detail: {
        title: "Attention to detail", alt: "Close-up of stitching on leather upholstery",
        description: "You can see the form and colour of furniture from across the room. Only up close do you notice the texture of the material and the neatness of the stitching.",
      },
      conversation: {
        title: "Room for conversation", alt: "Chairs along a conference table",
        description: "It’s easier to join a conversation when everyone at the table can see one another. Sometimes all it takes is a slight turn of a chair.",
      },
      team: {
        title: "People behind every project", alt: "The MEZ Group team standing together",
        description: "Behind every project are people who understand one another and share responsibility for the result. From selection to handover, we work as one team.",
      },
    },
  },
  contactPage: {
    description: "Contact MEZ Group by phone, e-mail or WhatsApp, or find our office on the map.",
    reachTitle: "Get in touch",
    officeTitle: "Our office",
    directions: "Open in Google Maps",
    mapTitle: "MEZ Group office on the map",
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group contact page (${pageUrl}). I’d like to learn more about your products.`,
  },
  servicesPage: {
    description: "MEZ Group services: public procurement supply, office furniture and seating, supplies and equipment. How we work, from your request to delivery and installation.",
    lead: "We organise every stage of supply, from purchasing the goods to delivery and installation.",
    workflowTitle: "How we work",
    steps: {
      request: { title: "Request", text: "We take part in your procurement procedure or receive your enquiry by phone, e-mail or WhatsApp." },
      needs: { title: "Requirements", text: "We clarify the technical specification, quantities and delivery addresses." },
      selection: { title: "Offer", text: "We select goods that meet the requirements and prepare a price offer." },
      agreement: { title: "Contract", text: "We agree on the scope of the order, timing and handover terms." },
      supply: { title: "Supply and installation", text: "We assemble the order at our warehouse, deliver it, install it and hand it over." },
    },
    directionsTitle: "What we offer",
    directionsText: "Public procurement, office furniture and seating, supplies and equipment.",
    directions: {
      tenders: {
        eyebrow: "Public procurement", title: "Tender projects", action: "View projects",
        text: `In ${procurementYears} we secured contracts under more than ${projects}. Our customers include ministries, universities, hospitals and executive authorities.`,
      },
      chairs: {
        eyebrow: "Offices and administrative buildings", title: "Office furniture and seating", action: "View products",
        text: "Supply, delivery and installation of desks, chairs and seating, filing cabinets and metal cabinets.",
      },
      accessories: {
        eyebrow: "Healthcare, education and laboratories", title: "Supplies and equipment", action: "View products",
        text: "Furniture and supplies for medical and educational institutions, laboratory furniture, blinds, and equipment and durable goods for various purposes.",
      },
    },
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group services page (${pageUrl}). I’d like to learn more about your services.`,
  },
  portfolioPage: {
    description: `MEZ Group portfolio: more than ${projects} in ${procurementYears} supplying furniture, supplies and equipment to public institutions.`,
    overview: [
      `In ${procurementYears} we took part in procurement procedures run by public bodies and public legal entities of the Republic of Azerbaijan and secured contracts under more than ${projects}.`,
      "Our customers include ministries, the Chamber of Accounts, the Baku Court of Appeal, universities and research institutes, the executive authorities of Shaki, Shamkir, Oguz, Ismayilli and other districts, district and city central hospitals, and vocational training centres.",
      "The projects cover the supply of office furniture and desks, chairs and seating, filing and metal cabinets, medical, educational and laboratory furniture, blinds, and equipment and durable goods for various purposes.",
    ],
    tendersAction: "All tenders · etender.gov.az",
  },
  productsPage: {
    description: "MEZ Group products: office furniture, chairs and seating, cabinets, medical, educational and laboratory furniture, blinds, equipment and durable goods. See models on Instagram.",
    lead: "We supply office, medical, educational and laboratory furniture, chairs and seating, cabinets, blinds, and equipment and durable goods for various purposes. Explore our product categories below and see specific models on our Instagram.",
    usesTitle: "Where they are used",
    categories: {
      officeFurniture: {
        eyebrow: "Workspaces",
        text: "Desks and furniture for individual work and team meetings.",
        uses: ["Open-plan offices", "Private offices", "Meeting rooms"],
      },
      seating: {
        eyebrow: "Work and rest",
        text: "Seating for desk work, meetings and waiting areas.",
        uses: ["Offices", "Meeting rooms", "Waiting rooms"],
      },
      cabinets: {
        eyebrow: "Storage",
        text: "Cabinets for documents and work supplies.",
        uses: ["Archives", "Offices", "Storerooms"],
      },
      medical: {
        eyebrow: "Healthcare",
        text: "Furniture and equipment for consultations, examinations and patient care.",
        uses: ["Examination rooms", "Treatment rooms", "Hospital wards"],
      },
      classroom: {
        eyebrow: "Education",
        text: "Desks, chairs and supplies for lessons and group activities.",
        uses: ["Classrooms", "Lecture halls", "Training rooms"],
      },
      laboratory: {
        eyebrow: "Practical work",
        text: "Work surfaces for experiments and cabinets for storing instruments.",
        uses: ["Teaching laboratories", "Research laboratories"],
      },
      blinds: {
        eyebrow: "Natural light",
        text: "Blinds to control daylight and other fittings for shared spaces.",
        uses: ["Offices", "Classrooms", "Conference rooms"],
      },
      equipment: {
        eyebrow: "Utility spaces",
        text: "Equipment and furnishings for work areas and support rooms.",
        uses: ["Administrative buildings", "Storerooms", "Utility rooms"],
      },
    },
    instagram: {
      title: "See the models on Instagram",
      text: "On this website we present our product categories. Photos of specific models, colours and new arrivals are posted on our Instagram. Pick the model you like and message us on WhatsApp.",
      action: "Instagram",
    },
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group products page (${pageUrl}). I’d like to learn more about your products.`,
  },
  menu: "Menu",
  closeMenu: "Close menu",
  language: "Choose language",
  footer: "Site navigation",
  footerCompany: "Company",
  footerSolutions: "Solutions",
  footerFollow: "Follow us",
  address: "Baku, Babek Avenue, 50 C",
  notFound: "Page not found",
  error: "Unable to open this page",
  credits: "Designed and built by",
} satisfies SiteCopy;
