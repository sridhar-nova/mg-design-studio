export const websiteContent = {
  // ==========================================
  // GLOBAL WEBSITE CONTENT
  // ==========================================

  site: {
    name: "MB Design Studio",
    shortName: "MB",
    description:
      "Discover timeless furniture and thoughtfully designed interiors tailored to your lifestyle.",
    logo: "/images/mg-logo.png",
    url: "https://mbdesignstudio.com",
  },

  // ==========================================
  // HEADER / NAVBAR
  // ==========================================

  header: {
    announcement: {
      enabled: false,
      text: "COMPLIMENTARY INTERIOR DESIGN CONSULTATION",
      separator: "|",
      linkText: "BOOK NOW",
      link: "/contact",
    },

    navigation: [
      { name: "Home", href: "/" },
      { name: "Shop", href: "/shop" },
      { name: "Services", href: "/services" },
      { name: "Projects", href: "/projects" },
      { name: "About", href: "/about" },
      { name: "Contact", href: "/contact" },
    ],

    actions: {
      search: {
        label: "Search",
        href: "/search",
      },
      account: {
        label: "My Account",
        href: "/account",
      },
      cart: {
        label: "Shopping Cart",
        href: "/cart",
      },
      menu: {
        open: "Open menu",
        close: "Close menu",
      },
    },

    mobile: {
      consultationText: "Book a Consultation",
      consultationLink: "/contact",
    },
  },

  // ==========================================
  // BRAND COLORS
  // ==========================================

  colors: {
    ivory: "#F7F4EF",
    beige: "#E8DED0",
    taupe: "#B5A28E",
    walnut: "#70513F",
    charcoal: "#282522",
    gold: "#C5A46D",
  },

  // ==========================================
  // GLOBAL BUTTON TEXT
  // ==========================================

  buttons: {
    exploreCollection: "Explore Collection",
    discoverMore: "Discover More",
    learnMore: "Learn More",
    viewAll: "View All",
    viewDetails: "View Details",
    shopNow: "Shop Now",
    contactUs: "Contact Us",
    getInTouch: "Get In Touch",
    bookConsultation: "Book a Consultation",
    addToCart: "Add to Cart",
    readMore: "Read More",
    submit: "Submit",
  },

  // ==========================================
  // FOOTER
  // ==========================================

  footer: {
    description:
      "Creating timeless furniture and inspiring interiors that bring beauty, comfort and personality into every space.",

    quickLinksTitle: "Quick Links",
    shopTitle: "Shop",
    servicesTitle: "Our Services",
    contactTitle: "Get In Touch",

    copyright: "© 2026 MB Design Studio. All rights reserved.",
  },
};