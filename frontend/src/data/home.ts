
export const homeContent = {
  hero: {
    eyebrow: "A WORLD OF THOUGHTFULLY DESIGNED LIVING",

    title: {
      lineOne: "Spaces That",
      lineTwo: "Feel Like",
      highlight: "Home.",
    },

    description:
      "Discover thoughtfully curated furniture and beautifully designed interiors, created to bring comfort, character and timeless elegance into your everyday life.",

    buttons: {
      primary: {
        label: "Explore Collection",
        href: "/shop",
      },
      secondary: {
        label: "Discover Our Story",
        href: "/about",
      },
    },

    carousel: {
      autoplay: true,
      interval: 6000,

      labels: {
        previous: "Previous slide",
        next: "Next slide",
        goToSlide: "Go to slide",
        pause: "Pause carousel",
        resume: "Resume carousel",
      },

      slides: [
        {
          id: 1,
          eyebrow: "01 / THE ART OF LIVING",
          title: "Spaces That",
          titleSecond: "Feel Like",
          highlight: "Home.",
          description:
            "Discover thoughtfully curated furniture and beautifully designed interiors, created to bring comfort, character and timeless elegance into your everyday life.",
          image: "/images/hero/hero-living-room.png",
          imageAlt:
            "Elegant contemporary living room with neutral furniture and warm natural lighting",
          imageLabel: "The Art of Living",
          category: "LIVING SPACES",
        },
        {
          id: 2,
          eyebrow: "02 / DESIGNED WITH INTENTION",
          title: "Beauty in",
          titleSecond: "Every",
          highlight: "Detail.",
          description:
            "From carefully selected materials to refined finishes, every detail is considered to create furniture that feels uniquely yours.",
          image: "/images/hero/hero-furniture.png",
          imageAlt:
            "Luxury designer furniture with natural wood and sophisticated upholstery",
          imageLabel: "Thoughtful Craftsmanship",
          category: "TIMELESS FURNITURE",
        },
        {
          id: 3,
          eyebrow: "03 / YOUR SPACE, YOUR STORY",
          title: "A Place to",
          titleSecond: "Simply",
          highlight: "Belong.",
          description:
            "Explore personalized furniture and inspiring interiors that reflect your personality, your lifestyle and the way you love to live.",
          image: "/images/hero/hero-interior.png",
          imageAlt:
            "Warm luxury residential interior with curated contemporary furniture",
          imageLabel: "Made for Your Lifestyle",
          category: "PERSONALIZED DESIGN",
        },
      ],
    },

    details: {
      location: "DESIGNED FOR LIVING",
      scrollText: "SCROLL TO DISCOVER",
      imageCaption: "A thoughtful approach to modern living",
      imageTag: "CURATED INTERIORS",
      slideCounterSeparator: "/",
    },
  },

  introduction: {
      eyebrow: "THE ESSENCE OF MB DESIGN STUDIO",
      title: {
      lineOne: "Designed for Living.",
      lineTwo: "Created to Belong.",
      },
      description:
      "We believe a beautiful space is more than what you see. It is how it makes you feel. At MG Design Studio, we bring together thoughtfully selected furniture, considered details and personalized design to create spaces that feel naturally yours.",
      secondaryDescription:
      "From timeless furniture pieces to thoughtfully designed interiors, every choice is guided by comfort, character and a lasting sense of style.",
      button: {
      label: "Discover Our Story",
      href: "/about",
      },
      image: "/images/home/brand-introduction.jpg",
      imageAlt: "Elegant neutral living room with premium contemporary furniture",
      imageLabel: "A thoughtful way of living",
      details: {
      number: "01",
      caption: "BEAUTY IN EVERY DETAIL",
      },
  },


  categories: {
    eyebrow: "EXPLORE OUR COLLECTION",
    title: "Find Your Perfect Piece.",
    description:
      "Discover thoughtfully selected furniture that brings comfort, character and timeless style into every corner of your home.",
    viewAll: {
      label: "View All Collections",
      href: "/shop",
    },
    items: [
      {
        id: "sofas",
        name: "Sofas & Couches",
        subtitle: "Comfort meets timeless design",
        image: "/images/categories/sofas.jpg",
        href: "/shop/sofas",
        number: "01",
      },
      {
        id: "chairs",
        name: "Chairs",
        subtitle: "Details that make a difference",
        image: "/images/categories/chairs.jpg",
        href: "/shop/chairs",
        number: "02",
      },
      {
        id: "tables",
        name: "Tables",
        subtitle: "Gather around beautiful design",
        image: "/images/categories/tables.jpg",
        href: "/shop/tables",
        number: "03",
      },
      {
        id: "cabinets",
        name: "Cabinets",
        subtitle: "Storage with a sense of style",
        image: "/images/categories/cabinets.jpg",
        href: "/shop/cabinets",
        number: "04",
      },
      {
        id: "side-tables",
        name: "Side Tables",
        subtitle: "Small pieces, lasting impressions",
        image: "/images/categories/side-tables.jpg",
        href: "/shop/side-tables",
        number: "05",
      },
      {
        id: "mattresses",
        name: "Mattresses",
        subtitle: "Everyday comfort, thoughtfully made",
        image: "/images/categories/mattresses.jpg",
        href: "/shop/mattresses",
        number: "06",
      },
    ],
  },

  
};
