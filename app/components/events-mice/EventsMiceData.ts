const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const eventsHero = {
  label: "EVENT MANAGEMENT · WEDDINGS · MICE · HOSPITALITY",
  title: "Creating Memorable Experiences, Seamlessly Managed",
  intro:
    "At Shreeji Events, we bring together event planning, travel, hospitality and on-ground coordination to create seamless and memorable experiences.",
  tagline: "Plan. Coordinate. Celebrate. We take care of the journey.",
  image: img("photo-1762709118823-7fe9c9afa8ff", 2000),
  imageAlt: "Decorated event stage with flowers and sofas",
};

export const eventsIntro = [
  "From intimate family celebrations and destination weddings to corporate meetings, incentive trips, conferences and exhibitions, our team manages the details so you can focus on enjoying the occasion.",
  "With our experience in tourism, transportation, hotel coordination and group travel, we provide a complete event solution tailored to your requirements.",
];

export const eventCategories = [
  {
    title: "Weddings & Marriage Events",
    description:
      "Destination Weddings · Engagements · Haldi · Mehendi · Sangeet · Family Celebrations",
    image: img("photo-1772127822552-ce9ef537bdcf"),
    imageAlt: "Decorated wedding aisle with floral arch and seating",
    href: "#weddings",
  },
  {
    title: "Corporate Events",
    description:
      "Meetings · Incentive Travel · Conferences · Exhibitions · Corporate Gatherings",
    image: img("photo-1798665174517-8ea105f4e4e5"),
    imageAlt: "Hotel ballroom set up with tables for a corporate event",
    href: "#mice",
  },
  {
    title: "Social Events",
    description:
      "Anniversaries · Reunions · Religious Events · Family Functions · Celebrations",
    image: img("photo-1768508950243-16fd93e88d7f"),
    imageAlt: "Guests seated at a formal dinner with floral centerpieces",
    href: "#social",
  },
  {
    title: "Travel & Hospitality",
    description:
      "Hotels · Transfers · Group Transportation · Tours · Sightseeing · Guest Management",
    image: img("photo-1570125909232-eb263c188f7e"),
    imageAlt: "Luxury coach bus on a road at sunset",
    href: "#travel",
  },
];

export const weddingIntro = {
  label: "WEDDING & MARRIAGE EVENTS",
  title: "Your Celebration, Our Responsibility",
  paragraphs: [
    "A wedding is more than an event — it is a celebration of traditions, relationships and unforgettable moments.",
    "Shreeji Events provides end-to-end support for weddings and family celebrations, from pre-event planning and guest management to hospitality, transportation and on-ground coordination.",
  ],
  image: img("photo-1587271407850-8d438ca9fdf2"),
  imageAlt: "Couple performing a wedding ritual under a floral canopy",
};

export const weddingServices = [
  {
    title: "Pre-Event Planning & Coordination",
    items: [
      "Guest list and family coordination",
      "Ceremony planning and scheduling",
      "Engagement, Haldi, Mehendi and Sangeet coordination",
      "Invitation and guest communication support",
      "Vendor coordination and event timelines",
    ],
  },
  {
    title: "Venue & Décor",
    items: [
      "Venue selection and coordination",
      "Mandap and stage setup",
      "Floral décor and thematic concepts",
      "Lighting and seating arrangements",
      "Guest welcome areas",
      "Weather and contingency planning",
    ],
  },
  {
    title: "Food & Hospitality",
    items: [
      "Menu planning and coordination",
      "Multi-cuisine and regional food options",
      "Jain, vegetarian and special dietary requirements",
      "Food tasting and vendor coordination",
      "Welcome refreshments and hospitality arrangements",
    ],
  },
  {
    title: "Guest Travel & Accommodation",
    items: [
      "Hotel bookings and room blocks",
      "Airport and railway station transfers",
      "Local transportation",
      "Group transfers and shuttle services",
      "Guest welcome and assistance",
      "Welcome hampers and room amenities",
    ],
  },
  {
    title: "Entertainment & Celebration",
    items: [
      "Photography and videography coordination",
      "DJ and music arrangements",
      "Live performers and entertainment",
      "Anchors and event hosts",
      "Return gifts and guest experiences",
    ],
  },
  {
    title: "Event Management",
    items: [
      "Vendor coordination",
      "Event-day scheduling",
      "Guest movement and logistics",
      "Budget coordination",
      "On-ground event support",
      "Backup and contingency planning",
    ],
  },
];

