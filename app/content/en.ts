import type { SiteCopy } from "./shared.ts";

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
      about: { title: "About Company", description: "MEZ Group supplies chairs and furniture accessories to public organisations, businesses and individuals." },
      team: { title: "Our Team", description: "Meet the members of the MEZ Group team and learn about their roles." },
      culture: { title: "MEZ Group Culture", description: "Four draft stories about space, detail, conversation and comfort." },
    },
    overview: [
      "MEZ Group supplies chairs and furniture accessories. We work with public institutions, businesses and individual customers.",
      "Our main focus is supplying chairs and accessories through public and private tenders. A single order can cover workstations, meeting rooms and auditoriums. Each space calls for a different set of choices.",
      "Imagine an office where several people use the same desk throughout the day. A seat that adjusts easily in height and a backrest that changes position make it simpler to share that workspace. In a meeting room, the starting point is how many people can sit around the table with room to move.",
      "In an auditorium, even a few centimetres matter. The width of each chair determines how many seats fit in a row. Seat depth affects how easily people can reach their places. The colour and texture of the upholstery help the rows of seats fit into the wider interior.",
      "We also handle individual orders. When choosing a chair for a home office, it helps to start with the desk you already use. The height of the desktop, the space underneath it and how you rest your arms as you work can all narrow down the options.",
      "MEZ Group also supplies furniture accessories. Choosing the right pieces involves checking the dimensions and construction of the furniture and considering how the materials and finishes look together in the room.",
    ],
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
        description: "As we look for a seat in an auditorium, we notice the aisles between the rows. Once we sit down, what matters is how clearly we can see the stage.",
      },
      detail: {
        title: "Attention to detail", alt: "Close-up of stitching on leather upholstery",
        description: "You can see the colour of a chair from across the room. Only up close do you notice the weave of the fabric and the line of stitching along the edge.",
      },
      conversation: {
        title: "Room for conversation", alt: "Chairs along a conference table",
        description: "It’s easier to join a conversation when everyone at the table can see one another. Sometimes all it takes is a slight turn of a chair.",
      },
      comfort: {
        title: "Everyday comfort", alt: "Armchair by a living room window",
        description: "We lean forward to jot down a note and sit back to think. Each change of posture shifts where we feel the support of the backrest.",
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
    description: "MEZ Group services: tender projects, chair sales and supply of furniture accessories. How we work, from your request to delivery.",
    lead: "We help you choose and source chairs and furniture accessories, from your first request to the handover of the order.",
    workflowTitle: "How we work",
    steps: {
      request: { title: "Request", text: "You contact us on WhatsApp or by phone." },
      needs: { title: "Requirements", text: "Together we clarify the space, the number of chairs and how they will be used." },
      selection: { title: "Selection", text: "We propose chair and accessory models that fit your requirements." },
      agreement: { title: "Agreement", text: "We agree on the scope, timing and terms of the order." },
      supply: { title: "Supply", text: "We hand over the agreed products to the customer." },
    },
    directionsTitle: "What we offer",
    directionsText: "Tender projects, chair sales and supply of furniture accessories.",
    directions: {
      tenders: {
        eyebrow: "Public and private sector", title: "Tender projects", action: "View projects",
        text: "We take part in public and private sector procurement. One order may cover chairs for workstations, meeting rooms and halls.",
      },
      chairs: {
        eyebrow: "Companies and private customers", title: "Chair sales", action: "View products",
        text: "Chairs for offices, meeting rooms, halls and homes. We take orders from companies and private customers.",
      },
      accessories: {
        eyebrow: "For your furniture", title: "Furniture accessories", action: "View products",
        text: "We choose accessories to match the size and construction of the furniture and the materials and colours of the room.",
      },
    },
    whatsappMessage: (pageUrl) => `Hello! I’m writing from the MEZ Group services page (${pageUrl}). I’d like to learn more about your services.`,
  },
  portfolioPage: {
    description: "MEZ Group portfolio: supply of chairs and furniture accessories for public and private sector tenders, companies and private clients.",
    overview: [
      "Our portfolio brings together projects in which MEZ Group supplied chairs and furniture accessories: public and private sector tenders, corporate orders and orders from private clients.",
      "Every project starts with the purpose of the space. At a workstation, the chair should be easy to adjust; in a meeting room, everyone should fit comfortably around the table; in a hall, there should be room to pass between the rows.",
    ],
    tendersAction: "All tenders · etender.gov.az",
  },
  productsPage: {
    description: "MEZ Group products: office, executive and ergonomic chairs and furniture accessories. See the models on our Instagram.",
    lead: "We offer chairs for offices, executive rooms, meeting rooms and homes, as well as furniture accessories. Explore our product categories below and see specific models on our Instagram.",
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
      action: "View on Instagram",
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
  draft: "Local prototype. This page is in development.",
  notFound: "Page not found",
  error: "Unable to open this page",
  credits: "Designed and built by",
} satisfies SiteCopy;
