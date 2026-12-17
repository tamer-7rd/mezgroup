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
      team: { title: "Our Team", description: "A sample outline of the MEZ Group team with spaces for portraits and roles." },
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
    overviewNote: "This text is temporary and will be updated with the client’s copy.",
    teamNote: "This is a sample structure. Portraits and roles will be added once confirmed.",
    members: {
      member01: { name: "Full name", position: "Position 01" },
      member02: { name: "Full name", position: "Position 02" },
      member03: { name: "Full name", position: "Position 03" },
      member04: { name: "Full name", position: "Position 04" },
      member05: { name: "Full name", position: "Position 05" },
      member06: { name: "Full name", position: "Position 06" },
    },
    eyebrow: "MEZ Group is",
    illustration: "Draft text and sample image",
    stories: {
      spaces: {
        title: "A sense of space", alt: "Rows of seats in an auditorium",
        description: "As we look for a seat in an auditorium, we notice the aisles between the rows. Once we sit down, what matters is how clearly we can see the stage.",
      },
      detail: {
        title: "Attention to detail", alt: "Furniture materials seen up close",
        description: "You can see the colour of a chair from across the room. Only up close do you notice the weave of the fabric and the line of stitching along the edge.",
      },
      conversation: {
        title: "Room for conversation", alt: "Chairs around a meeting table",
        description: "It’s easier to join a conversation when everyone at the table can see one another. Sometimes all it takes is a slight turn of a chair.",
      },
      comfort: {
        title: "Everyday comfort", alt: "Office chair",
        description: "We lean forward to jot down a note and sit back to think. Each change of posture shifts where we feel the support of the backrest.",
      },
    },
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