export const miceIntro = {
  label: "MICE EVENTS",
  title: "Meetings · Incentives · Conferences · Exhibitions",
  paragraphs: [
    "We provide complete travel and event solutions for corporate groups, businesses and organizations.",
    "Whether it is a management meeting, employee incentive trip, corporate conference or exhibition, Shreeji Events combines event planning, group travel, accommodation, transportation and hospitality under one roof.",
  ],
};

export const miceServices = [
  {
    title: "Meetings",
    description:
      "Professional arrangements for corporate meetings, management gatherings and business events.",
    items: [
      "Venue and hotel selection",
      "Meeting room arrangements",
      "Delegate accommodation",
      "Airport and railway transfers",
      "Group transportation",
      "Food and beverage arrangements",
      "Audio-visual coordination",
      "On-ground event support",
    ],
    image: img("photo-1784217066863-9713160569f4", 1000),
    imageAlt: "Conference room with tables and chairs",
  },
  {
    title: "Incentive Travel",
    description:
      "Create memorable experiences for your employees, partners and clients through carefully planned incentive journeys.",
    items: [
      "Destination selection",
      "Group travel planning",
      "Hotel accommodation",
      "Sightseeing and experiences",
      "Team activities",
      "Gala dinners and celebrations",
      "Group transfers",
      "Complete destination coordination",
    ],
    image: img("photo-1768508950243-16fd93e88d7f", 1000),
    imageAlt: "Formal dinner event with guests seated at tables",
  },
  {
    title: "Conferences",
    description:
      "From delegate registration to the final session, we coordinate the key elements required for a successful conference.",
    items: [
      "Venue and conference hall arrangements",
      "Delegate registration",
      "Accommodation and rooming lists",
      "Airport and railway transfers",
      "Stage and production coordination",
      "Audio, lighting and LED requirements",
      "Speaker and session coordination",
      "Meals, refreshments and networking arrangements",
    ],
    image: img("photo-1792015939252-232064694652", 1000),
    imageAlt: "Outdoor stage with lighting and truss structure",
  },
  {
    title: "Exhibitions",
    description:
      "We help businesses create well-organized exhibition experiences with efficient coordination of people, logistics and event requirements.",
    items: [
      "Exhibition venue coordination",
      "Stall and booth coordination",
      "Registration and attendee management",
      "Guest and delegate transportation",
      "Accommodation arrangements",
      "Branding and signage coordination",
      "Audio-visual and technical support",
      "On-ground logistics management",
    ],
    image: img("photo-1778402566957-c21d77a67d0d", 1000),
    imageAlt: "Crowd at a large tent with decorated stalls",
  },
];

export const corporateTravel = {
  label: "CORPORATE TRAVEL & HOSPITALITY",
  title: "Integrated Event Management and Travel",
  intro:
    "With our background in group travel and tourism, we can integrate event management with complete travel arrangements. Our services include:",
  items: [
    "Group flight and train coordination",
    "Hotel bookings and room blocks",
    "Airport and railway transfers",
    "Luxury and group transportation",
    "Local sightseeing",
    "Destination experiences",
    "Group meals and hospitality",
    "VIP guest handling",
    "Travel and event coordination",
  ],
  image: img("photo-1570125909232-eb263c188f7e"),
  imageAlt: "Luxury coach bus on a road at sunset",
};

export const whyChooseUs = {
  label: "WHY CHOOSE SHREEJI EVENTS?",
  title: "One Team. Complete Event Solutions.",
  features: [
    {
      title: "Travel Expertise",
      description:
        "Strong experience in group travel, transportation, hotels and destination arrangements.",
    },
    {
      title: "End-to-End Coordination",
      description:
        "From planning and vendor coordination to guest movement and on-ground execution.",
    },
    {
      title: "Customized Solutions",
      description:
        "Every event is planned according to your group size, destination, budget and requirements.",
    },
    {
      title: "Hospitality Focused",
      description:
        "We pay attention to guest comfort, accommodation, meals, transportation and overall experience.",
    },
    {
      title: "Reliable Ground Support",
      description:
        "Our team coordinates the event and travel arrangements throughout the program.",
    },
    {
      title: "Flexible & Personalized",
      description:
        "From intimate family celebrations to large corporate groups, we create solutions that fit your event.",
    },
  ],
};

export const eventsCta = {
  title: "Let's Plan Your Event",
  description:
    "Tell us about your event, destination, number of guests and requirements. Our team will create a customized plan covering venue, accommodation, transportation, hospitality and event coordination.",
  image: img("photo-1764255510960-deee566a91f0", 1800),
  imageAlt: "Guests dining at tables under a disco ball",
};
